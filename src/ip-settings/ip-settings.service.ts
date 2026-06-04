import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { IpSetting } from "./entities/ip-setting.entity";
import { CreateIpSettingDto } from "./dto/create-ip-setting.dto";
import { UpdateIpSettingDto } from "./dto/update-ip-setting.dto";
import { Request } from "express";

@Injectable()
export class IpSettingsService {
  constructor(
    @InjectRepository(IpSetting)
    private ipSettingRepository: Repository<IpSetting>,
  ) {}

  async create(createIpSettingDto: CreateIpSettingDto): Promise<IpSetting> {
    const ipSetting = this.ipSettingRepository.create(createIpSettingDto);
    return this.ipSettingRepository.save(ipSetting);
  }

  async findAll(): Promise<IpSetting[]> {
    return this.ipSettingRepository.find({
      order: { createdAt: "DESC" },
    });
  }

  async findActive(): Promise<IpSetting | null> {
    const active = await this.ipSettingRepository.findOne({
      where: { isActive: true },
      order: { createdAt: "DESC" },
    });

    if (active) {
      return active;
    }

    // Fallback to the most recent record if no active one exists
    const all = await this.ipSettingRepository.find({
      order: { createdAt: "DESC" },
      take: 1,
    });
    return all.length > 0 ? all[0] : null;
  }

  async findOne(id: string): Promise<IpSetting> {
    return this.ipSettingRepository.findOne({ where: { id } });
  }

  async update(
    id: string,
    updateIpSettingDto: UpdateIpSettingDto,
  ): Promise<IpSetting> {
    await this.ipSettingRepository.update(id, updateIpSettingDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.ipSettingRepository.delete(id);
  }

  async toggleRestrictions(id: string): Promise<IpSetting> {
    const ipSetting = await this.findOne(id);
    if (!ipSetting) {
      throw new Error("IP setting not found");
    }

    await this.ipSettingRepository.update(id, { enabled: !ipSetting.enabled });
    return this.findOne(id);
  }

  async addAllowedIp(id: string, ipAddress: string): Promise<IpSetting> {
    const ipSetting = await this.findOne(id);
    if (!ipSetting) {
      throw new Error("IP setting not found");
    }

    const allowedIPs = Array.isArray(ipSetting.allowedIPs) 
      ? ipSetting.allowedIPs.filter(ip => ip && ip.trim() !== '') 
      : (typeof ipSetting.allowedIPs === 'string' && ipSetting.allowedIPs ? [ipSetting.allowedIPs] : []);

    if (!allowedIPs.includes(ipAddress)) {
      allowedIPs.push(ipAddress);
    }

    await this.ipSettingRepository.update(id, { allowedIPs });
    return this.findOne(id);
  }

  async removeAllowedIp(id: string, ipAddress: string): Promise<IpSetting> {
    const ipSetting = await this.findOne(id);
    if (!ipSetting) {
      throw new Error("IP setting not found");
    }

    const currentIPs = Array.isArray(ipSetting.allowedIPs)
      ? ipSetting.allowedIPs.filter(ip => ip && ip.trim() !== '')
      : (typeof ipSetting.allowedIPs === 'string' && ipSetting.allowedIPs ? [ipSetting.allowedIPs] : []);

    const allowedIPs = currentIPs.filter((ip) => ip !== ipAddress);

    await this.ipSettingRepository.update(id, { allowedIPs });
    return this.findOne(id);
  }

  async validateIpAddress(
    request: any,
  ): Promise<{ valid: boolean; message: string }> {
    // Admin users have unrestricted access - no IP restrictions
    const user = request.user;
    if (user && (user.role === "admin" || user.username === "admin")) {
      return { valid: true, message: "Admin user has unrestricted access" };
    }

    // For non-admin users, check if IP restrictions are enabled
    const ipSetting = await this.findActive();

    if (!ipSetting || !ipSetting.enabled) {
      return { valid: true, message: "IP restrictions disabled" };
    }

    const clientIp = this.getClientIp(request);

    const allowedIPs = Array.isArray(ipSetting.allowedIPs)
      ? ipSetting.allowedIPs.filter(ip => ip && ip.trim() !== '')
      : (typeof ipSetting.allowedIPs === 'string' && ipSetting.allowedIPs ? [ipSetting.allowedIPs] : []);

    if (allowedIPs.includes(clientIp)) {
      return { valid: true, message: "IP address allowed" };
    }

    // Check if IP is in office network
    if (
      ipSetting.officeNetwork &&
      this.isIpInNetwork(clientIp, ipSetting.officeNetwork)
    ) {
      return { valid: true, message: "IP address in office network" };
    }

    return { valid: false, message: `IP address ${clientIp} not allowed` };
  }

  public getClientIp(request: any): string {
    const forwarded = request.headers["x-forwarded-for"] as string;
    let ip = forwarded
      ? forwarded.split(",")[0]
      : request.ip ||
        request.socket?.remoteAddress ||
        request.connection?.remoteAddress;

    if (!ip) return "unknown";

    // Handle IPv6 localhost
    if (ip === "::1") return "127.0.0.1";

    // Remove IPv6 prefix if present (e.g., ::ffff:127.0.0.1)
    if (ip.startsWith("::ffff:")) {
      ip = ip.replace("::ffff:", "");
    }

    return ip;
  }

  private isIpInNetwork(ip: string, network: string): boolean {
    if (!network) return true;

    // Handle CIDR /24, /16 or exact IP
    const [networkIp, mask] = network.split("/");
    if (!mask || mask === "32") {
      return ip === networkIp;
    }

    // For /24, check the first 3 octets (e.g., 192.168.1.x)
    if (mask === "24") {
      const networkPrefix = networkIp.split(".").slice(0, 3).join(".");
      const ipPrefix = ip.split(".").slice(0, 3).join(".");
      return networkPrefix === ipPrefix;
    }

    // For /16, check the first 2 octets (e.g., 172.16.x.x)
    if (mask === "16") {
      const networkPrefix = networkIp.split(".").slice(0, 2).join(".");
      const ipPrefix = ip.split(".").slice(0, 2).join(".");
      return networkPrefix === ipPrefix;
    }

    // Standard fallback string prefix check for other simple masks
    return ip.startsWith(networkIp.replace(".0", ""));
  }

  async validateBranchIpAddress(
    request: any,
    branch: string,
  ): Promise<{ valid: boolean; message: string }> {
    // Admin users have unrestricted access
    const user = request.user;
    if (user && (user.role === "admin" || user.role === "superadmin" || user.username === "admin")) {
      return { valid: true, message: "Admin user has unrestricted access" };
    }

    const clientIp = this.getClientIp(request);

    // Try finding specific branch restriction first
    // Use dynamic import to avoid circular dependency if needed, or better use the repository here
    // since we already have the entity registered in this module.
    const branchSetting = await this.ipSettingRepository.manager.findOne(
      'BranchNetworkSetting' as any, 
      { where: { branch: String(branch || "").trim(), isActive: true } } as any
    ) as any;

    if (branchSetting && branchSetting.allowedIpAddress) {
      if (branchSetting.allowedIpAddress === clientIp) {
        return { valid: true, message: `IP ${clientIp} allowed for branch ${branch}` };
      }
      return { valid: false, message: `IP ${clientIp} not allowed for branch ${branch}. Required: ${branchSetting.allowedIpAddress}` };
    }

    // Fallback to global settings if no branch specific setting exists
    return this.validateIpAddress(request);
  }
}

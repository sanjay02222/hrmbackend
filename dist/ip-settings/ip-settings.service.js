"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IpSettingsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const ip_setting_entity_1 = require("./entities/ip-setting.entity");
let IpSettingsService = class IpSettingsService {
    constructor(ipSettingRepository) {
        this.ipSettingRepository = ipSettingRepository;
    }
    async create(createIpSettingDto) {
        const ipSetting = this.ipSettingRepository.create(createIpSettingDto);
        return this.ipSettingRepository.save(ipSetting);
    }
    async findAll() {
        return this.ipSettingRepository.find({
            order: { createdAt: "DESC" },
        });
    }
    async findActive() {
        const active = await this.ipSettingRepository.findOne({
            where: { isActive: true },
            order: { createdAt: "DESC" },
        });
        if (active) {
            return active;
        }
        const all = await this.ipSettingRepository.find({
            order: { createdAt: "DESC" },
            take: 1,
        });
        return all.length > 0 ? all[0] : null;
    }
    async findOne(id) {
        return this.ipSettingRepository.findOne({ where: { id } });
    }
    async update(id, updateIpSettingDto) {
        await this.ipSettingRepository.update(id, updateIpSettingDto);
        return this.findOne(id);
    }
    async remove(id) {
        await this.ipSettingRepository.delete(id);
    }
    async toggleRestrictions(id) {
        const ipSetting = await this.findOne(id);
        if (!ipSetting) {
            throw new Error("IP setting not found");
        }
        await this.ipSettingRepository.update(id, { enabled: !ipSetting.enabled });
        return this.findOne(id);
    }
    async addAllowedIp(id, ipAddress) {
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
    async removeAllowedIp(id, ipAddress) {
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
    async validateIpAddress(request) {
        const user = request.user;
        if (user && (user.role === "admin" || user.username === "admin")) {
            return { valid: true, message: "Admin user has unrestricted access" };
        }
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
        if (ipSetting.officeNetwork &&
            this.isIpInNetwork(clientIp, ipSetting.officeNetwork)) {
            return { valid: true, message: "IP address in office network" };
        }
        return { valid: false, message: `IP address ${clientIp} not allowed` };
    }
    getClientIp(request) {
        const forwarded = request.headers["x-forwarded-for"];
        let ip = forwarded
            ? forwarded.split(",")[0]
            : request.ip ||
                request.socket?.remoteAddress ||
                request.connection?.remoteAddress;
        if (!ip)
            return "unknown";
        if (ip === "::1")
            return "127.0.0.1";
        if (ip.startsWith("::ffff:")) {
            ip = ip.replace("::ffff:", "");
        }
        return ip;
    }
    isIpInNetwork(ip, network) {
        if (!network)
            return true;
        const [networkIp, mask] = network.split("/");
        if (!mask || mask === "32") {
            return ip === networkIp;
        }
        if (mask === "24") {
            const networkPrefix = networkIp.split(".").slice(0, 3).join(".");
            const ipPrefix = ip.split(".").slice(0, 3).join(".");
            return networkPrefix === ipPrefix;
        }
        if (mask === "16") {
            const networkPrefix = networkIp.split(".").slice(0, 2).join(".");
            const ipPrefix = ip.split(".").slice(0, 2).join(".");
            return networkPrefix === ipPrefix;
        }
        return ip.startsWith(networkIp.replace(".0", ""));
    }
    async validateBranchIpAddress(request, branch) {
        const user = request.user;
        if (user && (user.role === "admin" || user.role === "superadmin" || user.username === "admin")) {
            return { valid: true, message: "Admin user has unrestricted access" };
        }
        const clientIp = this.getClientIp(request);
        const branchSetting = await this.ipSettingRepository.manager.findOne('BranchNetworkSetting', { where: { branch: String(branch || "").trim(), isActive: true } });
        if (branchSetting && branchSetting.allowedIpAddress) {
            if (branchSetting.allowedIpAddress === clientIp) {
                return { valid: true, message: `IP ${clientIp} allowed for branch ${branch}` };
            }
            return { valid: false, message: `IP ${clientIp} not allowed for branch ${branch}. Required: ${branchSetting.allowedIpAddress}` };
        }
        return this.validateIpAddress(request);
    }
};
exports.IpSettingsService = IpSettingsService;
exports.IpSettingsService = IpSettingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(ip_setting_entity_1.IpSetting)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], IpSettingsService);
//# sourceMappingURL=ip-settings.service.js.map
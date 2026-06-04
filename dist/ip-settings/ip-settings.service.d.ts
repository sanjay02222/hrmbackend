import { Repository } from "typeorm";
import { IpSetting } from "./entities/ip-setting.entity";
import { CreateIpSettingDto } from "./dto/create-ip-setting.dto";
import { UpdateIpSettingDto } from "./dto/update-ip-setting.dto";
export declare class IpSettingsService {
    private ipSettingRepository;
    constructor(ipSettingRepository: Repository<IpSetting>);
    create(createIpSettingDto: CreateIpSettingDto): Promise<IpSetting>;
    findAll(): Promise<IpSetting[]>;
    findActive(): Promise<IpSetting | null>;
    findOne(id: string): Promise<IpSetting>;
    update(id: string, updateIpSettingDto: UpdateIpSettingDto): Promise<IpSetting>;
    remove(id: string): Promise<void>;
    toggleRestrictions(id: string): Promise<IpSetting>;
    addAllowedIp(id: string, ipAddress: string): Promise<IpSetting>;
    removeAllowedIp(id: string, ipAddress: string): Promise<IpSetting>;
    validateIpAddress(request: any): Promise<{
        valid: boolean;
        message: string;
    }>;
    getClientIp(request: any): string;
    private isIpInNetwork;
    validateBranchIpAddress(request: any, branch: string): Promise<{
        valid: boolean;
        message: string;
    }>;
}

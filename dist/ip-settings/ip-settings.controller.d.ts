import { IpSettingsService } from "./ip-settings.service";
import { CreateIpSettingDto } from "./dto/create-ip-setting.dto";
import { UpdateIpSettingDto } from "./dto/update-ip-setting.dto";
import { IpSetting } from "./entities/ip-setting.entity";
export declare class IpSettingsController {
    private readonly ipSettingsService;
    constructor(ipSettingsService: IpSettingsService);
    findActivePublic(): Promise<IpSetting | null>;
    disableRestrictions(): Promise<{
        message: string;
    }>;
    create(createIpSettingDto: CreateIpSettingDto): Promise<IpSetting>;
    findAll(): Promise<IpSetting[]>;
    findActive(): Promise<IpSetting | null>;
    getMyIp(req: any): Promise<{
        ip: string;
    }>;
    validateIp(req: any): Promise<any>;
    toggleRestrictions(id: string): Promise<IpSetting>;
    addAllowedIp(id: string, ipAddress: string): Promise<IpSetting>;
    removeAllowedIp(id: string, ipAddress: string): Promise<IpSetting>;
    findOne(id: string): Promise<IpSetting>;
    update(id: string, updateIpSettingDto: UpdateIpSettingDto): Promise<IpSetting>;
    remove(id: string): Promise<void>;
}

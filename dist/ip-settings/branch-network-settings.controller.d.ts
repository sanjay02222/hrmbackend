import { BranchNetworkSettingsService } from './branch-network-settings.service';
export declare class BranchNetworkSettingsController {
    private readonly service;
    constructor(service: BranchNetworkSettingsService);
    get(branch?: string): Promise<import("./entities/branch-network-setting.entity").BranchNetworkSetting | import("./entities/branch-network-setting.entity").BranchNetworkSetting[]>;
    getByBranch(branch: string): Promise<import("./entities/branch-network-setting.entity").BranchNetworkSetting>;
    upsert(data: {
        branch: string;
        allowedIpAddress: string;
    }): Promise<import("./entities/branch-network-setting.entity").BranchNetworkSetting>;
    remove(branch: string): Promise<void>;
}

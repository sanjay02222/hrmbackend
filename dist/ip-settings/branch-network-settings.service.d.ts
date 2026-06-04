import { Repository } from 'typeorm';
import { BranchNetworkSetting } from './entities/branch-network-setting.entity';
export declare class BranchNetworkSettingsService {
    private branchNetworkRepository;
    constructor(branchNetworkRepository: Repository<BranchNetworkSetting>);
    findAll(): Promise<BranchNetworkSetting[]>;
    findByBranch(branch: string): Promise<BranchNetworkSetting | null>;
    upsert(data: {
        branch: string;
        allowedIpAddress: string;
    }): Promise<BranchNetworkSetting>;
    removeByBranch(branch: string): Promise<void>;
}

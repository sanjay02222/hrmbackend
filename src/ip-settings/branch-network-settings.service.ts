import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BranchNetworkSetting } from './entities/branch-network-setting.entity';

@Injectable()
export class BranchNetworkSettingsService {
  constructor(
    @InjectRepository(BranchNetworkSetting)
    private branchNetworkRepository: Repository<BranchNetworkSetting>,
  ) {}

  async findAll(): Promise<BranchNetworkSetting[]> {
    return this.branchNetworkRepository.find();
  }

  async findByBranch(branch: string): Promise<BranchNetworkSetting | null> {
    return this.branchNetworkRepository.findOne({ where: { branch: String(branch).trim() } });
  }

  async upsert(data: { branch: string; allowedIpAddress: string }): Promise<BranchNetworkSetting> {
    const branch = String(data.branch).trim();
    const existing = await this.findByBranch(branch);

    if (existing) {
      existing.allowedIpAddress = String(data.allowedIpAddress).trim();
      existing.isActive = true;
      return this.branchNetworkRepository.save(existing);
    }

    const newSetting = this.branchNetworkRepository.create({
      branch,
      allowedIpAddress: String(data.allowedIpAddress).trim(),
      isActive: true,
    });
    return this.branchNetworkRepository.save(newSetting);
  }

  async removeByBranch(branch: string): Promise<void> {
    const setting = await this.findByBranch(branch);
    if (setting) {
      await this.branchNetworkRepository.delete(setting.id);
    }
  }
}

import { Controller, Get, Post, Body, Param, Delete, Query } from '@nestjs/common';
import { BranchNetworkSettingsService } from './branch-network-settings.service';

@Controller('branch-network-settings')
export class BranchNetworkSettingsController {
  constructor(private readonly service: BranchNetworkSettingsService) {}

  @Get()
  async get(@Query('branch') branch?: string) {
    if (branch) {
      return this.service.findByBranch(branch);
    }
    return this.service.findAll();
  }

  @Get(':branch')
  async getByBranch(@Param('branch') branch: string) {
    return this.service.findByBranch(branch);
  }

  @Post()
  async upsert(@Body() data: { branch: string; allowedIpAddress: string }) {
    return this.service.upsert(data);
  }

  @Delete(':branch')
  async remove(@Param('branch') branch: string) {
    return this.service.removeByBranch(branch);
  }
}

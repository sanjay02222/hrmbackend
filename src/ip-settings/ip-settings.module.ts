import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IpSettingsService } from './ip-settings.service';
import { IpSettingsController } from './ip-settings.controller';
import { IpSetting } from './entities/ip-setting.entity';
import { BranchNetworkSetting } from './entities/branch-network-setting.entity';
import { BranchNetworkSettingsService } from './branch-network-settings.service';
import { BranchNetworkSettingsController } from './branch-network-settings.controller';

@Module({
  imports: [TypeOrmModule.forFeature([IpSetting, BranchNetworkSetting])],
  controllers: [IpSettingsController, BranchNetworkSettingsController],
  providers: [IpSettingsService, BranchNetworkSettingsService],
  exports: [IpSettingsService, BranchNetworkSettingsService],
})
export class IpSettingsModule {}

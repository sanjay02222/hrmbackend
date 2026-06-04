import { Controller, Get, Patch, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GlobalSettingsService } from './global-settings.service';
import { UpdateGlobalSettingDto } from './dto/update-global-setting.dto';
import { GlobalSetting } from './entities/global-setting.entity';

@ApiTags('global-settings')
@Controller('global-settings')
export class GlobalSettingsController {
  constructor(private readonly settingsService: GlobalSettingsService) {}

  @Get()
  @ApiOperation({ summary: 'Get current global settings' })
  @ApiResponse({ status: 200, type: GlobalSetting })
  async getSettings() {
    return this.settingsService.getSettings();
  }

  @Patch()
  @ApiOperation({ summary: 'Update global settings' })
  @ApiResponse({ status: 200, type: GlobalSetting })
  async updateSettings(@Body() updateDto: UpdateGlobalSettingDto) {
    return this.settingsService.updateSettings(updateDto);
  }
}

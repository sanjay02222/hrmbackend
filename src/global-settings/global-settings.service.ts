import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GlobalSetting } from './entities/global-setting.entity';
import { UpdateGlobalSettingDto } from './dto/update-global-setting.dto';

@Injectable()
export class GlobalSettingsService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(GlobalSetting)
    private settingsRepository: Repository<GlobalSetting>,
  ) {}

  async onApplicationBootstrap() {
    // Ensure at least one settings record exists
    try {
      const count = await this.settingsRepository.count();
      if (count === 0) {
        const defaultSettings = this.settingsRepository.create({
          checkInTime: '10:15',
          checkOutTime: '17:15',
          lateCountForSalaryCut: 4,
          salaryCutDays: 1,
          overtimeCountForBonus: 4,
          overtimeBonusAmount: 100,
          weekOffs: ['Saturday'],
        });
        await this.settingsRepository.save(defaultSettings);
        console.log('Global settings initialized with defaults');
      }
    } catch (error) {
      console.error('Failed to initialize global settings:', error.message);
      // If table doesn't exist yet, it will be caught here and won't crash the app
    }
  }

  async getSettings(): Promise<GlobalSetting> {
    const settings = await this.settingsRepository.findOne({
      where: { isActive: true },
      order: { createdAt: 'DESC' },
    });
    return settings;
  }

  async updateSettings(updateDto: UpdateGlobalSettingDto): Promise<GlobalSetting> {
    const currentSettings = await this.getSettings();
    if (currentSettings) {
      await this.settingsRepository.update(currentSettings.id, updateDto);
      return this.getSettings();
    } else {
      const newSettings = this.settingsRepository.create(updateDto);
      return this.settingsRepository.save(newSettings);
    }
  }
}

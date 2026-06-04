import { OnApplicationBootstrap } from '@nestjs/common';
import { Repository } from 'typeorm';
import { GlobalSetting } from './entities/global-setting.entity';
import { UpdateGlobalSettingDto } from './dto/update-global-setting.dto';
export declare class GlobalSettingsService implements OnApplicationBootstrap {
    private settingsRepository;
    constructor(settingsRepository: Repository<GlobalSetting>);
    onApplicationBootstrap(): Promise<void>;
    getSettings(): Promise<GlobalSetting>;
    updateSettings(updateDto: UpdateGlobalSettingDto): Promise<GlobalSetting>;
}

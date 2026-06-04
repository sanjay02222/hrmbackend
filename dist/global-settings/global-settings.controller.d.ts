import { GlobalSettingsService } from './global-settings.service';
import { UpdateGlobalSettingDto } from './dto/update-global-setting.dto';
import { GlobalSetting } from './entities/global-setting.entity';
export declare class GlobalSettingsController {
    private readonly settingsService;
    constructor(settingsService: GlobalSettingsService);
    getSettings(): Promise<GlobalSetting>;
    updateSettings(updateDto: UpdateGlobalSettingDto): Promise<GlobalSetting>;
}

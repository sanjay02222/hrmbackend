import { OnApplicationBootstrap } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Popup } from './entities/popup.entity';
import { UpdatePopupDto } from './dto/update-popup.dto';
export declare class PopupsService implements OnApplicationBootstrap {
    private readonly popupRepository;
    constructor(popupRepository: Repository<Popup>);
    onApplicationBootstrap(): Promise<void>;
    getPopup(): Promise<Popup>;
    updatePopup(updateDto: UpdatePopupDto): Promise<Popup>;
}

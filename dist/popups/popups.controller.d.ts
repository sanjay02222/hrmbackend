import { PopupsService } from './popups.service';
import { UpdatePopupDto } from './dto/update-popup.dto';
import { Popup } from './entities/popup.entity';
export declare class PopupsController {
    private readonly popupsService;
    constructor(popupsService: PopupsService);
    getPopup(): Promise<Popup>;
    updatePopup(updateDto: UpdatePopupDto): Promise<Popup>;
    updatePopupPhoto(files: {
        photo?: Express.Multer.File[];
    }): Promise<{
        message: string;
        photoUrl: string;
    }>;
}

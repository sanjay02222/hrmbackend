import { NoticesService } from "./notices.service";
import { CreateNoticeDto } from "./dto/create-notice.dto";
import { UpdateNoticeDto } from "./dto/update-notice.dto";
import { Notice, NoticeType } from "./entities/notice.entity";
export declare class NoticesController {
    private readonly noticesService;
    constructor(noticesService: NoticesService);
    create(createNoticeDto: CreateNoticeDto): Promise<Notice>;
    findAll(): Promise<Notice[]>;
    findActive(): Promise<Notice[]>;
    findByType(type: NoticeType): Promise<Notice[]>;
    toggleActive(id: string): Promise<Notice>;
    findOne(id: string): Promise<Notice>;
    update(id: string, updateNoticeDto: UpdateNoticeDto): Promise<Notice>;
    remove(id: string): Promise<void>;
    updatePhoto(id: string, files: {
        photo?: Express.Multer.File[];
        file?: Express.Multer.File[];
    }): Promise<{
        message: string;
        photoUrl: string;
    }>;
}

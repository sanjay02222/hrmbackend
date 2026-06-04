import { Repository } from 'typeorm';
import { Notice, NoticeType } from './entities/notice.entity';
import { CreateNoticeDto } from './dto/create-notice.dto';
import { UpdateNoticeDto } from './dto/update-notice.dto';
export declare class NoticesService {
    private noticeRepository;
    constructor(noticeRepository: Repository<Notice>);
    create(createNoticeDto: CreateNoticeDto): Promise<Notice>;
    findAll(): Promise<Notice[]>;
    findActive(): Promise<Notice[]>;
    findByType(type: NoticeType): Promise<Notice[]>;
    findOne(id: string): Promise<Notice>;
    update(id: string, updateNoticeDto: UpdateNoticeDto): Promise<Notice>;
    remove(id: string): Promise<void>;
    toggleActive(id: string): Promise<Notice>;
    updatePhoto(id: string, photo: string): Promise<Notice>;
}

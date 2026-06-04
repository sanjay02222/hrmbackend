import { NoticeType } from '../entities/notice.entity';
export declare class CreateNoticeDto {
    title: string;
    content: string;
    type: NoticeType;
    isActive?: boolean;
    priority?: number;
    expiryDate?: Date;
    author?: string;
}

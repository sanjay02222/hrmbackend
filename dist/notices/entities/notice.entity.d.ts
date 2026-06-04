export declare enum NoticeType {
    GENERAL = "General",
    URGENT = "Urgent",
    HOLIDAY = "Holiday",
    MAINTENANCE = "Maintenance"
}
export declare class Notice {
    id: string;
    generateId(): void;
    title: string;
    content: string;
    type: NoticeType;
    isActive: boolean;
    priority: number;
    expiryDate: Date;
    author: string;
    photo: string;
    attachments: string;
    createdAt: Date;
    updatedAt: Date;
}

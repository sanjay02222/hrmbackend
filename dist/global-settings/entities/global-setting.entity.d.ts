export declare class GlobalSetting {
    id: string;
    generateId(): void;
    checkInTime: string;
    checkOutTime: string;
    lateCountForSalaryCut: number;
    salaryCutDays: number;
    overtimeCountForBonus: number;
    overtimeBonusAmount: number;
    isActive: boolean;
    weekOffs: string[];
    createdAt: Date;
    updatedAt: Date;
}

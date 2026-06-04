import { Repository } from 'typeorm';
import { Holiday } from './entities/holiday.entity';
import { CreateHolidayDto } from './dto/create-holiday.dto';
import { UpdateHolidayDto } from './dto/update-holiday.dto';
export declare class HolidaysService {
    private holidaysRepository;
    constructor(holidaysRepository: Repository<Holiday>);
    create(createHolidayDto: CreateHolidayDto): Promise<Holiday>;
    findAll(): Promise<Holiday[]>;
    findOne(id: string): Promise<Holiday>;
    update(id: string, updateHolidayDto: UpdateHolidayDto): Promise<Holiday>;
    remove(id: string): Promise<void>;
    findByDateRange(startDate: string, endDate: string): Promise<Holiday[]>;
}

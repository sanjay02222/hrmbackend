import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Holiday } from './entities/holiday.entity';
import { CreateHolidayDto } from './dto/create-holiday.dto';
import { UpdateHolidayDto } from './dto/update-holiday.dto';

@Injectable()
export class HolidaysService {
  constructor(
    @InjectRepository(Holiday)
    private holidaysRepository: Repository<Holiday>,
  ) {}

  async create(createHolidayDto: CreateHolidayDto): Promise<Holiday> {
    const holiday = this.holidaysRepository.create(createHolidayDto);
    return this.holidaysRepository.save(holiday);
  }

  async findAll(): Promise<Holiday[]> {
    return this.holidaysRepository.find({
      order: { startDate: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Holiday> {
    const holiday = await this.holidaysRepository.findOne({ where: { id } });
    if (!holiday) {
      throw new NotFoundException(`Holiday with ID ${id} not found`);
    }
    return holiday;
  }

  async update(id: string, updateHolidayDto: UpdateHolidayDto): Promise<Holiday> {
    const holiday = await this.findOne(id);
    this.holidaysRepository.merge(holiday, updateHolidayDto);
    return this.holidaysRepository.save(holiday);
  }

  async remove(id: string): Promise<void> {
    const holiday = await this.findOne(id);
    await this.holidaysRepository.remove(holiday);
  }

  async findByDateRange(startDate: string, endDate: string): Promise<Holiday[]> {
    return this.holidaysRepository.createQueryBuilder('holiday')
      .where('holiday.startDate <= :endDate AND holiday.endDate >= :startDate', { startDate, endDate })
      .andWhere('holiday.isActive = true')
      .orderBy('holiday.startDate', 'ASC')
      .getMany();
  }
}

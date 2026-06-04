import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notice, NoticeType } from './entities/notice.entity';
import { CreateNoticeDto } from './dto/create-notice.dto';
import { UpdateNoticeDto } from './dto/update-notice.dto';

@Injectable()
export class NoticesService {
  constructor(
    @InjectRepository(Notice)
    private noticeRepository: Repository<Notice>,
  ) {}

  async create(createNoticeDto: CreateNoticeDto): Promise<Notice> {
    const notice = this.noticeRepository.create(createNoticeDto);
    return this.noticeRepository.save(notice);
  }

  async findAll(): Promise<Notice[]> {
    return this.noticeRepository.find({
      order: { priority: 'DESC', createdAt: 'DESC' },
    });
  }

  async findActive(): Promise<Notice[]> {
    return this.noticeRepository.find({
      where: { isActive: true },
      order: { priority: 'DESC', createdAt: 'DESC' },
    });
  }

  async findByType(type: NoticeType): Promise<Notice[]> {
    return this.noticeRepository.find({
      where: { type, isActive: true },
      order: { priority: 'DESC', createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Notice> {
    return this.noticeRepository.findOne({ where: { id } });
  }

  async update(id: string, updateNoticeDto: UpdateNoticeDto): Promise<Notice> {
    // Aggressively sanitize all fields to prevent base64 and blob strings from being saved
    if (updateNoticeDto && typeof updateNoticeDto === 'object') {
      Object.keys(updateNoticeDto).forEach((key) => {
        if (typeof updateNoticeDto[key] === 'string') {
          const val = updateNoticeDto[key].trim();
          if (val.startsWith('data:image') || val.startsWith('blob:')) {
            delete updateNoticeDto[key];
          }
        }
      });
    }
    await this.noticeRepository.update(id, updateNoticeDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.noticeRepository.delete(id);
  }

  async toggleActive(id: string): Promise<Notice> {
    const notice = await this.findOne(id);
    if (!notice) {
      throw new Error('Notice not found');
    }
    
    await this.noticeRepository.update(id, { isActive: !notice.isActive });
    return this.findOne(id);
  }

  async updatePhoto(id: string, photo: string): Promise<Notice> {
    await this.noticeRepository.update(id, { photo });
    return this.findOne(id);
  }
}

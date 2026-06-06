import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Popup } from './entities/popup.entity';
import { UpdatePopupDto } from './dto/update-popup.dto';

@Injectable()
export class PopupsService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(Popup)
    private readonly popupRepository: Repository<Popup>,
  ) {}

  async onApplicationBootstrap() {
    try {
      const count = await this.popupRepository.count();
      if (count === 0) {
        const defaultPopup = this.popupRepository.create({
          status: false,
          title: 'Announcement',
          type: 'mixed',
          textContent: 'Welcome to Grace International!',
        });
        await this.popupRepository.save(defaultPopup);
        console.log('Default popup initialized');
      }
    } catch (error) {
      console.error('Failed to initialize popup settings:', error.message);
    }
  }

  async getPopup(): Promise<Popup> {
    try {
      // Simplest way to get the latest/only record
      const popups = await this.popupRepository.find({
        take: 1,
        order: { createdAt: 'DESC' } as any
      });
      return popups.length > 0 ? popups[0] : null;
    } catch (error) {
      console.error('Error in getPopup:', error);
      // Return null instead of throwing if table might not exist yet
      return null;
    }
  }

  async updatePopup(updateDto: UpdatePopupDto): Promise<Popup> {
    try {
      // Map snake_case to camelCase if provided
      const data: Partial<Popup> = {
        status: updateDto.status,
        title: updateDto.title,
        type: updateDto.type,
        textContent: updateDto.textContent || updateDto.text_content,
        imageUrl: updateDto.imageUrl || updateDto.image_url,
      };

      // Remove undefined fields
      Object.keys(data).forEach(key => data[key] === undefined && delete data[key]);

      const currentPopup = await this.getPopup();
      if (currentPopup) {
        await this.popupRepository.update(currentPopup.id, data);
        return this.getPopup();
      } else {
        const newPopup = this.popupRepository.create(data);
        return this.popupRepository.save(newPopup);
      }
    } catch (error) {
      console.error('Error in updatePopup:', error);
      throw error;
    }
  }
}

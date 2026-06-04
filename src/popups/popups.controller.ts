import {
  Controller,
  Get,
  Patch,
  Body,
  UploadedFiles,
  UseInterceptors,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { ApiTags, ApiOperation, ApiResponse, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { PopupsService } from './popups.service';
import { UpdatePopupDto } from './dto/update-popup.dto';
import { Popup } from './entities/popup.entity';
import {
  pickNoticeMultipartFile,
  removeStoredUpload,
  saveProfileImageFromUpload,
} from '../upload/save-profile-image.helper';

@ApiTags('popups')
@Controller('popups')
export class PopupsController {
  constructor(private readonly popupsService: PopupsService) {}

  @Get()
  @ApiOperation({ summary: 'Get popup settings' })
  @ApiResponse({ status: 200, type: Popup })
  async getPopup() {
    return this.popupsService.getPopup();
  }

  @Patch()
  @ApiOperation({ summary: 'Update popup settings' })
  @ApiResponse({ status: 200, type: Popup })
  async updatePopup(@Body() updateDto: UpdatePopupDto) {
    return this.popupsService.updatePopup(updateDto);
  }

  @Patch('photo')
  @ApiOperation({ summary: 'Update popup photo' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: 200, description: 'Photo updated successfully' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        photo: { type: 'string', format: 'binary' },
      },
    },
  })
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'photo', maxCount: 1 }], {
      storage: memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  @HttpCode(HttpStatus.OK)
  async updatePopupPhoto(
    @UploadedFiles()
    files: { photo?: Express.Multer.File[] },
  ): Promise<{ message: string; photoUrl: string }> {
    const file = pickNoticeMultipartFile(files || {});
    const existing = await this.popupsService.getPopup();
    const publicUrl = await saveProfileImageFromUpload(file, 'popups');
    
    if (existing && existing.imageUrl) {
      removeStoredUpload(existing.imageUrl);
    }
    
    await this.popupsService.updatePopup({ imageUrl: publicUrl });
    
    return {
      message: 'Photo updated successfully',
      photoUrl: publicUrl,
    };
  }
}

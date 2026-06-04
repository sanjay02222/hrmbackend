import {
  BadRequestException,
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UploadedFiles,
  UseInterceptors,
  HttpStatus,
  HttpCode,
  NotFoundException,
} from "@nestjs/common";
import { FileFieldsInterceptor } from "@nestjs/platform-express";
import { memoryStorage } from "multer";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiConsumes,
  ApiBody,
} from "@nestjs/swagger";
import { NoticesService } from "./notices.service";
import { CreateNoticeDto } from "./dto/create-notice.dto";
import { UpdateNoticeDto } from "./dto/update-notice.dto";
import { Notice, NoticeType } from "./entities/notice.entity";
import {
  pickNoticeMultipartFile,
  removeStoredUpload,
  saveProfileImageFromUpload,
} from "../upload/save-profile-image.helper";

@ApiTags("notices")
@Controller("notices")
export class NoticesController {
  constructor(private readonly noticesService: NoticesService) {}

  @Post()
  @ApiOperation({ summary: "Create a new notice" })
  @ApiResponse({
    status: 201,
    description: "Notice created successfully",
    type: Notice,
  })
  async create(@Body() createNoticeDto: CreateNoticeDto): Promise<Notice> {
    return this.noticesService.create(createNoticeDto);
  }

  @Get()
  @ApiOperation({ summary: "Get all notices" })
  @ApiResponse({
    status: 200,
    description: "List of all notices",
    type: [Notice],
  })
  async findAll(): Promise<Notice[]> {
    return this.noticesService.findAll();
  }

  @Get("active")
  @ApiOperation({ summary: "Get active notices" })
  @ApiResponse({ status: 200, description: "Active notices", type: [Notice] })
  async findActive(): Promise<Notice[]> {
    return this.noticesService.findActive();
  }

  @Get("type/:type")
  @ApiOperation({ summary: "Get notices by type" })
  @ApiResponse({ status: 200, description: "Notices by type", type: [Notice] })
  async findByType(@Param("type") type: NoticeType): Promise<Notice[]> {
    return this.noticesService.findByType(type);
  }

  @Post(":id/toggle")
  @ApiOperation({ summary: "Toggle notice active status" })
  @ApiResponse({
    status: 200,
    description: "Notice status toggled",
    type: Notice,
  })
  async toggleActive(@Param("id") id: string): Promise<Notice> {
    return this.noticesService.toggleActive(id);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get notice by ID" })
  @ApiResponse({ status: 200, description: "Notice found", type: Notice })
  async findOne(@Param("id") id: string): Promise<Notice> {
    return this.noticesService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update notice" })
  @ApiResponse({ status: 200, description: "Notice updated", type: Notice })
  async update(
    @Param("id") id: string,
    @Body() updateNoticeDto: UpdateNoticeDto,
  ): Promise<Notice> {
    return this.noticesService.update(id, updateNoticeDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete notice" })
  @ApiResponse({ status: 200, description: "Notice deleted" })
  async remove(@Param("id") id: string): Promise<void> {
    return this.noticesService.remove(id);
  }

  @Patch(":id/photo")
  @ApiOperation({ summary: "Update notice photo" })
  @ApiConsumes("multipart/form-data")
  @ApiResponse({ status: 200, description: "Photo updated successfully" })
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        photo: { type: "string", format: "binary" },
        file: { type: "string", format: "binary" },
      },
    },
  })
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: "photo", maxCount: 1 },
        { name: "file", maxCount: 1 },
      ],
      {
        storage: memoryStorage(),
        limits: { fileSize: 5 * 1024 * 1024 },
      },
    ),
  )
  @HttpCode(HttpStatus.OK)
  async updatePhoto(
    @Param("id") id: string,
    @UploadedFiles()
    files: { photo?: Express.Multer.File[]; file?: Express.Multer.File[] },
  ): Promise<{ message: string; photoUrl: string }> {
    const file = pickNoticeMultipartFile(files || {});
    const existing = await this.noticesService.findOne(id);
    if (!existing) {
      throw new NotFoundException("Notice not found");
    }
    const publicUrl = await saveProfileImageFromUpload(file, "notices");
    removeStoredUpload(existing.photo);
    await this.noticesService.updatePhoto(id, publicUrl);
    return {
      message: "Photo updated successfully",
      photoUrl: publicUrl,
    };
  }
}

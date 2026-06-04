import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { IpSettingsService } from "./ip-settings.service";
import { CreateIpSettingDto } from "./dto/create-ip-setting.dto";
import { UpdateIpSettingDto } from "./dto/update-ip-setting.dto";
import { IpSetting } from "./entities/ip-setting.entity";
import { JwtCookieGuard } from "../auth/guards/jwt-cookie.guard";

@ApiTags("ip-settings")
@Controller("ip-settings")
export class IpSettingsController {
  constructor(private readonly ipSettingsService: IpSettingsService) {}

  @Get("public/active")
  @ApiOperation({ summary: "Get active IP settings (public)" })
  @ApiResponse({
    status: 200,
    description: "Active IP settings",
    type: IpSetting,
  })
  async findActivePublic(): Promise<IpSetting | null> {
    return this.ipSettingsService.findActive();
  }

  @Post("disable-restrictions")
  @UseGuards(JwtCookieGuard)
  @ApiOperation({ summary: "Disable IP restrictions" })
  @ApiResponse({ status: 200, description: "IP restrictions disabled" })
  async disableRestrictions(): Promise<{ message: string }> {
    const activeSetting = await this.ipSettingsService.findActive();
    if (activeSetting) {
      await this.ipSettingsService.update(activeSetting.id, { enabled: false });
      return { message: "IP restrictions disabled" };
    }
    return { message: "No active IP settings found" };
  }

  @Post()
  @ApiOperation({ summary: "Create IP settings" })
  @ApiResponse({
    status: 201,
    description: "IP settings created successfully",
    type: IpSetting,
  })
  async create(
    @Body() createIpSettingDto: CreateIpSettingDto,
  ): Promise<IpSetting> {
    return this.ipSettingsService.create(createIpSettingDto);
  }

  @Get()
  @ApiOperation({ summary: "Get all IP settings" })
  @ApiResponse({
    status: 200,
    description: "List of all IP settings",
    type: [IpSetting],
  })
  async findAll(): Promise<IpSetting[]> {
    return this.ipSettingsService.findAll();
  }

  @Get("active")
  @ApiOperation({ summary: "Get active IP settings" })
  @ApiResponse({
    status: 200,
    description: "Active IP settings",
    type: IpSetting,
  })
  async findActive(): Promise<IpSetting | null> {
    return this.ipSettingsService.findActive();
  }

  @Get("my-ip")
  @ApiOperation({ summary: "Get client public IP" })
  async getMyIp(@Request() req: any): Promise<{ ip: string }> {
    return { ip: this.ipSettingsService.getClientIp(req) };
  }

  @Post("validate")
  @ApiOperation({ summary: "Validate IP address" })
  @ApiResponse({ status: 200, description: "IP validation result" })
  async validateIp(@Request() req: any): Promise<any> {
    return this.ipSettingsService.validateIpAddress(req);
  }

  @Post(":id/toggle")
  @ApiOperation({ summary: "Toggle IP restrictions" })
  @ApiResponse({
    status: 200,
    description: "IP restrictions toggled",
    type: IpSetting,
  })
  async toggleRestrictions(@Param("id") id: string): Promise<IpSetting> {
    return this.ipSettingsService.toggleRestrictions(id);
  }

  @Post(":id/add-ip")
  @ApiOperation({ summary: "Add allowed IP address" })
  @ApiResponse({
    status: 200,
    description: "IP address added",
    type: IpSetting,
  })
  async addAllowedIp(
    @Param("id") id: string,
    @Body("ipAddress") ipAddress: string,
  ): Promise<IpSetting> {
    return this.ipSettingsService.addAllowedIp(id, ipAddress);
  }

  @Post(":id/remove-ip")
  @ApiOperation({ summary: "Remove allowed IP address" })
  @ApiResponse({
    status: 200,
    description: "IP address removed",
    type: IpSetting,
  })
  async removeAllowedIp(
    @Param("id") id: string,
    @Body("ipAddress") ipAddress: string,
  ): Promise<IpSetting> {
    return this.ipSettingsService.removeAllowedIp(id, ipAddress);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get IP settings by ID" })
  @ApiResponse({
    status: 200,
    description: "IP settings found",
    type: IpSetting,
  })
  async findOne(@Param("id") id: string): Promise<IpSetting> {
    return this.ipSettingsService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update IP settings" })
  @ApiResponse({
    status: 200,
    description: "IP settings updated",
    type: IpSetting,
  })
  async update(
    @Param("id") id: string,
    @Body() updateIpSettingDto: UpdateIpSettingDto,
  ): Promise<IpSetting> {
    return this.ipSettingsService.update(id, updateIpSettingDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete IP settings" })
  @ApiResponse({ status: 200, description: "IP settings deleted" })
  async remove(@Param("id") id: string): Promise<void> {
    return this.ipSettingsService.remove(id);
  }
}

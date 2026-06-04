import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  Patch,
  Post,
  Param,
  Req,
  Res,
  UnauthorizedException,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { Response } from "express";
import { JwtCookieGuard } from "./guards/jwt-cookie.guard";
import { FileInterceptor } from "@nestjs/platform-express";
import { memoryStorage } from "multer";
import { ApiConsumes } from "@nestjs/swagger";
import {
  removeStoredUpload,
  saveProfileImageFromUpload,
} from "../upload/save-profile-image.helper";

@ApiTags("auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("admin-login")
  @ApiOperation({ summary: "Admin login" })
  @ApiResponse({ status: 200, description: "Login successful" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  @ApiBody({ type: LoginDto })
  async adminLogin(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const user = await this.authService.validateAdmin(
      loginDto.username,
      loginDto.password,
    );
    if (!user) {
      throw new UnauthorizedException("Invalid admin credentials");
    }

    const result = await this.authService.login(user);

    // Set HTTP-only cookie
    response.cookie("access_token", result.access_token, {
      httpOnly: true,
      secure: false, // Set to true in production with HTTPS
      sameSite: "lax",
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    });

    return result;
  }

  @Post("superadmin-login")
  @ApiOperation({ summary: "Super admin login" })
  @ApiResponse({ status: 200, description: "Login successful" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  @ApiBody({ type: LoginDto })
  async superAdminLogin(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const user = await this.authService.validateSuperAdmin(
      loginDto.username,
      loginDto.password,
    );
    if (!user) {
      throw new UnauthorizedException("Invalid super admin credentials");
    }

    const result = await this.authService.login(user);

    response.cookie("access_token", result.access_token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    return result;
  }

  @Post("employee-login")
  @ApiOperation({ summary: "Employee login" })
  @ApiResponse({ status: 200, description: "Login successful" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  @ApiBody({ type: LoginDto })
  async employeeLogin(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const user = await this.authService.validateEmployee(
      loginDto.username,
      loginDto.password,
    );
    if (!user) {
      throw new UnauthorizedException("Invalid employee credentials");
    }

    const result = await this.authService.login(user);

    // Set HTTP-only cookie
    response.cookie("access_token", result.access_token, {
      httpOnly: true,
      secure: false, // Set to true in production with HTTPS
      sameSite: "lax",
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    });

    return result;
  }

  @Post("validate")
  @ApiOperation({ summary: "Validate JWT token" })
  @ApiResponse({ status: 200, description: "Token is valid" })
  @ApiResponse({ status: 401, description: "Token is invalid" })
  async validateToken(@Body("token") token: string): Promise<any> {
    const result = await this.authService.validateToken(token);
    return { valid: !!result, user: result };
  }

  @Post("logout")
  @ApiOperation({ summary: "Logout user" })
  @ApiResponse({ status: 200, description: "Logout successful" })
  async logout(@Res({ passthrough: true }) response: Response) {
    // Clear the authentication cookie
    response.clearCookie("access_token", {
      path: "/",
    });

    return { message: "Logout successful" };
  }

  @Post("debug-token")
  @ApiOperation({ summary: "Debug token extraction" })
  async debugToken(@Req() request: any): Promise<any> {
    return {
      headers: request.headers,
      cookies: request.cookies,
      authorization: request.headers?.authorization,
      user: request.user,
    };
  }

  @Post("change-password")
  @ApiOperation({ summary: "Change employee password" })
  @ApiResponse({ status: 200, description: "Password changed successfully" })
  @ApiResponse({ status: 400, description: "Invalid password or user not found" })
  @ApiBody({ type: ChangePasswordDto })
  async changePassword(@Body() changePasswordDto: ChangePasswordDto) {
    if (!changePasswordDto.employeeId) {
      throw new Error("Employee ID is required");
    }

    try {
      await this.authService.changePassword(
        changePasswordDto.employeeId,
        changePasswordDto.currentPassword,
        changePasswordDto.newPassword,
      );
      return { message: "Password changed successfully" };
    } catch (error) {
      throw new Error(error.message || "Failed to change password");
    }
  }

  @Post("change-admin-password")
  @ApiOperation({ summary: "Change admin password" })
  @ApiResponse({ status: 200, description: "Password changed successfully" })
  @ApiResponse({ status: 400, description: "Invalid password or admin not found" })
  @ApiBody({ type: ChangePasswordDto })
  async changeAdminPassword(@Body() changePasswordDto: ChangePasswordDto) {
    // In a real app, we'd get the admin ID from the request user (JWT)
    // For now, we'll try to find the admin by the provided ID or fallback logic in service
    try {
      await this.authService.changeAdminPassword(
        changePasswordDto.employeeId || "admin-env",
        changePasswordDto.currentPassword,
        changePasswordDto.newPassword,
      );
      return { message: "Admin password changed successfully" };
    } catch (error) {
      throw new Error(error.message || "Failed to change admin password");
    }
  }

  // Managed Admins
  @Get("admins")
  @ApiOperation({ summary: "Get all admins" })
  async findAllAdmins() {
    return this.authService.findAllAdmins();
  }

  @Post("admins")
  @ApiOperation({ summary: "Create admin" })
  async createAdmin(@Body() adminData: any) {
    return this.authService.createAdmin(adminData);
  }

  @Patch("admins/:id")
  @ApiOperation({ summary: "Update admin" })
  async updateAdmin(@Param("id") id: string, @Body() updates: any) {
    return this.authService.updateAdmin(id, updates);
  }

  @Post("admins/:id/reset-password")
  @ApiOperation({ summary: "Reset admin password" })
  async resetAdminPassword(@Param("id") id: string, @Body("password") password: string) {
    return this.authService.updateAdminPasswordManual(id, password);
  }

  @Patch("admins/:id/photo")
  @ApiOperation({ summary: "Update admin photo" })
  @ApiConsumes("multipart/form-data")
  @ApiResponse({ status: 200, description: "Photo updated successfully" })
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        photo: {
          type: "string",
          format: "binary",
        },
      },
    },
  })
  @UseInterceptors(
    FileInterceptor("photo", {
      storage: memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  @HttpCode(HttpStatus.OK)
  async updateAdminPhoto(
    @Param("id") id: string,
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<{ message: string; photoUrl: string }> {
    const prior = await this.authService.getAdminRecordForPhoto(id);
    const publicUrl = await saveProfileImageFromUpload(file, "admins");
    removeStoredUpload(prior.photo);
    await this.authService.updateAdminPhoto(id, publicUrl);
    return {
      message: "Photo updated successfully",
      photoUrl: publicUrl,
    };
  }

  @Delete("admins/:id")
  @UseGuards(JwtCookieGuard)
  @ApiOperation({ summary: "Delete admin account (Super Admin only)" })
  @ApiResponse({ status: 200, description: "Admin deleted successfully" })
  async deleteAdminBySuperAdmin(@Param("id") id: string, @Req() req: any): Promise<void> {
    return this.authService.deleteAdminBySuperAdmin(req?.user, id);
  }
}

import { Injectable, ExecutionContext, Logger } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { jwtConstants } from "../constants/jwt.constants";
import { Request } from "express";

@Injectable()
export class JwtCookieGuard extends AuthGuard("jwt") {
  private readonly logger = new Logger(JwtCookieGuard.name);

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();

    // Try to get token from Authorization header first
    let token = this.extractTokenFromHeader(request);

    // Fall back to cookie if no header
    if (!token) {
      token = this.extractTokenFromCookie(request);
    }

    this.logger.log(`JWT Guard - Token present: ${!!token}`);
    this.logger.log(`JWT Guard - Request IP: ${request.ip}`);

    if (!token) {
      this.logger.warn("JWT Guard - No token found");
      return false;
    }

    // Let the parent AuthGuard handle the validation
    return super.canActivate(context) as boolean;
  }

  private extractTokenFromHeader(request: Request): string | null {
    const authHeader = request.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      return authHeader.substring(7);
    }
    return null;
  }

  private extractTokenFromCookie(request: Request): string | null {
    if (request.cookies && request.cookies.access_token) {
      return request.cookies.access_token;
    }
    return null;
  }
}

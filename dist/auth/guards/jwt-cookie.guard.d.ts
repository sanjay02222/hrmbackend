import { ExecutionContext } from "@nestjs/common";
declare const JwtCookieGuard_base: import("@nestjs/passport").Type<import("@nestjs/passport").IAuthGuard>;
export declare class JwtCookieGuard extends JwtCookieGuard_base {
    private readonly logger;
    canActivate(context: ExecutionContext): boolean;
    private extractTokenFromHeader;
    private extractTokenFromCookie;
}
export {};

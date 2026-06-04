"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var JwtCookieGuard_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwtCookieGuard = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
let JwtCookieGuard = JwtCookieGuard_1 = class JwtCookieGuard extends (0, passport_1.AuthGuard)("jwt") {
    constructor() {
        super(...arguments);
        this.logger = new common_1.Logger(JwtCookieGuard_1.name);
    }
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        let token = this.extractTokenFromHeader(request);
        if (!token) {
            token = this.extractTokenFromCookie(request);
        }
        this.logger.log(`JWT Guard - Token present: ${!!token}`);
        this.logger.log(`JWT Guard - Request IP: ${request.ip}`);
        if (!token) {
            this.logger.warn("JWT Guard - No token found");
            return false;
        }
        return super.canActivate(context);
    }
    extractTokenFromHeader(request) {
        const authHeader = request.headers.authorization;
        if (authHeader && authHeader.startsWith("Bearer ")) {
            return authHeader.substring(7);
        }
        return null;
    }
    extractTokenFromCookie(request) {
        if (request.cookies && request.cookies.access_token) {
            return request.cookies.access_token;
        }
        return null;
    }
};
exports.JwtCookieGuard = JwtCookieGuard;
exports.JwtCookieGuard = JwtCookieGuard = JwtCookieGuard_1 = __decorate([
    (0, common_1.Injectable)()
], JwtCookieGuard);
//# sourceMappingURL=jwt-cookie.guard.js.map
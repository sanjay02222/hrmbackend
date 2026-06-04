import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      jwtFromRequest: (req) => {
        // Try to get token from Authorization header first
        if (req.headers && req.headers.authorization) {
          return ExtractJwt.fromAuthHeaderAsBearerToken()(req);
        }

        // Fall back to cookie if no header
        if (req.cookies && req.cookies.access_token) {
          return req.cookies.access_token;
        }

        return null;
      },
      ignoreExpiration: false,
      secretOrKey: configService.get<string>("JWT_SECRET"),
    });
  }

  async validate(payload: any) {
    console.log("JWT Strategy - Validating payload:", payload);
    return {
      id: payload.sub,
      username: payload.username,
      role: payload.role,
    };
  }
}

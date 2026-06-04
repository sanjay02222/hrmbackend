import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ServeStaticModule } from "@nestjs/serve-static";
import { AuthModule } from "./auth/auth.module";
import { UPLOADS_ROOT } from "./paths";
import { EmployeesModule } from "./employees/employees.module";
import { AttendanceModule } from "./attendance/attendance.module";
import { LeaveRequestsModule } from "./leave-requests/leave-requests.module";
import { NoticesModule } from "./notices/notices.module";
import { IpSettingsModule } from "./ip-settings/ip-settings.module";
import { GlobalSettingsModule } from "./global-settings/global-settings.module";
import { HolidaysModule } from "./holidays/holidays.module";
import { PopupsModule } from "./popups/popups.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
    ServeStaticModule.forRoot({
      rootPath: UPLOADS_ROOT,
      serveRoot: "/uploads",
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const isProduction = process.env.NODE_ENV === "production" || process.env.RAILWAY_ENVIRONMENT;

        return {
          type: "mysql",
          host: configService.get<string>("DB_HOST"),
          port: configService.get<number>("DB_PORT") || 3306,
          username: configService.get<string>("DB_USERNAME"),
          password: configService.get<string>("DB_PASSWORD"),
          database: configService.get<string>("DB_DATABASE"),
          entities: [__dirname + "/**/*.entity{.ts,.js}"],
          synchronize: true, // Enabled to fix missing branch_network_settings table in production
          logging: !isProduction,
          retryAttempts: 3,
          retryDelay: 3000,
          ssl: isProduction && process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : false,
        };
      },
      inject: [ConfigService],
    }),
    AuthModule,
    EmployeesModule,
    AttendanceModule,
    LeaveRequestsModule,
    NoticesModule,
    IpSettingsModule,
    GlobalSettingsModule,
    HolidaysModule,
    PopupsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }

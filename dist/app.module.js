"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const serve_static_1 = require("@nestjs/serve-static");
const auth_module_1 = require("./auth/auth.module");
const paths_1 = require("./paths");
const employees_module_1 = require("./employees/employees.module");
const attendance_module_1 = require("./attendance/attendance.module");
const leave_requests_module_1 = require("./leave-requests/leave-requests.module");
const notices_module_1 = require("./notices/notices.module");
const ip_settings_module_1 = require("./ip-settings/ip-settings.module");
const global_settings_module_1 = require("./global-settings/global-settings.module");
const holidays_module_1 = require("./holidays/holidays.module");
const popups_module_1 = require("./popups/popups.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: ".env",
            }),
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: paths_1.UPLOADS_ROOT,
                serveRoot: "/uploads",
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => {
                    const isProduction = process.env.NODE_ENV === "production" || process.env.RAILWAY_ENVIRONMENT;
                    return {
                        type: "mysql",
                        host: configService.get("DB_HOST"),
                        port: configService.get("DB_PORT") || 3306,
                        username: configService.get("DB_USERNAME"),
                        password: configService.get("DB_PASSWORD"),
                        database: configService.get("DB_DATABASE"),
                        entities: [__dirname + "/**/*.entity{.ts,.js}"],
                        synchronize: true,
                        logging: !isProduction,
                        retryAttempts: 3,
                        retryDelay: 3000,
                        ssl: isProduction && process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : false,
                    };
                },
                inject: [config_1.ConfigService],
            }),
            auth_module_1.AuthModule,
            employees_module_1.EmployeesModule,
            attendance_module_1.AttendanceModule,
            leave_requests_module_1.LeaveRequestsModule,
            notices_module_1.NoticesModule,
            ip_settings_module_1.IpSettingsModule,
            global_settings_module_1.GlobalSettingsModule,
            holidays_module_1.HolidaysModule,
            popups_module_1.PopupsModule,
        ],
        controllers: [],
        providers: [],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map
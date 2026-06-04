import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AttendanceService } from './attendance.service';
import { AttendanceController } from './attendance.controller';
import { Attendance } from './entities/attendance.entity';
import { GlobalSettingsModule } from '../global-settings/global-settings.module';
import { IpSettingsModule } from '../ip-settings/ip-settings.module';

@Module({
  imports: [TypeOrmModule.forFeature([Attendance]), GlobalSettingsModule, IpSettingsModule],
  controllers: [AttendanceController],
  providers: [AttendanceService],
  exports: [AttendanceService],
})
export class AttendanceModule {}

import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { HolidaysService } from './holidays.service';
import { CreateHolidayDto } from './dto/create-holiday.dto';
import { UpdateHolidayDto } from './dto/update-holiday.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';

@ApiTags('holidays')
@Controller('holidays')
export class HolidaysController {
  constructor(private readonly holidaysService: HolidaysService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new holiday' })
  @ApiResponse({ status: 201, description: 'Holiday created successfully' })
  create(@Body() createHolidayDto: CreateHolidayDto) {
    return this.holidaysService.create(createHolidayDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all holidays' })
  @ApiQuery({ name: 'startDate', required: false, description: 'YYYY-MM-DD' })
  @ApiQuery({ name: 'endDate', required: false, description: 'YYYY-MM-DD' })
  @ApiResponse({ status: 200, description: 'List of holidays' })
  findAll(@Query('startDate') startDate?: string, @Query('endDate') endDate?: string) {
    if (startDate && endDate) {
      return this.holidaysService.findByDateRange(startDate, endDate);
    }
    return this.holidaysService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get holiday by ID' })
  @ApiResponse({ status: 200, description: 'Holiday found' })
  findOne(@Param('id') id: string) {
    return this.holidaysService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update holiday' })
  @ApiResponse({ status: 200, description: 'Holiday updated successfully' })
  update(@Param('id') id: string, @Body() updateHolidayDto: UpdateHolidayDto) {
    return this.holidaysService.update(id, updateHolidayDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete holiday' })
  @ApiResponse({ status: 200, description: 'Holiday deleted successfully' })
  remove(@Param('id') id: string) {
    return this.holidaysService.remove(id);
  }
}

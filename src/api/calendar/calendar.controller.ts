import { Body, Controller, Get, Param, Post } from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger'
import { ParseObjectIdPipe } from 'nestjs-object-id'

import { HolidayEvent } from '../../models/holiday-event.schema'
import { CalendarService } from './calendar.service'
import { AddHolidaysDTO } from './dto/add-holidays.dto'

@ApiTags('Calendar')
@Controller('api/calendar')
@ApiBearerAuth()
export class CalendarController {
  constructor(private readonly calendarService: CalendarService) {}

  @Post('/:user_id/holidays')
  @ApiOperation({ summary: 'Add national holidays to user calendar' })
  async addHolidaysToCalendar(
    @Param('user_id', ParseObjectIdPipe) user_id: string,
    @Body() body: AddHolidaysDTO,
  ): Promise<{ data: { message: string; addedHolidays: HolidayEvent[] } }> {
    const data = await this.calendarService.addHolidaysToUserCalendar(
      user_id,
      body,
    )

    return { data }
  }

  @Get('/:user_id/holidays')
  @ApiOperation({ summary: 'Get all holidays in user calendar' })
  async getUserHolidays(
    @Param('user_id', ParseObjectIdPipe) user_id: string,
  ): Promise<{ data: HolidayEvent[] }> {
    const data = await this.calendarService.getUserHolidays(user_id)

    return { data }
  }
}

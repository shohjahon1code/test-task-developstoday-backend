import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'

import {
  HolidayEvent,
  HolidayEventSchema,
} from '../../models/holiday-event.schema'
import { User, UserSchema } from '../../models/user.schema'
import { CalendarController } from './calendar.controller'
import { CalendarService } from './calendar.service'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: HolidayEvent.name, schema: HolidayEventSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  controllers: [CalendarController],
  providers: [CalendarService],
  exports: [CalendarService],
})
export class CalendarModule {}

import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { InjectModel } from '@nestjs/mongoose'
import axios, { AxiosResponse } from 'axios'
import { Model, Types } from 'mongoose'

import {
  HolidayEvent,
  HolidayEventDocument,
} from '../../models/holiday-event.schema'
import { User, UserDocument } from '../../models/user.schema'
import { AddHolidaysDTO, HolidayDTO } from './dto/add-holidays.dto'

@Injectable()
export class CalendarService {
  private readonly dateNagerBaseUrl: string

  constructor(
    @InjectModel(HolidayEvent.name)
    private holidayEventModel: Model<HolidayEventDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private readonly configService: ConfigService,
  ) {
    this.dateNagerBaseUrl = this.configService.get<string>('apis.dateNager')
  }

  async addHolidaysToUserCalendar(
    userId: string,
    data: AddHolidaysDTO,
  ): Promise<{ message: string; addedHolidays: HolidayEvent[] }> {
    await this.validateUserExists(userId)

    try {
      const available_holidays = await this.fetchHolidaysFromApi(
        data.year,
        data.countryCode,
      )

      const holidays_to_process = this.filterRequestedHolidays(
        available_holidays,
        data.holidays,
      )

      const new_holidays = await this.filterExistingHolidays(
        userId,
        data.countryCode,
        data.year,
        holidays_to_process,
      )

      if (new_holidays.length === 0) {
        return {
          message: 'All specified holidays are already in the calendar',
          addedHolidays: [],
        }
      }

      const saved_holidays = await this.saveHolidaysToDatabase(
        userId,
        data.countryCode,
        data.year,
        new_holidays,
      )

      return {
        message: `Successfully added ${saved_holidays.length} holiday(s) to the calendar`,
        addedHolidays: saved_holidays,
      }
    } catch (error) {
      this.handleServiceError(error)
    }
  }

  private async validateUserExists(userId: string): Promise<void> {
    const user = await this.userModel.findById(userId)
    if (!user) {
      throw new NotFoundException('User not found')
    }
  }

  private filterRequestedHolidays(
    all_holidays: HolidayDTO[],
    specific_holidays?: string[],
  ): HolidayDTO[] {
    if (!specific_holidays || specific_holidays.length === 0) {
      return all_holidays
    }

    return all_holidays.filter((holiday) =>
      specific_holidays.includes(holiday.name),
    )
  }

  private async filterExistingHolidays(
    userId: string,
    countryCode: string,
    year: number,
    holidays: HolidayDTO[],
  ): Promise<HolidayDTO[]> {
    const existing_holidays = await this.holidayEventModel.find({
      userId: new Types.ObjectId(userId),
      countryCode,
      year,
      name: { $in: holidays.map((h) => h.name) },
    })

    const existing_names = new Set(existing_holidays.map((h) => h.name))
    return holidays.filter((holiday) => !existing_names.has(holiday.name))
  }

  private async saveHolidaysToDatabase(
    userId: string,
    countryCode: string,
    year: number,
    holidays: HolidayDTO[],
  ): Promise<HolidayEvent[]> {
    const holiday_documents = holidays.map((holiday) => ({
      userId: new Types.ObjectId(userId),
      countryCode,
      year,
      name: holiday.name,
      localName: holiday.localName,
      date: holiday.date,
      global: holiday.global,
      counties: holiday.counties || [],
      launchYear: holiday.launchYear,
      types: holiday.types || [],
    }))

    return this.holidayEventModel.insertMany(holiday_documents)
  }

  private handleServiceError(error: unknown): never {
    if (error instanceof HttpException) {
      throw error
    }
    throw new HttpException(
      'Failed to add holidays to calendar',
      HttpStatus.INTERNAL_SERVER_ERROR,
    )
  }

  private async fetchHolidaysFromApi(
    year: number,
    countryCode: string,
  ): Promise<HolidayDTO[]> {
    const response: AxiosResponse<HolidayDTO[]> = await axios.get(
      `${this.dateNagerBaseUrl}/PublicHolidays/${year}/${countryCode}`,
    )
    return response.data
  }

  async getUserHolidays(userId: string): Promise<HolidayEvent[]> {
    const user = await this.userModel.findById(userId)
    if (!user) {
      throw new NotFoundException('User not found')
    }

    return this.holidayEventModel
      .find({ userId: new Types.ObjectId(userId) })
      .sort({ date: 1 })
  }
}

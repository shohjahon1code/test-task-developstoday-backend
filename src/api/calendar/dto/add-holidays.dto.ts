import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'
import {
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator'

export class AddHolidaysDTO {
  @ApiProperty({
    description: 'Country code',
    example: 'US',
  })
  @IsString()
  countryCode: string

  @ApiProperty({
    description: 'Year for the holidays',
    example: 2025,
    minimum: 2000,
    maximum: 2100,
  })
  @IsNumber()
  @Min(2000)
  @Max(2100)
  year: number

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  holidays?: string[]
}

export class HolidayDTO {
  @Expose()
  name: string

  @Expose()
  localName: string

  @Expose()
  date: string

  @Expose()
  countryCode: string

  @Expose()
  global: boolean

  @ApiProperty({ type: [String] })
  counties: string[]

  @Expose()
  launchYear: number

  @Expose()
  types: string[]
}

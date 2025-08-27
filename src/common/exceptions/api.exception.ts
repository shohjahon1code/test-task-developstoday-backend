import { HttpException, HttpStatus } from '@nestjs/common'

export class ApiException extends HttpException {
  constructor(
    message: string,
    statusCode: HttpStatus = HttpStatus.BAD_GATEWAY,
  ) {
    super(
      {
        statusCode,
        message,
        error: 'External API Error',
      },
      statusCode,
    )
  }
}

export class CountryNotFoundException extends HttpException {
  constructor(countryCode: string) {
    super(
      {
        statusCode: HttpStatus.NOT_FOUND,
        message: `Country with code '${countryCode}' not found`,
        error: 'Country Not Found',
      },
      HttpStatus.NOT_FOUND,
    )
  }
}

export class HolidayNotFoundException extends HttpException {
  constructor(countryCode: string, year: number) {
    super(
      {
        statusCode: HttpStatus.NOT_FOUND,
        message: `No holidays found for country '${countryCode}' in year ${year}`,
        error: 'Holidays Not Found',
      },
      HttpStatus.NOT_FOUND,
    )
  }
}

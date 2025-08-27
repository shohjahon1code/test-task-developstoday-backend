import { Controller, Get, Param } from '@nestjs/common'
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger'

import { ResponseDTO } from 'src/common/decarators/response.decarator'

import { Public } from '../../common/decarators/public.decarator'
import { CountriesService } from './countries.service'
import { CountryDTO, CountryInfoDTO } from './dto/country-info.dto'

@ApiTags('Countries')
@Controller('api/countries')
@Public()
export class CountriesController {
  constructor(private readonly countriesService: CountriesService) {}

  @Get('/')
  @ApiOperation({ summary: 'Get all available countries' })
  @ResponseDTO(CountryDTO)
  async getAvailableCountries(): Promise<{ data: CountryDTO[] }> {
    const available_countries =
      await this.countriesService.getAvailableCountries()

    return { data: available_countries }
  }

  @Get('/:code')
  @ApiOperation({ summary: 'Get detailed country information' })
  async getCountryInfo(
    @Param('code') countryCode: string,
  ): Promise<{ data: CountryInfoDTO }> {
    const info = await this.countriesService.getCountryInfo(
      countryCode.toUpperCase(),
    )

    return { data: info }
  }
}

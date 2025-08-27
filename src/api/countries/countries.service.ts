import { HttpException, HttpStatus, Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import axios, { AxiosResponse } from 'axios'

import {
  BorderCountryDTO,
  CountryDTO,
  CountryInfoDTO,
  FlagDTO,
  PopulationDTO,
} from './dto/country-info.dto'

@Injectable()
export class CountriesService {
  private readonly date_nager_base_url: string
  private readonly countries_now_base_url: string

  constructor(private readonly configService: ConfigService) {
    this.date_nager_base_url = this.configService.get<string>('apis.dateNager')
    this.countries_now_base_url =
      this.configService.get<string>('apis.countriesNow')
  }

  async getAvailableCountries(): Promise<CountryDTO[]> {
    const response: AxiosResponse<CountryDTO[]> = await axios.get(
      `${this.date_nager_base_url}/AvailableCountries`,
    )
    return response.data
  }

  async getCountryInfo(countryCode: string): Promise<CountryInfoDTO> {
    const [border_countries, population_data, flag_data] = await Promise.all([
      this.getBorderCountries(countryCode),
      this.getPopulationData(countryCode),
      this.getFlagData(countryCode),
    ])

    return {
      borders: border_countries,
      population: population_data,
      flag: flag_data,
    }
  }

  private async getBorderCountries(
    countryCode: string,
  ): Promise<BorderCountryDTO[]> {
    const response: AxiosResponse<{ borders: BorderCountryDTO[] }> =
      await axios.get(`${this.date_nager_base_url}/CountryInfo/${countryCode}`)
    return response.data.borders || []
  }

  private async getPopulationData(countryCode: string): Promise<PopulationDTO> {
    const country_response = await axios.get(
      `${this.date_nager_base_url}/CountryInfo/${countryCode}`,
    )
    const country_name = country_response.data.commonName

    const response: AxiosResponse<{ data: PopulationDTO }> = await axios.post(
      `${this.countries_now_base_url}/countries/population`,
      { country: country_name },
    )
    return response.data.data
  }

  private async getFlagData(countryCode: string): Promise<FlagDTO> {
    const country_response = await axios.get(
      `${this.date_nager_base_url}/CountryInfo/${countryCode}`,
    )
    const country_name = country_response.data.commonName

    const response: AxiosResponse<{ data: FlagDTO }> = await axios.post(
      `${this.countries_now_base_url}/countries/flag/images`,
      { country: country_name },
    )
    return response.data.data
  }
}

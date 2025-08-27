import { Expose, Type } from 'class-transformer'

export class CountryDTO {
  @Expose()
  countryCode: string

  @Expose()
  name: string
}

export class BorderCountryDTO {
  @Expose()
  commonName: string

  @Expose()
  officialName: string

  @Expose()
  countryCode: string

  @Expose()
  region: string
}

export class PopulationDataDTO {
  @Expose()
  year: number

  @Expose()
  value: number
}

export class PopulationDTO {
  @Expose()
  country: string

  @Expose()
  populationCounts: PopulationDataDTO[]
}

export class FlagDTO {
  @Expose()
  name: string

  @Expose()
  flag: string

  @Expose()
  iso2: string

  @Expose()
  iso3: string
}

export class CountryInfoDTO {
  @Expose()
  borders: BorderCountryDTO[]

  @Expose()
  @Type(() => PopulationDTO)
  population: PopulationDTO

  @Expose()
  @Type(() => FlagDTO)
  flag: FlagDTO
}

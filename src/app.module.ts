import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose'

import { AuthModule } from './api/auth/auth.module'
import { CalendarModule } from './api/calendar/calendar.module'
import { CountriesModule } from './api/countries/countries.module'
import configuration from './config'

@Module({
  imports: [
    ConfigModule.forRoot(configuration),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (config: ConfigService) => ({
        uri: config.get('database.url'),
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    CountriesModule,
    CalendarModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

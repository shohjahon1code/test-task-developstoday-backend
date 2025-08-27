import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document, Types } from 'mongoose'

export type HolidayEventDocument = HolidayEvent & Document

@Schema({ timestamps: true })
export class HolidayEvent {
  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  userId: Types.ObjectId

  @Prop({ required: true })
  countryCode: string

  @Prop({ required: true })
  year: number

  @Prop({ required: true })
  name: string

  @Prop({ required: true })
  localName: string

  @Prop({ required: true })
  date: string

  @Prop({ default: false })
  global: boolean

  @Prop([String])
  counties: string[]

  @Prop({ default: null })
  launchYear: number

  @Prop([String])
  types: string[]
}

export const HolidayEventSchema = SchemaFactory.createForClass(HolidayEvent)

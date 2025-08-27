import * as Joi from 'joi'

export const validation_schema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production')
    .default('development'),
  PORT: Joi.number().default(3000),
  DATABASE_URL: Joi.string().required(),
  JWT_SECRET: Joi.string().required(),
  JWT_EXPIRES_IN: Joi.string().default('7d'),
  DOCS_PASSWORD: Joi.string().required(),
  DATE_NAGER_API_BASE_URL: Joi.string().required(),
  COUNTRIES_NOW_API_BASE_URL: Joi.string().required(),
})

export const configuration = () => ({
  env: process.env.NODE_ENV,
  port: parseInt(process.env.PORT, 10),
  database: {
    url: process.env.DATABASE_URL,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN,
  },
  docs_password: process.env.DOCS_PASSWORD,
  apis: {
    dateNager: process.env.DATE_NAGER_API_BASE_URL,
    countriesNow: process.env.COUNTRIES_NOW_API_BASE_URL,
  },
})

export default {
  isGlobal: true,
  load: [configuration],
  validationSchema: validation_schema,
  validationOptions: {
    abortEarly: true,
  },
}

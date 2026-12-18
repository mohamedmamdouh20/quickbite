import path from "node:path";
import { config } from "dotenv"; // it checks the env vars in the .env file and make it be viewed by the files in my project

import { z } from "zod";

config({ path: path.resolve(import.meta.dirname, "./../../../.env") }); // it reads what in the .env file

// define how the .env is structured
// zod is used to validate data and parse the inputs or variables while validating them
// here we made how the data in the .env is structured so that when we parse them we validate them too
const schema = z.object({
  PORT: z.string().default("3000"),
  DB_HOST: z.string().default("localhost"),
  DB_PORT: z.string().default("5432"),
  DB_USERNAME: z.string().default("postgres"),
  DB_PASSWORD: z.string(),
  DB_NAME: z.string(),
  DB_POOL_MAX: z.string().default("10"),
  migrationsDirectory: z.string(),
  migrationsExtension: z.string(),
  ACCESS_SECRET: z.string(),
  REFRESH_SECRET: z.string(),
  ACCESS_EXPIRES_IN: z.string(),
  REFRESH_EXPIRES_IN: z.string(),
});

// now after we defined the schema we now want to parse the variables coming after calling config()
const parsed = schema.parse(process.env);
// here is another advantage that we made the accessing for env variable be viewed as TS object
// also in this object we can nest another objects
export const env = {
  port: Number(parsed.PORT),
  db: {
    host: parsed.DB_HOST,
    port: Number(parsed.DB_PORT),
    username: parsed.DB_USERNAME,
    password: parsed.DB_PASSWORD,
    name: parsed.DB_NAME,
    poolMax: Number(parsed.DB_POOL_MAX),
    migrationsDirectory: parsed.migrationsDirectory,
    migrationsExtension: parsed.migrationsExtension,
  },
  jwt: {
    refreshSecret: parsed.REFRESH_SECRET,
    accessSecret: parsed.ACCESS_SECRET,
    accessExpiresIn: parsed.ACCESS_EXPIRES_IN,
    refreshExpiresIn: parsed.REFRESH_EXPIRES_IN,
  },
};

import { env } from "../config/env.js";
import path from "node:path";
const db_config = env.db;
const config = {
    client: "pg",
    connection: {
        host: db_config.host,
        user: db_config.username,
        password: db_config.password,
        database: db_config.name,
        port: db_config.port,
    },
    pool: {
        max: db_config.poolMax,
    },
    migrations: {
        directory: path.resolve(import.meta.dirname, "./../../../", db_config.migrationsDirectory),
        extension: db_config.migrationsExtension,
    },
};
// till now we made an object named config that contain the configurations required for knex
// Knex.config is the structure that the knex require for the configuration
export default config;
// we take the config object in a file alone because we need to make the migrations to work
// so the migration command expect to see the config object exported from a file
// migrations command: npx knex migrate:make {migration_name} --knexfile src/common/knex/knexFileConfig.js
// this worked: npm run knex -- migrate:make create_table_users --knexfile ./src/common/knex/knexFileConfig.js
// to apply the migrations use the command: npx knex migrate:latest --knexfile ./src/common/knex/knexFileConfig.js
//# sourceMappingURL=knexFileConfig.js.map
import knex from "knex";
import config from "./knexFileConfig.js";
// knex will be our ORM
// knex expect config object with a certain structure with type Knex.config
// actual function that connect to dB
export const db = knex(config);
export async function pingDB() {
    await db.raw("SELECT 1"); // just to check if the connection is up
}
//# sourceMappingURL=knex.js.map
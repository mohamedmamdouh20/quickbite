import type { Knex } from "knex";

// we create the change in the dB in th up function
export async function up(knex: Knex): Promise<void> {
  // to create the users table:
  // knex.raw takes raw sql code
  await knex.raw(`
    CREATE TABLE users(
    id SERIAL PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    phone TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    system_role TEXT NOT NULL CHECK(system_role IN ('customer','delivery_agent' ,'restaurant_user','system_admin')),
    created_at timestamp NOT NULL,
    updated_at timestamp NOT NULL,
    deleted_at timestamp 
    );
    CREATE INDEX idx_users_email ON users(email);
    CREATE INDEX idx_users_system_role ON users(system_role);
    `);
}

// down function is used to revert the change made by the up function
export async function down(knex: Knex): Promise<void> {
  await knex.raw(`
      DROP TABLE users;
    `);
}

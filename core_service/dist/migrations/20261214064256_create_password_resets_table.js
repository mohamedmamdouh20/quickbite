export async function up(knex) {
    await knex.raw(`
      CREATE TABLE password_resets(
        id SERIAL PRIMARY KEY,
        user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
        otp_hash TEXT NOT NULL,
        expires_at timestamp NOT NULL,
        created_at timestamp NOT NULL,
        consumed_at timestamp NOT NULL
      );
      CREATE INDEX idX_password_resets_user_id ON password_resets(user_id);
    `);
}
export async function down(knex) {
    await knex.raw(`
      DROP TABLE password_resets;
    `);
}
//# sourceMappingURL=20261214064256_create_password_resets_table.js.map
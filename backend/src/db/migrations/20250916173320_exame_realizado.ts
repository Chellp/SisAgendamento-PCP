import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable('exame_realizado', (table) => {
        table.increments('id').primary();
        table.string('data').notNullable();
        table.string('rep').notNullable();
        table.string('obs');
        table.integer('id_exame').notNullable().unsigned()
            .references('id').inTable('exame');
    })
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTable('exame_realizado');
}
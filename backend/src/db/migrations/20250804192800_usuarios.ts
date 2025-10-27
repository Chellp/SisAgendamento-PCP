import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    return knex.schema.createTable('usuarios', (table) => {
        table.increments('id').primary();
        table.string('email').notNullable();
        table.string('senha').notNullable();
        table.integer('id_perfil').notNullable(); //fk perfil
    })
}


export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTable('usuarios')
}


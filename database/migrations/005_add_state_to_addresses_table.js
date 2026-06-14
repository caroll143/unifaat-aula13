export async function up(postgres) {
    await postgres.query(`
        ALTER TABLE addresses
        ADD COLUMN state VARCHAR(255) NULL
    `)
}

export async function down(postgres) {
    await postgres.query(`
        ALTER TABLE addresses
        DROP COLUMN state
    `)
}

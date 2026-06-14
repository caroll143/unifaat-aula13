import postgres from '../../database/connections/postgres.js'

export default {
    name: 'liste-tables',
    description: 'Lista as tabelas do banco de dados',

    async handle() {
        const result = await postgres.query(`
            SELECT table_name
            FROM information_schema.tables
            WHERE table_schema = 'public'
            ORDER BY table_name
        `)

        console.log('Tabelas encontradas:')

        result.rows.forEach(row => {
            console.log(`- ${row.table_name}`)
        })

        await postgres.close()
    }
}
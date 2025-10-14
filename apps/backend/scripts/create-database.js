const { Client } = require('pg');

async function createDatabase() {
  // Conectar ao postgres (banco padrão) para criar o banco uema_digital_repo
  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'postgres',
    database: 'postgres', // Conecta ao banco padrão
  });

  try {
    await client.connect();
    console.log('[DATABASE] Conectado ao PostgreSQL');

    // Verificar se o banco já existe
    const checkDb = await client.query(
      "SELECT 1 FROM pg_database WHERE datname = 'uema_digital_repo'"
    );

    if (checkDb.rows.length > 0) {
      console.log('[INFO] Banco de dados "uema_digital_repo" já existe');
    } else {
      // Criar o banco
      await client.query('CREATE DATABASE uema_digital_repo');
      console.log('[SUCCESS] Banco de dados "uema_digital_repo" criado com sucesso!');
    }
  } catch (error) {
    console.error('[ERROR] Erro ao criar banco de dados:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

createDatabase();

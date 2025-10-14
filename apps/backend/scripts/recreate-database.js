const { Client } = require('pg');

async function recreateDatabase() {
  // Conectar ao postgres (banco padrão)
  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'postgres',
    database: 'postgres',
  });

  try {
    await client.connect();
    console.log('[DATABASE] Conectado ao PostgreSQL');

    // Desconectar todos os usuários do banco
    await client.query(`
      SELECT pg_terminate_backend(pid)
      FROM pg_stat_activity
      WHERE datname = 'uema_digital_repo' AND pid <> pg_backend_pid()
    `);
    console.log('[DATABASE] Conexões encerradas');

    // Dropar o banco se existir
    await client.query('DROP DATABASE IF EXISTS uema_digital_repo');
    console.log('[DATABASE] Banco antigo removido');

    // Criar o banco novamente
    await client.query('CREATE DATABASE uema_digital_repo');
    console.log('[SUCCESS] Banco de dados "uema_digital_repo" criado com sucesso!');
  } catch (error) {
    console.error('[ERROR] Erro:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

recreateDatabase();

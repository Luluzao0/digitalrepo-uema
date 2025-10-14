import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'uema_digital_repo',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'postgres',
  {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: true,
    },
  }
);

export const connectDatabase = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('[DATABASE] PostgreSQL conectado com sucesso!');
    console.log(`[DATABASE] ${process.env.DB_NAME || 'uema_digital_repo'}`);
    
    // Sincronizar models em desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ alter: false });
      console.log('[DATABASE] Models sincronizados com PostgreSQL');
    }
  } catch (error) {
    console.error('[ERROR] Erro ao conectar ao PostgreSQL:', error);
    throw error;
  }
};

export default sequelize;

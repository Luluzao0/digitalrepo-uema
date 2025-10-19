#!/usr/bin/env node
/**
 * Script para criar usuário admin
 * Uso: node scripts/create-admin.js
 */

const { Sequelize } = require('sequelize');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const path = require('path');

// Carregar variáveis de ambiente
dotenv.config();

// Importar o modelo User
const User = require('../src/models/User').default;

// Conectar ao banco
const sequelize = new Sequelize(
  process.env.DB_NAME || 'uema_digital_repo',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'postgres',
  {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    dialect: 'postgres',
  }
);

async function createAdmin() {
  try {
    // Conectar
    await sequelize.authenticate();
    console.log('✅ Conectado ao PostgreSQL');

    // Hash da senha
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    console.log('🔐 Hash gerado:', hashedPassword);

    // Criar usuário
    const user = await User.create({
      name: 'Super Admin UEMA',
      email: 'admin@uema.br',
      password: hashedPassword, // Salva direto sem fazer hash novamente
      role: 'admin',
      sector: 'REITORIA',
      department: 'TI',
      position: 'Administrador de Sistemas',
      isActive: true,
      isEmailVerified: true,
    });

    console.log('✅ Admin criado com sucesso!');
    console.log('📧 Email:', user.email);
    console.log('🔑 Role:', user.role);

    // Desconectar
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro:', error.message);
    process.exit(1);
  }
}

createAdmin();

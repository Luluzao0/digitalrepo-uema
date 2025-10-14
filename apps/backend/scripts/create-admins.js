const axios = require('axios');

const API_URL = process.env.API_URL || 'http://localhost:5000/api';

const admins = [
  {
    name: 'Admin PROGEP',
    email: 'progep@uema.br',
    password: 'Admin@2024',
    cpf: '111.111.111-11',
    phone: '(98) 3131-1111',
    sector: 'PROGEP',
    department: 'Gestão de Pessoas',
    position: 'Administrador do Sistema',
  },
  {
    name: 'Admin PROPLAD',
    email: 'proplad@uema.br',
    password: 'Admin@2024',
    cpf: '222.222.222-22',
    phone: '(98) 3132-2222',
    sector: 'PROPLAD',
    department: 'Planejamento e Administração',
    position: 'Administrador do Sistema',
  },
  {
    name: 'Admin Protocolo',
    email: 'protocolo@uema.br',
    password: 'Admin@2024',
    cpf: '333.333.333-33',
    phone: '(98) 3133-3333',
    sector: 'Protocolo',
    department: 'Protocolo',
    position: 'Administrador do Sistema',
  },
  {
    name: 'Admin PROEXAE',
    email: 'proexae@uema.br',
    password: 'Admin@2024',
    cpf: '444.444.444-44',
    phone: '(98) 3134-4444',
    sector: 'PROEXAE',
    department: 'Extensão e Assuntos Estudantis',
    position: 'Administrador do Sistema',
  },
  {
    name: 'Admin PPG',
    email: 'ppg@uema.br',
    password: 'Admin@2024',
    cpf: '555.555.555-55',
    phone: '(98) 3135-5555',
    sector: 'PPG',
    department: 'Pós-Graduação',
    position: 'Administrador do Sistema',
  },
  {
    name: 'Admin PROG',
    email: 'prog@uema.br',
    password: 'Admin@2024',
    cpf: '666.666.666-66',
    phone: '(98) 3136-6666',
    sector: 'PROG',
    department: 'Graduação',
    position: 'Administrador do Sistema',
  },
  {
    name: 'Super Admin UEMA',
    email: 'admin@uema.br',
    password: 'Admin@2024',
    cpf: '000.000.000-00',
    phone: '(98) 3130-0000',
    sector: 'PROGEP',
    department: 'TI',
    position: 'Super Administrador',
  },
];

async function createAdmins() {
  console.log('🚀 Iniciando criação de administradores...');
  console.log(`📡 API URL: ${API_URL}\n`);

  let successCount = 0;
  let existingCount = 0;
  let errorCount = 0;

  for (const admin of admins) {
    try {
      const response = await axios.post(`${API_URL}/auth/register`, admin);
      console.log(`[SUCCESS] ${admin.name} criado com sucesso!`);
      console.log(`   Email: ${admin.email}`);
      console.log(`   Senha: ${admin.password}`);
      console.log(`   Setor: ${admin.sector}\n`);
      successCount++;
    } catch (error) {
      if (error.response?.status === 400 && error.response?.data?.message?.includes('já')) {
        console.log(`[INFO] ${admin.name} já existe no sistema!`);
        console.log(`   Email: ${admin.email}\n`);
        existingCount++;
      } else if (error.code === 'ECONNREFUSED') {
        console.error(`[ERROR] Não foi possível conectar ao servidor!`);
        console.error(`   Certifique-se de que o backend está rodando em ${API_URL}\n`);
        errorCount++;
        break;
      } else {
        console.error(`[ERROR] Erro ao criar ${admin.name}:`);
        console.error(`   ${error.response?.data?.message || error.message}\n`);
        errorCount++;
      }
    }

    // Pequeno delay para não sobrecarregar
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  console.log('\n' + '='.repeat(60));
  console.log('[SUMMARY] RESUMO DA CRIAÇÃO');
  console.log('='.repeat(60));
  console.log(`[SUCCESS] Criados com sucesso: ${successCount}`);
  console.log(`[INFO] Já existiam: ${existingCount}`);
  console.log(`[ERROR] Erros: ${errorCount}`);
  console.log(`[TOTAL] Total processados: ${admins.length}`);
  console.log('='.repeat(60));

  if (successCount > 0 || existingCount > 0) {
    console.log('\n[CREDENTIALS] CREDENCIAIS DE ACESSO:');
    console.log('='.repeat(60));
    admins.forEach(admin => {
      console.log(`${admin.sector.padEnd(12)} | ${admin.email.padEnd(25)} | Admin@2024`);
    });
    console.log('='.repeat(60));
  }

  console.log('\n[DONE] Processo concluído!');
  console.log('\n[WARNING] LEMBRE-SE: Mude as senhas em produção!\n');
}

// Verificar se o servidor está rodando antes de criar
async function checkServer() {
  try {
    await axios.get(API_URL.replace('/api', '/health'));
    return true;
  } catch (error) {
    return false;
  }
}

(async () => {
  console.log('[CHECK] Verificando se o servidor está rodando...\n');
  
  const serverRunning = await checkServer();
  
  if (!serverRunning) {
    console.error('[ERROR] Servidor não está respondendo!');
    console.error(`   URL testada: ${API_URL.replace('/api', '/health')}`);
    console.error('\n[HELP] Solução:');
    console.error('   1. Abra outro terminal');
    console.error('   2. Execute: cd apps/backend');
    console.error('   3. Execute: npm run dev');
    console.error('   4. Aguarde o servidor iniciar');
    console.error('   5. Execute este script novamente\n');
    process.exit(1);
  }

  console.log('[SUCCESS] Servidor está rodando!\n');
  await createAdmins();
})();

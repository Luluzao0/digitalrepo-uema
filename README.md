# 📚 Repositório Digital UEMA

> Sistema de gerenciamento de informações, processos e documentos dos setores da Universidade Estadual do Maranhão (UEMA).

📖 **[Ver Índice Completo da Documentação →](DOCS_INDEX.md)**

---

## 🎯 Objetivo

Desenvolver um repositório digital completo para centralizar e organizar informações dos setores:
- **PROGEP** - Pró-Reitoria de Gestão de Pessoas
- **PROPLAD** - Pró-Reitoria de Planejamento e Administração
- **Protocolo** - Setor de Protocolo
- **PROEXAE** - Pró-Reitoria de Extensão e Assuntos Estudantis
- **PPG** - Programa de Pós-Graduação
- **PROG** - Pró-Reitoria de Graduação

## 🏗️ Arquitetura

Este é um monorepo que contém:

### 📱 Apps
- **`apps/web`** - Aplicação Web (React + TypeScript + Vite)
- **`apps/mobile`** - Aplicação Mobile (React Native + Expo Go)
- **`apps/backend`** - API REST (Node.js + Express + TypeScript)

### 📦 Packages
- **`packages/shared`** - Código compartilhado (tipos, utilitários, constantes)

## 🚀 Tecnologias

### Frontend Web
- React 18
- TypeScript
- Vite
- React Router
- Axios
- TailwindCSS
- React Query

### Mobile (Expo Go Compatible)
- React Native 0.74.5
- TypeScript
- Expo SDK 51
- React Navigation
- Axios
- Zustand

### Backend
- Node.js 18+
- Express
- TypeScript
- **PostgreSQL + Sequelize ORM**
- JWT Authentication (Access + Refresh Tokens)
- **Cohere AI** (Chat, Rerank, Embeddings)

## 🤖 Integração com IA Cohere

O sistema utiliza **Cohere AI** para funcionalidades avançadas:
- 💬 **Chat Assistente** - Assistente virtual contextual sobre UEMA
- 📋 **Análise de Documentos** - Resumo automático e extração de tags
- 🔍 **Busca Semântica** - Rerank multilíngue para busca inteligente
- 📊 **Sugestões de Processos** - Recomendações de ações e análise de riscos
- 🏷️ **Categorização Automática** - Classificação inteligente de documentos/processos

**Modelos Utilizados:**
- `x` - Chat e análise
- `x` - Busca semântica
- `x` - Embeddings e classificação

## 📋 Pré-requisitos

- Node.js >= 18.0.0
- npm >= 9.0.0
- Git
- **PostgreSQL >= 14.0**
- **Conta Cohere AI** (gratuita em https://dashboard.cohere.com/)

## 🛠️ Instalação

```bash
# Clone o repositório
git clone https://github.com/luluzao0/digital-repo.git
cd digitalrepo

# Instale as dependências
npm install

# Configure o PostgreSQL (veja MIGRATION_GUIDE.md)
# Crie o banco: uema_digital_repo

# Configure as variáveis de ambiente
cp apps/backend/.env.example apps/backend/.env
cp apps/web/.env.example apps/web/.env

# Edite apps/backend/.env com suas credenciais:
# - PostgreSQL (DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD)
# - Cohere AI (COHERE_API_KEY)
# - JWT (JWT_SECRET)

# Execute as migrations do banco
cd apps/backend
npm run migrate
```

📖 **Para instruções detalhadas, consulte**: [apps/backend/MIGRATION_GUIDE.md](apps/backend/MIGRATION_GUIDE.md)

## 🎮 Como Usar

### Desenvolvimento

#### 1. Backend (API)
```bash
cd apps/backend

# Instale as dependências
npm install

# Configure o .env com suas credenciais:
# - PostgreSQL (DB_HOST, DB_USER, DB_PASSWORD, etc.)
# - Cohere AI (COHERE_API_KEY)
# - JWT (JWT_SECRET)

# Execute as migrations
npm run migrate

# Inicie o servidor
npm run dev

# Servidor rodará em http://localhost:5000
```

#### 2. Web (React)
```bash
cd apps/web
npm install
npm run dev
# Aplicação rodará em http://localhost:5173
```

#### 3. Mobile (Expo Go)
```bash
cd apps/mobile
npm install
npm start
# Escaneie o QR Code com o Expo Go no celular
```

**📱 Para Mobile:**
1. Instale o [Expo Go](https://expo.dev/client) no celular (iOS/Android)
2. Certifique-se de estar na mesma rede Wi-Fi
3. Execute `npm start` no diretório `apps/mobile`
4. Escaneie o QR Code com o Expo Go
5. O app será carregado automaticamente no celular!

**Ou use o túnel para redes diferentes:**
```bash
npm run start:tunnel
```

### Build

```bash
# Build da aplicação web
npm run build:web

# Build do backend
npm run build:backend
```

## 📁 Estrutura do Projeto

```
digitalrepo/
├── apps/
│   ├── web/              # Aplicação React Web
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── services/
│   │   │   ├── hooks/
│   │   │   ├── contexts/
│   │   │   └── utils/
│   │   └── package.json
│   │
│   ├── mobile/           # Aplicação React Native
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── screens/
│   │   │   ├── navigation/
│   │   │   ├── services/
│   │   │   └── utils/
│   │   └── package.json
│   │
│   └── backend/          # API Node.js
│       ├── src/
│       │   ├── controllers/
│       │   ├── models/
│       │   ├── routes/
│       │   ├── middleware/
│       │   ├── services/
│       │   └── config/
│       └── package.json
│
├── packages/
│   └── shared/           # Código compartilhado
│       ├── src/
│       │   ├── types/
│       │   ├── constants/
│       │   └── utils/
│       └── package.json
│
└── package.json
```

## 🔒 Segurança

- Autenticação JWT
- Controle de acesso baseado em roles (RBAC)
- Criptografia de dados sensíveis
- Validação de entrada de dados
- Rate limiting
- CORS configurado

## 🧪 Testes

```bash
# Executar todos os testes
npm run test

# Testes com coverage
npm run test:coverage
```

## � Documentação

### Guias de Início Rápido
- 📱 **[EXPO_GO_GUIDE.md](EXPO_GO_GUIDE.md)** - Guia rápido de 5 minutos para Expo Go
- 👁️ **[EXPO_GO_VISUAL_GUIDE.md](EXPO_GO_VISUAL_GUIDE.md)** - Guia visual passo a passo
- 📋 **[EXPO_GO_SUMMARY.md](EXPO_GO_SUMMARY.md)** - Resumo de todas as mudanças

### Documentação Técnica
- 🏗️ **[ARCHITECTURE.md](ARCHITECTURE.md)** - Arquitetura detalhada do sistema
- 🔄 **[apps/backend/MIGRATION_GUIDE.md](apps/backend/MIGRATION_GUIDE.md)** - Guia PostgreSQL + Cohere AI
- 🤝 **[CONTRIBUTING.md](CONTRIBUTING.md)** - Guia de contribuição
- 📝 **[CHANGELOG.md](CHANGELOG.md)** - Histórico de versões
- 🔧 **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Solução de problemas comuns

### Documentação por App
- 🌐 `apps/web/README.md` - Documentação do app web
- 📱 `apps/mobile/README.md` - Documentação do app mobile (Expo Go)
- 🔌 `apps/backend/README.md` - Documentação da API

## 🚀 Scripts Auxiliares

### Windows (PowerShell)
```powershell
.\start.bat
```

### Linux/Mac (Bash)
```bash
chmod +x start.sh
./start.sh
```

Estes scripts oferecem um menu interativo para iniciar:
1. Backend (API)
2. Web (React)
3. Mobile (Expo Go)
4. Mobile com Túnel
5. Backend + Web

## �📝 Boas Práticas

- ✅ TypeScript strict mode
- ✅ ESLint configurado
- ✅ Prettier para formatação
- ✅ Commits convencionais
- ✅ Git hooks com Husky
- ✅ Versionamento semântico
- ✅ Documentação inline
- ✅ Code review obrigatório

## 🤝 Contribuindo

1. Fork o projeto
2. Crie sua feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Padrão de Commits

```
feat: nova funcionalidade
fix: correção de bug
docs: documentação
style: formatação
refactor: refatoração
test: testes
chore: tarefas de manutenção
```

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Equipe

Desenvolvido pela equipe de TI da UEMA

## 📞 Suporte

Para suporte, email: ti@uema.br

# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adhere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [2.0.0] - 2025-01-XX

### 🔄 BREAKING CHANGES

#### Migração de Banco de Dados
- **MIGRADO**: MongoDB → PostgreSQL 14+
- **ORM**: Mongoose → Sequelize 6.35.2
- **Drivers**: mongoose → pg + pg-hstore + sequelize

#### Migração de IA
- **MIGRADO**: OpenAI GPT → Cohere AI
- **SDK**: openai → cohere-ai 7.7.0
- **Modelos**: 
  - Chat: `command-r-plus`
  - Busca: `rerank-multilingual-v3.0`
  - Embeddings: `embed-multilingual-v3.0`

### ✨ Adicionado

#### Backend - Banco de Dados PostgreSQL
- Configuração Sequelize com connection pooling
- 3 migrations completas (users, documents, processes)
- **User Model** (23 campos):
  - Autenticação: email, password (bcrypt), refreshToken
  - Perfil: cpf, phone, department, position, avatar
  - Configurações: preferences (JSONB), isActive, isEmailVerified
  - Segurança: passwordResetToken, passwordResetExpires
  - Audit: lastLogin, createdAt, updatedAt
- **Document Model** (35 campos):
  - Arquivo: fileUrl, fileName, fileSize, mimeType, fileExtension
  - Organização: sector, category, tags[], metadata (JSONB)
  - Versionamento: version, versionHistory (JSONB)
  - Workflow: status, approvedBy, approvedAt, rejectedBy, rejectionReason
  - Analytics: downloadCount, viewCount
  - IA: ocrText, aiSummary, aiTags[]
- **Process Model** (38 campos):
  - Identificação: processId (único), title, description
  - Status: status (6 estados), priority (4 níveis), progress (0-100%)
  - Pessoas: createdById, assignedTo[], approvers[], reviewers[]
  - Workflow: history (JSONB), customFields (JSONB)
  - Prazos: dueDate, startedAt, completedAt, estimatedHours, actualHours
  - IA: aiRecommendations[], aiRisk (low/medium/high)
  - Vinculação: attachments[], linkedProcesses[]
- Associações: User hasMany Documents/Processes
- Índices otimizados para busca e performance
- Scripts npm: migrate, migrate:undo, seed

#### Backend - Integração Cohere AI
- **ai.controller.ts** com 5 endpoints:
  1. `/api/ai/chat` - Chat assistente contextual UEMA
  2. `/api/ai/analyze-document/:id` - Análise automática de documentos
  3. `/api/ai/search-semantic` - Busca semântica com Rerank
  4. `/api/ai/suggest-process/:id` - Sugestões inteligentes para processos
  5. `/api/ai/auto-categorize` - Categorização automática
- Chat com histórico de conversação
- Análise de documentos: resumo + palavras-chave + categoria
- Busca semântica multilíngue (português)
- Recomendações de ações para processos
- Avaliação automática de riscos (low/medium/high)
- Classificação de documentos/processos

#### Backend - Autenticação Aprimorada
- Refresh tokens com rotação
- JWT expiration configurável (7d access, 30d refresh)
- Password hashing via Sequelize hooks (beforeCreate/beforeUpdate)
- Método comparePassword nos modelos User
- toJSON automático para remover campos sensíveis

#### Documentação
- **MIGRATION_GUIDE.md** completo:
  - Instruções de instalação PostgreSQL
  - Setup de banco de dados
  - Obtenção de API Key Cohere
  - Configuração .env
  - Execução de migrations
  - Estrutura completa das tabelas
  - Exemplos de uso da IA
  - Troubleshooting
- README.md atualizado com novos requisitos
- .env.example com variáveis PostgreSQL + Cohere

### 🔧 Modificado

#### Backend - Controllers
- **auth.controller.ts**: Reescrito para Sequelize
  - User.findOne({where: {email}})
  - user.comparePassword()
  - user.update({lastLogin, refreshToken})
- Todos os controllers adaptados para sintaxe Sequelize

#### Backend - Configuração
- database.ts reescrito para PostgreSQL
- Variáveis de ambiente:
  - Adicionado: DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD, COHERE_API_KEY, JWT_REFRESH_EXPIRES_IN
  - Removido: MONGODB_URI, OPENAI_API_KEY
- Scripts package.json: dev, build, migrate, seed

### 🗑️ Removido
- MongoDB e Mongoose
- OpenAI SDK
- Modelos Mongoose antigos (User, Document, Process)
- Controllers MongoDB antigos

### 📚 Documentação
- Novo guia de migração PostgreSQL + Cohere
- Atualização de README com novos pré-requisitos
- Estrutura do banco documentada
- Exemplos de API Cohere

---

## [1.0.0] - 2024-10-05

### ✨ Adicionado

#### Infraestrutura
- Configuração inicial do monorepo com workspaces npm
- Estrutura de pastas para web, mobile, backend e shared
- Sistema de build e desenvolvimento para todos os apps
- Configuração TypeScript para todo o projeto
- Sistema de versionamento Git
- Scripts de inicialização rápida (start.sh / start.bat)

#### Web App (React + Vite)
- Aplicação React 18 com TypeScript
- React Router para navegação
- TailwindCSS para estilização
- React Query para gerenciamento de estado do servidor
- Zustand para gerenciamento de estado local
- Páginas principais: Home, Dashboard, Documentos, Processos, Setores, Busca, IA
- Componentes compartilhados: Layout, Header, Sidebar
- Sistema de autenticação com JWT
- Integração com API backend

#### Mobile App (React Native + Expo Go)
- Aplicação React Native 0.74.5 com Expo SDK 51
- **Totalmente compatível com Expo Go** 📱
- React Navigation (Stack e Bottom Tabs)
- Screens: Login, Home, Documentos, Processos, Setores, Perfil
- Suporte para iOS e Android
- Integração com API backend
- Modo túnel para redes diferentes
- Hot reload e fast refresh
- Configuração metro bundler
- Assets e splash screen UEMA

#### Backend (Node.js + Express)
- API RESTful com Express e TypeScript
- Autenticação JWT
- Conexão com MongoDB via Mongoose
- Modelos de dados: User, Document, Process
- Controllers para autenticação, documentos, processos e setores
- Middleware de autenticação e autorização
- Validação de entrada com express-validator
- Segurança com Helmet, CORS e bcrypt
- Integração com OpenAI GPT-3.5-turbo

#### Inteligência Artificial
- Assistente virtual para consultas
- Análise automática de documentos
- Categorização e geração de tags
- Busca semântica

#### Shared Package
- Tipos TypeScript compartilhados
- Constantes do sistema (setores, status, roles)
- Funções utilitárias (formatação, validação)
- Código reutilizável entre apps

#### Documentação
- README.md completo com instruções
- ARCHITECTURE.md detalhando a arquitetura
- CONTRIBUTING.md com guia de contribuição
- EXPO_GO_GUIDE.md - Guia rápido do Expo Go
- TROUBLESHOOTING.md - Solução de problemas
- README específico para mobile com instruções Expo Go
- Documentação inline no código
- Comentários explicativos

### 🏗️ Arquitetura

- **Monorepo**: Estrutura modular com workspaces
- **Frontend**: React (web) e React Native (mobile)
- **Backend**: Node.js + Express + MongoDB
- **IA**: Integração com OpenAI API
- **Autenticação**: JWT com refresh tokens
- **Segurança**: RBAC, CORS, Helmet, bcrypt

### 📦 Setores Implementados

- PROGEP - Pró-Reitoria de Gestão de Pessoas
- PROPLAD - Pró-Reitoria de Planejamento e Administração
- Protocolo - Setor de Protocolo
- PROEXAE - Pró-Reitoria de Extensão e Assuntos Estudantis
- PPG - Programa de Pós-Graduação
- PROG - Pró-Reitoria de Graduação

### 🔒 Segurança

- Autenticação JWT
- Passwords hasheados com bcrypt
- CORS configurado
- Helmet para headers de segurança
- Validação de entrada
- RBAC (admin, user, viewer)

### 🤖 Funcionalidades de IA

- Chat interativo com assistente virtual
- Análise e categorização de documentos
- Sugestão automática de tags
- Busca semântica inteligente
- Compreensão de linguagem natural

### 📱 Funcionalidades Mobile

- Login e autenticação
- Visualização de documentos
- Gerenciamento de processos
- Navegação por setores
- Perfil de usuário

### 🌐 Funcionalidades Web

- Dashboard com estatísticas
- Upload e gerenciamento de documentos
- Criação e acompanhamento de processos
- Busca avançada
- Assistente IA integrado
- Gestão de setores

### 🛠️ Tecnologias

#### Frontend Web
- React 18.2.0
- TypeScript 5.2.2
- Vite 5.0.8
- React Router 6.20.0
- TailwindCSS 3.3.6
- Axios 1.6.2
- Zustand 4.4.7
- React Query 5.12.2

#### Mobile
- React Native 0.74.5
- Expo SDK ~51.0.0 (compatível com Expo Go)
- Expo Status Bar ~1.12.1
- Expo Linking ~6.3.0
- Expo Constants ~16.0.0
- Expo Splash Screen ~0.27.0
- React Navigation 6.1.9
- TypeScript 5.3.3
- React Native Gesture Handler ~2.16.1

#### Backend
- Node.js >= 18.0.0
- Express 4.18.2
- TypeScript 5.3.3
- MongoDB com Mongoose 8.0.3
- JWT 9.0.2
- OpenAI 4.20.1
- Bcrypt 2.4.3

### 📄 Licença

- MIT License

---

**Nota**: Esta é a primeira versão estável do sistema. Contribuições são bem-vindas!

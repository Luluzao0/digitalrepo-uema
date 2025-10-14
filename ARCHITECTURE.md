# Arquitetura do Sistema - Repositório Digital UEMA

## Visão Geral

O Repositório Digital UEMA é um sistema full-stack desenvolvido em arquitetura de monorepo, composto por aplicações web, mobile e backend, com integração de Inteligência Artificial para otimização de processos.

## Arquitetura de Alto Nível

```
┌─────────────────────────────────────────────────────────────┐
│                    CAMADA DE APRESENTAÇÃO                    │
├──────────────────────────┬──────────────────────────────────┤
│   Web (React + Vite)     │   Mobile (React Native + Expo)   │
│   - React 18             │   - React Native 0.73             │
│   - TypeScript           │   - TypeScript                    │
│   - React Router         │   - React Navigation              │
│   - TailwindCSS          │   - Styled Components             │
│   - React Query          │   - React Query                   │
│   - Zustand              │   - Zustand                       │
└──────────────────────────┴──────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      CAMADA DE API                           │
├──────────────────────────────────────────────────────────────┤
│                  Backend (Node.js + Express)                 │
│   - Express.js                                               │
│   - TypeScript                                               │
│   - JWT Authentication                                       │
│   - OpenAI Integration                                       │
│   - Mongoose ODM                                             │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  CAMADA DE PERSISTÊNCIA                      │
├──────────────────────────────────────────────────────────────┤
│               MongoDB (Database NoSQL)                       │
│   - Users Collection                                         │
│   - Documents Collection                                     │
│   - Processes Collection                                     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    SERVIÇOS EXTERNOS                         │
├──────────────────────────────────────────────────────────────┤
│   - OpenAI API (GPT-3.5-turbo)                              │
│   - Armazenamento de Arquivos                               │
└─────────────────────────────────────────────────────────────┘
```

## Estrutura do Monorepo

```
digitalrepo/
├── apps/
│   ├── web/              # Aplicação Web React
│   ├── mobile/           # Aplicação Mobile React Native (Expo Go)
│   └── backend/          # API Node.js/Express
│
├── packages/
│   └── shared/           # Código compartilhado
│       ├── types/        # TypeScript types
│       ├── constants/    # Constantes
│       └── utils/        # Utilitários
│
└── package.json          # Root package.json com workspaces
```

## Fluxo de Dados

### Autenticação

```
1. User → Login Form (Web/Mobile)
2. Credentials → POST /api/auth/login
3. Backend → Validate credentials
4. Backend → Generate JWT Token
5. Token → Stored in LocalStorage/AsyncStorage
6. Token → Sent in Authorization header for subsequent requests
```

### Upload de Documentos

```
1. User → Select File (Web/Mobile)
2. File + Metadata → POST /api/documents
3. Backend → Validate file
4. Backend → Store file reference
5. Backend → Create document record in MongoDB
6. Optional: Backend → Send to OpenAI for analysis
7. Response → Return document data
8. Frontend → Update UI
```

### Consulta com IA

```
1. User → Type question (Web/Mobile)
2. Message → POST /api/ai/chat
3. Backend → Build context from database
4. Backend → Send to OpenAI API
5. OpenAI → Process and respond
6. Backend → Format response
7. Response → Display to user
```

## Modelos de Dados

### User
```typescript
{
  _id: ObjectId
  name: string
  email: string (unique)
  password: string (hashed)
  role: 'admin' | 'user' | 'viewer'
  sector: SectorType
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}
```

### Document
```typescript
{
  _id: ObjectId
  title: string
  description: string
  fileUrl: string
  fileName: string
  fileSize: number
  mimeType: string
  sector: SectorType
  category: string
  tags: string[]
  uploadedBy: ObjectId (ref: User)
  isPublic: boolean
  version: number
  metadata: Object
  createdAt: Date
  updatedAt: Date
}
```

### Process
```typescript
{
  _id: ObjectId
  processId: string (unique)
  title: string
  description: string
  sector: SectorType
  status: ProcessStatus
  priority: Priority
  assignedTo: ObjectId[] (ref: User)
  createdBy: ObjectId (ref: User)
  documents: ObjectId[] (ref: Document)
  dueDate: Date
  completedAt: Date
  tags: string[]
  history: ProcessHistoryEntry[]
  createdAt: Date
  updatedAt: Date
}
```

## APIs e Endpoints

### Authentication
- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Documents
- `GET /api/documents` - Listar documentos
- `GET /api/documents/:id` - Obter documento por ID
- `POST /api/documents` - Criar novo documento
- `PUT /api/documents/:id` - Atualizar documento
- `DELETE /api/documents/:id` - Deletar documento
- `GET /api/documents/search` - Buscar documentos

### Processes
- `GET /api/processes` - Listar processos
- `GET /api/processes/:id` - Obter processo por ID
- `POST /api/processes` - Criar novo processo
- `PUT /api/processes/:id` - Atualizar processo
- `DELETE /api/processes/:id` - Deletar processo

### Sectors
- `GET /api/sectors` - Listar setores
- `GET /api/sectors/:name/stats` - Estatísticas do setor

### AI
- `POST /api/ai/chat` - Chat com assistente IA
- `POST /api/ai/analyze-document` - Analisar documento
- `POST /api/ai/search-semantic` - Busca semântica

## Segurança

### Autenticação e Autorização
- JWT (JSON Web Tokens) para autenticação
- Tokens com expiração configurável (padrão: 7 dias)
- Middleware de autenticação em todas as rotas protegidas
- RBAC (Role-Based Access Control) com roles: admin, user, viewer

### Proteções
- Helmet.js para headers de segurança
- CORS configurado
- Rate limiting (a implementar)
- Validação de entrada com express-validator
- Sanitização de dados
- Passwords hasheados com bcrypt

## Integração com IA

### OpenAI GPT-3.5-turbo

**Casos de Uso:**

1. **Assistente Virtual**
   - Responde perguntas sobre o sistema
   - Ajuda na navegação
   - Fornece informações sobre setores

2. **Análise de Documentos**
   - Categorização automática
   - Sugestão de tags
   - Geração de resumos

3. **Busca Semântica**
   - Compreensão de intenção do usuário
   - Busca por similaridade de conteúdo
   - Recomendações inteligentes

**Prompt Engineering:**
```
Sistema: "Você é um assistente virtual do Repositório Digital da UEMA..."
Contexto: Informações sobre setores, documentos disponíveis
Usuário: Pergunta ou comando
Resposta: Assistente fornece resposta contextualizada
```

## Escalabilidade

### Estratégias
- Arquitetura de microserviços (preparada para migração)
- Cache com Redis (a implementar)
- CDN para arquivos estáticos
- Load balancing
- Database indexing
- Paginação em todas as listagens

### Performance
- Compressão de respostas (gzip)
- Lazy loading de componentes
- Code splitting
- Image optimization
- Query optimization

## Deployment

### Ambientes
- **Development**: Local (localhost)
- **Staging**: Servidor de testes
- **Production**: Servidor de produção

### CI/CD Pipeline (sugerido)
```
1. Git Push → GitHub
2. GitHub Actions → Run tests
3. Build applications
4. Deploy to server
5. Run migrations
6. Health check
```

## Monitoramento

### Métricas (a implementar)
- Application Performance Monitoring (APM)
- Error tracking (Sentry)
- Logs centralizados
- Database monitoring
- API response times
- User analytics

## Backup e Recuperação

### Estratégia
- Backup diário do MongoDB
- Backup de arquivos em storage
- Retenção de 30 dias
- Testes periódicos de recuperação
- Disaster recovery plan

## Evolução Futura

### Roadmap
1. Implementação de notificações em tempo real (WebSockets)
2. Sistema de workflow avançado
3. Assinatura digital de documentos
4. Integração com sistemas externos (SIAPE, etc)
5. App móvel nativo (iOS/Android)
6. Dashboard de analytics avançado
7. API pública para integrações
8. Sistema de backup automático

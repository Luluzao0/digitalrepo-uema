# 📡 API Reference - Endpoints Disponíveis

Base URL: `http://localhost:5000/api`

---

## 🔐 Autenticação

### Registro
```http
POST /auth/register
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@uema.br",
  "password": "senha123",
  "cpf": "123.456.789-00",
  "phone": "(98) 99999-9999",
  "sector": "PROGEP",
  "department": "RH",
  "position": "Analista"
}

Resposta:
{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "uuid",
      "name": "João Silva",
      "email": "joao@uema.br",
      "role": "user",
      "sector": "PROGEP"
    }
  }
}
```

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "joao@uema.br",
  "password": "senha123"
}

Resposta:
{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "user": {...}
  }
}
```

### Logout
```http
POST /auth/logout
Authorization: Bearer {token}

Resposta:
{
  "status": "success",
  "message": "Logout realizado com sucesso"
}
```

---

## 🤖 IA - Cohere

Todos os endpoints requerem autenticação: `Authorization: Bearer {token}`

### 1. Chat Assistente
```http
POST /ai/chat
Content-Type: application/json
Authorization: Bearer {token}

{
  "message": "Como faço para criar um processo?",
  "conversationHistory": [
    {
      "role": "user",
      "content": "Olá"
    },
    {
      "role": "assistant",
      "content": "Olá! Como posso ajudar?"
    }
  ]
}

Resposta:
{
  "status": "success",
  "data": {
    "message": "Para criar um processo, você deve...",
    "conversationId": "conv-123"
  }
}
```

### 2. Analisar Documento
```http
POST /ai/analyze-document/:documentId
Authorization: Bearer {token}

Resposta:
{
  "status": "success",
  "data": {
    "analysis": "Este documento trata de... Principais pontos: 1...",
    "aiTags": ["contrato", "professor", "admissão", "PROGEP"],
    "document": {
      "id": "uuid",
      "title": "Contrato Professor",
      "aiSummary": "...",
      "aiTags": [...]
    }
  }
}
```

### 3. Busca Semântica
```http
POST /ai/search-semantic
Content-Type: application/json
Authorization: Bearer {token}

{
  "query": "contratos de professores temporários",
  "sector": "PROGEP",
  "limit": 10
}

Resposta:
{
  "status": "success",
  "data": {
    "results": [
      {
        "id": "uuid",
        "title": "Contrato Temporário - João",
        "description": "...",
        "sector": "PROGEP",
        "category": "RH",
        "tags": ["contrato", "temporário"],
        "relevanceScore": 0.95
      }
    ],
    "query": "contratos de professores temporários",
    "totalResults": 5
  }
}
```

### 4. Sugestões para Processo
```http
POST /ai/suggest-process/:processId
Authorization: Bearer {token}

Resposta:
{
  "status": "success",
  "data": {
    "suggestions": "1. Verificar documentação pendente\n2. Solicitar parecer do departamento\n...",
    "aiRisk": "medium",
    "recommendations": [
      "Verificar documentação pendente",
      "Solicitar parecer do departamento",
      "Agendar reunião com interessados"
    ],
    "process": {
      "id": "uuid",
      "title": "...",
      "aiRecommendations": [...],
      "aiRisk": "medium"
    }
  }
}
```

### 5. Categorização Automática
```http
POST /ai/auto-categorize
Content-Type: application/json
Authorization: Bearer {token}

{
  "title": "Solicitação de férias - Maria Silva",
  "description": "Pedido de férias para o período de julho",
  "type": "process"
}

Resposta:
{
  "status": "success",
  "data": {
    "category": "RH",
    "confidence": 0.92,
    "suggestedTags": ["RH", "Processo"]
  }
}
```

---

## 📄 Documentos

### Listar Documentos
```http
GET /documents?sector=PROGEP&category=Contratos&page=1&limit=10
Authorization: Bearer {token}

Resposta:
{
  "status": "success",
  "data": {
    "documents": [...],
    "total": 50,
    "page": 1,
    "totalPages": 5
  }
}
```

### Criar Documento
```http
POST /documents
Content-Type: application/json
Authorization: Bearer {token}

{
  "title": "Contrato Professor",
  "description": "Contrato de admissão",
  "fileUrl": "https://storage.com/file.pdf",
  "fileName": "contrato.pdf",
  "fileSize": 1024000,
  "mimeType": "application/pdf",
  "fileExtension": "pdf",
  "sector": "PROGEP",
  "category": "Contratos",
  "tags": ["contrato", "professor"],
  "isPublic": false
}

Resposta:
{
  "status": "success",
  "data": {
    "document": {
      "id": "uuid",
      "title": "Contrato Professor",
      ...
    }
  }
}
```

### Buscar Documento
```http
GET /documents/:id
Authorization: Bearer {token}

Resposta:
{
  "status": "success",
  "data": {
    "document": {...}
  }
}
```

### Atualizar Documento
```http
PUT /documents/:id
Content-Type: application/json
Authorization: Bearer {token}

{
  "title": "Novo título",
  "description": "Nova descrição",
  "tags": ["nova", "tag"]
}

Resposta:
{
  "status": "success",
  "data": {
    "document": {...}
  }
}
```

### Deletar Documento
```http
DELETE /documents/:id
Authorization: Bearer {token}

Resposta:
{
  "status": "success",
  "message": "Documento deletado com sucesso"
}
```

### Aprovar Documento
```http
POST /documents/:id/approve
Authorization: Bearer {token}

Resposta:
{
  "status": "success",
  "data": {
    "document": {
      "status": "approved",
      "approvedBy": "uuid",
      "approvedAt": "2024-01-15T10:30:00Z"
    }
  }
}
```

### Rejeitar Documento
```http
POST /documents/:id/reject
Content-Type: application/json
Authorization: Bearer {token}

{
  "reason": "Documentação incompleta"
}

Resposta:
{
  "status": "success",
  "data": {
    "document": {
      "status": "rejected",
      "rejectedBy": "uuid",
      "rejectedAt": "2024-01-15T10:30:00Z",
      "rejectionReason": "Documentação incompleta"
    }
  }
}
```

---

## 📋 Processos

### Listar Processos
```http
GET /processes?sector=PROPLAD&status=in_progress&priority=high
Authorization: Bearer {token}

Resposta:
{
  "status": "success",
  "data": {
    "processes": [...],
    "total": 30,
    "page": 1,
    "totalPages": 3
  }
}
```

### Criar Processo
```http
POST /processes
Content-Type: application/json
Authorization: Bearer {token}

{
  "processId": "PROC-2024-001",
  "title": "Compra de Equipamentos",
  "description": "Aquisição de computadores para laboratório",
  "sector": "PROPLAD",
  "priority": "high",
  "category": "Compras",
  "dueDate": "2024-12-31",
  "assignedTo": ["uuid1", "uuid2"],
  "tags": ["compras", "equipamentos"]
}

Resposta:
{
  "status": "success",
  "data": {
    "process": {
      "id": "uuid",
      "processId": "PROC-2024-001",
      ...
    }
  }
}
```

### Buscar Processo
```http
GET /processes/:id
Authorization: Bearer {token}

Resposta:
{
  "status": "success",
  "data": {
    "process": {...}
  }
}
```

### Atualizar Status do Processo
```http
PATCH /processes/:id/status
Content-Type: application/json
Authorization: Bearer {token}

{
  "status": "completed",
  "progress": 100
}

Resposta:
{
  "status": "success",
  "data": {
    "process": {
      "status": "completed",
      "progress": 100,
      "completedAt": "2024-01-15T10:30:00Z"
    }
  }
}
```

### Adicionar Comentário ao Histórico
```http
POST /processes/:id/history
Content-Type: application/json
Authorization: Bearer {token}

{
  "action": "Documentação revisada",
  "notes": "Todos os documentos estão conformes"
}

Resposta:
{
  "status": "success",
  "data": {
    "process": {
      "history": [
        {
          "timestamp": "2024-01-15T10:30:00Z",
          "userId": "uuid",
          "action": "Documentação revisada",
          "notes": "..."
        }
      ]
    }
  }
}
```

---

## 🏢 Setores

### Listar Setores
```http
GET /sectors
Authorization: Bearer {token}

Resposta:
{
  "status": "success",
  "data": {
    "sectors": [
      {
        "id": "PROGEP",
        "name": "Pró-Reitoria de Gestão de Pessoas",
        "description": "...",
        "documentCount": 150,
        "processCount": 45
      },
      ...
    ]
  }
}
```

### Estatísticas do Setor
```http
GET /sectors/:sectorId/stats
Authorization: Bearer {token}

Resposta:
{
  "status": "success",
  "data": {
    "sector": "PROGEP",
    "documents": {
      "total": 150,
      "pending": 10,
      "approved": 130,
      "rejected": 10
    },
    "processes": {
      "total": 45,
      "pending": 5,
      "in_progress": 20,
      "completed": 15,
      "cancelled": 5
    }
  }
}
```

---

## 🔒 Autorização por Role

| Endpoint | admin | manager | user | viewer |
|----------|-------|---------|------|--------|
| **Auth** |
| POST /auth/register | ✅ | ✅ | ✅ | ✅ |
| POST /auth/login | ✅ | ✅ | ✅ | ✅ |
| **Documentos** |
| GET /documents | ✅ | ✅ | ✅ | ✅ |
| POST /documents | ✅ | ✅ | ✅ | ❌ |
| PUT /documents/:id | ✅ | ✅ | ✅ (próprios) | ❌ |
| DELETE /documents/:id | ✅ | ✅ | ❌ | ❌ |
| POST /documents/:id/approve | ✅ | ✅ | ❌ | ❌ |
| **Processos** |
| GET /processes | ✅ | ✅ | ✅ | ✅ |
| POST /processes | ✅ | ✅ | ✅ | ❌ |
| PATCH /processes/:id | ✅ | ✅ | ✅ (próprios) | ❌ |
| **IA** |
| POST /ai/chat | ✅ | ✅ | ✅ | ✅ |
| POST /ai/analyze-document/:id | ✅ | ✅ | ✅ | ❌ |
| POST /ai/search-semantic | ✅ | ✅ | ✅ | ✅ |

---

## 📊 Códigos de Status

| Código | Descrição |
|--------|-----------|
| 200 | Sucesso |
| 201 | Criado |
| 400 | Bad Request (dados inválidos) |
| 401 | Não autenticado |
| 403 | Não autorizado (sem permissão) |
| 404 | Não encontrado |
| 500 | Erro interno do servidor |

---

## 🔗 Exemplos com cURL

### Registro + Login + Chat
```bash
# 1. Registrar
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@uema.br","password":"123","sector":"PROGEP"}' \
  | jq -r '.data.token')

# 2. Chat IA
curl -X POST http://localhost:5000/api/ai/chat \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"message":"Olá, como você funciona?"}'
```

---

## 📚 Recursos

- **Postman Collection**: [Baixar](./postman_collection.json)
- **Swagger Docs**: http://localhost:5000/api-docs (em desenvolvimento)
- **Guia Completo**: [MIGRATION_GUIDE.md](MIGRATION_GUIDE.md)

---

**✨ API completa com PostgreSQL + Cohere AI pronta para uso!**

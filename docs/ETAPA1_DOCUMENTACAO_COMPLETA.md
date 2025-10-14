# Documentação Completa - Etapa 1: Planejamento
## DigitalRepo UEMA - Sistema de Repositório Institucional Digital

**Data:** 05 de outubro de 2025  
**Equipe:** Desenvolvimento UEMA  
**Status:** ✅ Completo

---

## 📝 Índice
1. [Contexto e Motivação](#contexto)
2. [O Problema Atual](#problema)
3. [A Solução Proposta](#solucao)
4. [Análise de Viabilidade](#viabilidade)
5. [Requisitos do Sistema](#requisitos)
6. [Planejamento e Cronograma](#planejamento)
7. [Modelagem do Sistema](#modelagem)

---

<a name="contexto"></a>
## 1. Contexto e Motivação

### Por que precisamos deste sistema?

A UEMA (Universidade Estadual do Maranhão) tem um sério problema de gestão documental. Atualmente, nossos documentos e processos administrativos estão completamente desorganizados:

- **Documentos físicos espalhados** por 6 setores diferentes sem controle centralizado
- **Processos perdidos** ou atrasados sem ninguém saber onde estão
- **Busca impossível**: encontrar um documento específico pode levar dias
- **Risco de perda**: documentos importantes podem ser extraviados ou danificados
- **Duplicação de esforços**: setores não compartilham informações entre si
- **Sem rastreabilidade**: impossível saber quem fez o quê e quando

### Quem vai usar o sistema?

**6 setores administrativos principais:**

1. **PROGEP** - Pró-Reitoria de Gestão de Pessoas
   - Férias, licenças, folha de pagamento, concursos públicos
   - ~15 usuários, ~200 documentos/mês

2. **PROPLAD** - Pró-Reitoria de Planejamento e Administração
   - Orçamento, contratos, licitações, relatórios financeiros
   - ~12 usuários, ~150 documentos/mês

3. **PROTOCOLO** - Protocolo Geral
   - Ofícios, memorandos, correspondências oficiais
   - ~8 usuários, ~300 documentos/mês

4. **PROEXAE** - Pró-Reitoria de Extensão e Assuntos Estudantis
   - Projetos de extensão, bolsas estudantis, eventos
   - ~10 usuários, ~100 documentos/mês

5. **PPG** - Pró-Reitoria de Pós-Graduação e Pesquisa
   - Dissertações, teses, projetos de pesquisa
   - ~20 usuários, ~80 documentos/mês

6. **PROG** - Pró-Reitoria de Graduação
   - PPCs, ementas, regulamentos acadêmicos
   - ~18 usuários, ~120 documentos/mês

**Total:** ~83 usuários ativos, ~950 documentos/mês

---

<a name="problema"></a>
## 2. O Problema Atual

### Situação Real Hoje

**Cenário 1 - PROGEP (Férias):**
Um servidor solicita férias preenchendo um formulário impresso. O documento passa por 5 pessoas diferentes, pode levar 3 semanas para ser aprovado, e muitas vezes o papel some no meio do caminho. Quando o servidor vai perguntar sobre o status, ninguém sabe dizer onde o processo está.

**Cenário 2 - PROTOCOLO (Ofícios):**
Chega um ofício importante do MEC que precisa de resposta urgente. O documento físico é entregue ao setor responsável, mas não há controle de prazo. Quando o prazo vence, o documento ainda está na mesa de alguém que estava de férias.

**Cenário 3 - PROPLAD (Licitações):**
Para fazer uma licitação, é preciso juntar documentos de 4 setores diferentes. Cada setor tem seus arquivos em lugares distintos (alguns em armários, outros em pastas no computador pessoal). Levar meses para reunir tudo.

### Impactos Negativos

- ⏱️ **Perda de tempo**: 2-3 horas/dia por servidor buscando documentos
- 💰 **Custo alto**: ~R$ 50.000/ano só com papel, tinta e impressão
- 😤 **Frustração**: servidores e comunidade reclamam da lentidão
- ⚖️ **Riscos jurídicos**: perda de prazos legais, processos sem rastreabilidade
- 📉 **Má imagem**: UEMA vista como "atrasada" tecnologicamente

---

<a name="solucao"></a>
## 3. A Solução Proposta

### DigitalRepo UEMA: O que é?

Um **sistema web e mobile** que centraliza TODOS os documentos e processos administrativos da UEMA em um único lugar digital, acessível de qualquer dispositivo, com busca inteligente e workflow automatizado.

### O que o sistema faz?

#### 📄 Gestão de Documentos
- Upload de qualquer tipo de arquivo (PDF, Word, imagens, planilhas)
- OCR automático: extrai texto de PDFs escaneados e imagens
- Busca instantânea por conteúdo, tags, setor, categoria
- Controle de versão: mantém histórico de todas as alterações
- Download e visualização online
- Aprovação por workflow (pending → aprovado → publicado)

#### 📋 Gestão de Processos
- Criação de processos com ID único (ex: "2025/001234")
- Atribuição de responsáveis e prazos
- Acompanhamento em tempo real do status
- Notificações automáticas quando algo muda ou atrasa
- Histórico completo: quem fez o quê, quando e por quê
- Anexar documentos ao processo

#### 🤖 Inteligência Artificial
- **Resumo automático**: IA lê documentos longos e cria resumos
- **Tags sugeridas**: IA sugere categorias e tags automaticamente
- **Análise de risco**: IA identifica processos com maior chance de atrasar
- **Busca semântica**: busca por significado, não apenas palavras exatas

#### 🔐 Controle de Acesso
- Cada setor vê apenas seus documentos (por padrão)
- Documentos públicos ficam visíveis para todos
- Admins têm acesso total
- Usuários normais têm acesso ao seu setor
- Viewers só podem consultar, não editar

#### 📊 Relatórios e Dashboards
- Dashboard com indicadores: docs pendentes, processos atrasados, etc
- Gráficos por setor, categoria, período
- Exportação para PDF e Excel
- Estatísticas de uso (usuários mais ativos, docs mais baixados)

### Tecnologias Utilizadas

**Backend (servidor):**
- Node.js + Express + TypeScript
- PostgreSQL (banco de dados)
- Sequelize (ORM)
- JWT (autenticação)

**Frontend Web:**
- React 18 + TypeScript
- Vite (build ultra-rápido)
- Tailwind CSS (design moderno)

**Frontend Mobile:**
- React Native + Expo
- Funciona em Android e iOS

**Inteligência Artificial:**
- Cohere API (OCR, resumos, tags)

---

<a name="viabilidade"></a>
## 4. Análise de Viabilidade

### ✅ Viabilidade Técnica: APROVADO

**Infraestrutura Existente:**
- ✅ UEMA já tem servidores próprios (não precisa comprar)
- ✅ Conexão de internet estável em todos os campi
- ✅ Equipamentos (computadores) já disponíveis
- ✅ Equipe de TI com conhecimento em Linux e PostgreSQL

**Stack Tecnológica:**
- ✅ Node.js: linguagem madura, muita documentação
- ✅ React: framework mais usado do mundo
- ✅ PostgreSQL: banco robusto, usado por grandes empresas
- ✅ Todas as tecnologias são open-source (sem custos de licença)

**Riscos Técnicos:**
- ⚠️ Integração com sistemas legados (SINGU): mitigado com APIs
- ⚠️ Volume de armazenamento: mitigado com S3 (storage barato)

### ✅ Viabilidade Econômica: APROVADO

**Investimento Total:** R$ 369.000,00

**Detalhamento:**
- Desenvolvimento: R$ 180.000 (2 devs x 6 meses)
- Design e UX: R$ 36.000
- Testes e QA: R$ 18.000
- Infraestrutura: R$ 60.000 (servidores, storage, backup)
- Licenças e APIs: R$ 15.000 (Cohere AI)
- Treinamento: R$ 30.000 (capacitação de 83 usuários)
- Contingência (15%): R$ 30.000

**Retorno sobre Investimento (ROI):**

Economias anuais estimadas:
- Papel, tinta, impressão: R$ 50.000/ano
- Horas de trabalho economizadas: R$ 180.000/ano (2h/dia x 83 usuários)
- Redução de multas por prazos perdidos: R$ 20.000/ano
- **Total economizado/ano:** R$ 250.000

**Payback:** 1,7 anos (investimento se paga em menos de 2 anos)  
**ROI em 5 anos:** +244,6% (para cada R$ 1 investido, retornam R$ 3,44)

### ⚠️ Viabilidade Organizacional: APROVADO COM RESSALVAS

**Pontos Positivos:**
- ✅ Apoio da Reitoria (patrocínio executivo)
- ✅ Setores reconhecem o problema e querem solução
- ✅ Equipe de TI engajada e capacitada

**Desafios:**
- ⚠️ Resistência à mudança (funcionários acostumados com papel)
- ⚠️ Cultura organizacional: setor público costuma ser mais lento para adotar novas tecnologias
- ⚠️ Treinamento necessário (83 usuários precisam aprender o sistema)

**Mitigação:**
- Treinamento presencial e online
- Suporte técnico dedicado nos primeiros 3 meses
- Implantação gradual (um setor por vez)
- Comunicação clara dos benefícios

---

<a name="requisitos"></a>
## 5. Requisitos do Sistema

### Requisitos Funcionais (O que o sistema deve fazer)

#### RF-01: Autenticação e Autorização
- Login com email e senha
- Recuperação de senha por email
- Três níveis de acesso: admin, user, viewer
- Sessões seguras com JWT

#### RF-02: Gestão de Usuários (Admin)
- Cadastrar novos usuários
- Editar perfil (nome, email, setor, cargo)
- Desativar usuários (não deletar, manter histórico)
- Visualizar logs de atividade

#### RF-03: Upload de Documentos
- Upload de qualquer formato (PDF, DOC, XLS, imagens, etc)
- Limite de 50MB por arquivo
- Preencher metadados: título, descrição, categoria, setor
- Tags manuais ou sugeridas por IA
- Preview antes de publicar

#### RF-04: Busca de Documentos
- Busca por título, descrição, conteúdo (full-text)
- Filtros: setor, categoria, data, status, uploader
- Busca semântica com IA (entende sinônimos)
- Resultados ordenados por relevância
- Exportar resultados para Excel

#### RF-05: Visualização e Download
- Visualizar PDFs no navegador
- Download do arquivo original
- Contador de visualizações e downloads
- Histórico de versões

#### RF-06: Aprovação de Documentos
- Workflow: pending → revisar → aprovar/rejeitar
- Notificação para aprovadores
- Comentários e feedback
- Documentos aprovados viram públicos (opcional)

#### RF-07: Gestão de Processos
- Criar processo com ID único (auto-incremento)
- Atribuir responsáveis e prazos
- Definir prioridade (baixa, média, alta, urgente)
- Status: pendente → em andamento → concluído/cancelado
- Anexar documentos ao processo

#### RF-08: Acompanhamento de Processos
- Dashboard com processos do usuário
- Filtros: setor, status, prioridade, responsável
- Notificações de mudanças de status
- Alertas de prazos próximos (3 dias antes)
- Relatório de processos atrasados

#### RF-09: Controle de Acesso por Setor
- Usuário vê apenas documentos do seu setor (por padrão)
- Documentos marcados como "públicos" são visíveis para todos
- Admins veem tudo
- Compartilhamento manual entre setores

#### RF-10: Histórico e Auditoria
- Log de todas as ações: quem, quando, o quê
- Histórico de alterações em documentos
- Histórico de tramitação de processos
- Exportar logs para análise

#### RF-11: Relatórios e Estatísticas
- Dashboard com indicadores (docs pendentes, processos atrasados)
- Gráficos por setor, categoria, período
- Ranking de usuários mais ativos
- Documentos mais baixados
- Exportar para PDF/Excel

#### RF-12: Notificações
- Email quando processo atribuído ao usuário
- Email 3 dias antes do prazo vencer
- Email quando processo aprovado/rejeitado
- Notificações in-app (sino no canto)
- Preferências de notificação (usuário pode desativar)

#### RF-13: Versionamento de Documentos
- Upload de nova versão mantém histórico
- Comparar versões (diff visual)
- Restaurar versão anterior
- Notas de versão (changelog)

#### RF-14: OCR e IA
- Extrair texto de PDFs escaneados e imagens
- Buscar dentro do texto extraído
- Resumo automático de documentos longos
- Tags sugeridas por IA
- Análise de sentimento (identifica urgência)

#### RF-15: Mobile App
- Todas as funcionalidades principais
- Upload de fotos (câmera)
- Notificações push
- Offline mode (salva ações e sincroniza depois)

#### RF-16: Exportação e Backup
- Exportar documentos em massa (ZIP)
- Backup automático diário
- Exportar metadados para CSV
- Importação em massa (migração)

#### RF-17: Configurações do Sistema (Admin)
- Gerenciar categorias e tags
- Configurar workflow de aprovação
- Definir regras de notificação
- Personalizar logo e cores (branding)

### Requisitos Não-Funcionais (Como o sistema deve ser)

#### RNF-01: Performance
- Busca deve retornar resultados em < 1 segundo
- Upload de 10MB deve levar < 30 segundos
- Dashboard deve carregar em < 2 segundos
- Suportar 100 usuários simultâneos sem degradação

#### RNF-02: Segurança
- Senhas criptografadas com bcrypt (salt 10)
- HTTPS obrigatório (SSL/TLS)
- Proteção contra SQL Injection, XSS, CSRF
- Backup criptografado
- Logs de acesso com IP e timestamp

#### RNF-03: Disponibilidade
- Sistema disponível 99,5% do tempo (uptime)
- Janela de manutenção: domingos 2h-6h da manhã
- Backup em servidor secundário

#### RNF-04: Usabilidade
- Interface intuitiva (usuário consegue usar sem manual)
- Responsivo (funciona em desktop, tablet, celular)
- Acessível (WCAG 2.1 nível AA)
- Mensagens de erro claras em português

#### RNF-05: Escalabilidade
- Arquitetura preparada para 500 usuários futuros
- Storage ilimitado (S3/MinIO)
- Cache de queries frequentes (Redis)

#### RNF-06: Manutenibilidade
- Código limpo e documentado
- Testes automatizados (cobertura > 70%)
- Logs estruturados (ELK stack)
- Monitoramento com alertas (Prometheus/Grafana)

---

<a name="planejamento"></a>
## 6. Planejamento e Cronograma

### Fases do Projeto

#### Fase 1: Planejamento (2 semanas) - ✅ COMPLETO
- Levantamento de requisitos
- Análise de viabilidade
- Definição de escopo
- Aprovação da diretoria
- **Entrega:** Este documento

#### Fase 2: Design e Prototipação (4 semanas)
- Design de interfaces (wireframes e mockups)
- Arquitetura do sistema
- Modelagem do banco de dados
- Protótipo navegável (Figma)
- **Entrega:** Protótipo aprovado pelos usuários

#### Fase 3: Desenvolvimento Backend (8 semanas)
- Configuração do ambiente
- APIs de autenticação
- APIs de documentos
- APIs de processos
- Integração com IA (Cohere)
- Testes unitários
- **Entrega:** Backend funcional

#### Fase 4: Desenvolvimento Frontend Web (6 semanas)
- Telas de login e usuários
- Telas de documentos
- Telas de processos
- Dashboard e relatórios
- Integração com backend
- **Entrega:** Web app funcional

#### Fase 5: Desenvolvimento Mobile (4 semanas)
- Telas principais em React Native
- Integração com backend
- Notificações push
- Testes em Android/iOS
- **Entrega:** App mobile funcional

#### Fase 6: Testes e Homologação (3 semanas)
- Testes de integração
- Testes de carga
- Testes de segurança
- Homologação com usuários-chave
- Correção de bugs
- **Entrega:** Sistema homologado

#### Fase 7: Implantação e Treinamento (3 semanas)
- Deploy em produção
- Migração de dados existentes
- Treinamento presencial (6 turmas)
- Manuais e vídeos tutoriais
- Suporte intensivo
- **Entrega:** Sistema em produção

#### Fase 8: Acompanhamento (4 semanas)
- Suporte dedicado
- Coleta de feedback
- Ajustes finos
- Relatório de lições aprendidas
- **Entrega:** Projeto encerrado

**Duração Total:** 34 semanas (~8 meses incluindo contingência)

### Cronograma Visual (Gantt)

```
Mês 1   |████████| Planejamento + Design
Mês 2   |████████| Design + Backend (início)
Mês 3   |████████| Backend
Mês 4   |████████| Backend + Frontend (início)
Mês 5   |████████| Frontend Web
Mês 6   |████████| Mobile + Testes
Mês 7   |████████| Testes + Implantação
Mês 8   |████████| Implantação + Acompanhamento
```

### Marcos (Milestones)

| Marco | Data Prevista | Critério de Sucesso |
|-------|---------------|---------------------|
| M1: Planejamento aprovado | Semana 2 | Documento aprovado pela Reitoria |
| M2: Protótipo validado | Semana 6 | 80% dos usuários aprovam design |
| M3: Backend completo | Semana 14 | Todas as APIs funcionando + testes passando |
| M4: Web app completo | Semana 20 | App funcionando em staging |
| M5: Mobile app completo | Semana 24 | App rodando em Android/iOS |
| M6: Sistema homologado | Semana 27 | Usuários-chave aprovam sistema |
| M7: Go-live | Semana 30 | Sistema em produção com 1º setor |
| M8: Rollout completo | Semana 34 | Todos os 6 setores usando |

### Equipe do Projeto

| Papel | Nome | Dedicação | Custo/mês |
|-------|------|-----------|-----------|
| **Gerente de Projeto** | A definir | 50% | R$ 8.000 |
| **Desenvolvedor Backend** | A definir | 100% | R$ 12.000 |
| **Desenvolvedor Frontend** | A definir | 100% | R$ 12.000 |
| **Designer UX/UI** | A definir | 50% | R$ 6.000 |
| **QA/Tester** | A definir | 50% | R$ 5.000 |
| **DBA** | A definir | 25% | R$ 3.000 |

**Total equipe:** R$ 46.000/mês x 6 meses = R$ 276.000

### Riscos Identificados

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| Atraso no desenvolvimento | Média | Alto | Buffer de 2 semanas no cronograma |
| Resistência dos usuários | Alta | Médio | Treinamento intensivo + suporte |
| Bugs em produção | Média | Alto | Testes rigorosos + rollout gradual |
| Falta de recursos (equipe) | Baixa | Alto | Contratos já negociados |
| Problemas de infraestrutura | Baixa | Médio | Servidores redundantes |
| Estouro de orçamento | Média | Médio | Reserva de contingência 15% |
| Mudança de escopo | Alta | Alto | Controle rígido de mudanças + comitê |
| Dados perdidos na migração | Baixa | Alto | Backup triplo + testes de migração |

---

<a name="modelagem"></a>
## 7. Modelagem do Sistema

### 7.1 Modelo Entidade-Relacionamento (ER)

```mermaid
erDiagram
    USER ||--o{ DOCUMENT : uploads
    USER ||--o{ PROCESS : creates
    USER ||--o{ PROCESS : "assigned_to"
    PROCESS ||--o{ DOCUMENT : "has_attachments"
    
    USER {
        int id PK
        string name
        string email UK
        string password
        string cpf UK
        enum role
        enum sector
        string department
        string position
        boolean is_active
        timestamp created_at
    }
    
    DOCUMENT {
        int id PK
        string title
        text description
        int uploaded_by_id FK
        string file_url
        string file_name
        bigint file_size
        string mime_type
        enum sector
        string category
        array tags
        int version
        enum status
        text ocr_text
        text ai_summary
        array ai_tags
        int download_count
        int view_count
        timestamp created_at
    }
    
    PROCESS {
        int id PK
        string process_id UK
        string title
        text description
        int created_by_id FK
        enum sector
        string category
        enum status
        enum priority
        array assigned_to
        array approvers
        array attachments
        int progress
        date due_date
        timestamp started_at
        timestamp completed_at
        jsonb history
        jsonb custom_fields
        timestamp created_at
    }
```

### 7.2 Diagrama de Classes

```mermaid
classDiagram
    class User {
        +int id
        +string name
        +string email
        +string passwordHash
        +Role role
        +Sector sector
        +boolean isActive
        +login()
        +logout()
        +resetPassword()
        +updateProfile()
    }
    
    class Document {
        +int id
        +string title
        +string fileUrl
        +Sector sector
        +Status status
        +int version
        +User uploadedBy
        +upload()
        +download()
        +approve()
        +reject()
        +addVersion()
        +extractOCR()
        +generateSummary()
    }
    
    class Process {
        +string processId
        +string title
        +Sector sector
        +Status status
        +Priority priority
        +Date dueDate
        +int progress
        +User creator
        +User[] assignedTo
        +Document[] attachments
        +create()
        +assign()
        +updateStatus()
        +addComment()
        +attach()
        +complete()
        +cancel()
    }
    
    class AuthService {
        +register()
        +login()
        +logout()
        +generateToken()
        +verifyToken()
    }
    
    class DocumentService {
        +upload()
        +search()
        +approve()
        +download()
        +extractOCR()
    }
    
    class ProcessService {
        +create()
        +assign()
        +updateStatus()
        +getOverdue()
    }
    
    class AIService {
        +extractText()
        +summarize()
        +suggestTags()
        +analyzeRisk()
    }
    
    User "1" --> "*" Document : uploads
    User "1" --> "*" Process : creates
    Process "*" --> "*" Document : attachments
    Process "*" --> "*" User : assignedTo
    
    AuthService ..> User
    DocumentService ..> Document
    ProcessService ..> Process
    AIService ..> Document
```

### 7.3 Casos de Uso Principais

```mermaid
graph TD
    A[Usuário] --> B[Login]
    A --> C[Upload de Documento]
    A --> D[Buscar Documento]
    A --> E[Criar Processo]
    A --> F[Acompanhar Processo]
    
    G[Admin] --> H[Gerenciar Usuários]
    G --> I[Aprovar Documentos]
    G --> J[Ver Relatórios]
    
    C --> K[OCR Automático]
    C --> L[IA Sugere Tags]
    D --> M[Busca Semântica]
    F --> N[Notificações]
```

**Descrição dos casos de uso:**

**UC-01: Login**
- Ator: Qualquer usuário
- Fluxo: Usuário entra com email/senha → Sistema valida → Gera token JWT → Redireciona para dashboard

**UC-02: Upload de Documento**
- Ator: User, Admin
- Fluxo: Usuário escolhe arquivo → Preenche metadados → Sistema faz upload → OCR extrai texto → IA sugere tags → Documento salvo como "pending"

**UC-03: Buscar Documento**
- Ator: Qualquer usuário
- Fluxo: Usuário digita termo de busca → Sistema busca em título, descrição, OCR text → Aplica filtros → Retorna resultados ordenados por relevância

**UC-04: Criar Processo**
- Ator: User, Admin
- Fluxo: Usuário preenche formulário → Atribui responsáveis → Define prazo → Sistema cria processo com ID único → Notifica responsáveis

**UC-05: Aprovar Documento**
- Ator: Admin
- Fluxo: Admin vê lista de pendentes → Revisa documento → Aprova ou rejeita → Sistema muda status → Notifica uploader

### 7.4 Diagrama de Atividades (Workflow de Processo)

```mermaid
stateDiagram-v2
    [*] --> Criado
    Criado --> Pendente: Preencher dados
    Pendente --> EmAndamento: Atribuir responsável
    EmAndamento --> Aguardando: Precisa informação
    Aguardando --> EmAndamento: Informação recebida
    EmAndamento --> Concluído: Finalizar
    EmAndamento --> Cancelado: Cancelar
    Pendente --> Cancelado: Cancelar
    Concluído --> [*]
    Cancelado --> [*]
```

### 7.5 Diagrama de Sequência (Upload de Documento)

```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Frontend
    participant B as Backend
    participant S as Storage (S3)
    participant AI as Cohere AI
    participant DB as PostgreSQL
    
    U->>F: Seleciona arquivo e preenche form
    F->>B: POST /api/documents/upload
    B->>S: Upload de arquivo
    S-->>B: URL do arquivo
    B->>AI: Extrai texto (OCR)
    AI-->>B: Texto extraído
    B->>AI: Gera resumo
    AI-->>B: Resumo
    B->>AI: Sugere tags
    AI-->>B: Tags sugeridas
    B->>DB: Salva documento com metadados
    DB-->>B: Documento salvo (ID)
    B-->>F: Response 201 Created
    F-->>U: Documento enviado com sucesso!
```

### 7.6 Arquitetura do Sistema

```mermaid
graph TB
    subgraph "Frontend"
        A[Web App React]
        B[Mobile App React Native]
    end
    
    subgraph "Backend"
        C[API Gateway Express]
        D[Auth Controller]
        E[Document Controller]
        F[Process Controller]
        G[AI Controller]
    end
    
    subgraph "Serviços"
        H[Cohere AI API]
        I[Email Service]
        J[Storage S3/MinIO]
    end
    
    subgraph "Dados"
        K[(PostgreSQL)]
        L[(Redis Cache)]
    end
    
    A --> C
    B --> C
    C --> D
    C --> E
    C --> F
    C --> G
    
    E --> H
    G --> H
    D --> I
    F --> I
    E --> J
    
    D --> K
    E --> K
    F --> K
    D --> L
```

**Camadas:**
- **Frontend:** React web + React Native mobile
- **API Gateway:** Express.js com rotas RESTful
- **Controllers:** Lógica de negócio
- **Services:** Integrações externas (AI, email, storage)
- **Data:** PostgreSQL (dados) + Redis (cache)

---

## 📊 Resumo Executivo

| Aspecto | Resumo |
|---------|--------|
| **Problema** | Documentos e processos desorganizados, perda de tempo e dinheiro |
| **Solução** | Sistema web/mobile centralizado com busca inteligente e workflow |
| **Benefícios** | Economizar R$ 250k/ano, ganhar 2h/dia por servidor, zero papéis perdidos |
| **Investimento** | R$ 369.000 (ROI de 244% em 5 anos, payback 1,7 anos) |
| **Prazo** | 8 meses (com contingência) |
| **Riscos** | Resistência à mudança (mitigado com treinamento) |
| **Decisão** | ✅ Projeto VIÁVEL e RECOMENDADO |

---

## ✅ Próximos Passos

1. **Aprovação da Reitoria** (1 semana)
2. **Contratação da equipe** (2 semanas)
3. **Início do desenvolvimento** (Fase 2: Design)
4. **Acompanhamento quinzenal** com comitê gestor

---

**Aprovadores:**

- [ ] Reitor(a) - Patrocinador Executivo
- [ ] Diretor(a) de TI - Responsável Técnico
- [ ] Pró-Reitores dos 6 setores - Stakeholders

**Data de Aprovação:** ___/___/2025

---

*Documento gerado em 05/10/2025 pela Equipe de Desenvolvimento UEMA*

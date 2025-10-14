# 🗄️ Database Scripts - DigitalRepo UEMA

Scripts SQL para criação e gerenciamento do banco de dados PostgreSQL do sistema DigitalRepo UEMA.

---

## 📋 Ordem de Execução

Execute os scripts na ordem numérica:

```bash
psql -U postgres < 00_create_database.sql
psql -U postgres -d digitalrepo_uema < 01_create_users_table.sql
psql -U postgres -d digitalrepo_uema < 02_create_documents_table.sql
psql -U postgres -d digitalrepo_uema < 03_create_processes_table.sql
psql -U postgres -d digitalrepo_uema < 04_create_indexes_and_views.sql
psql -U postgres -d digitalrepo_uema < 05_seed_data.sql  # Apenas em DEV/TEST!
```

Ou executar tudo de uma vez:

```bash
cat *.sql | psql -U postgres
```

---

## 📁 Arquivos

### `00_create_database.sql`
- Cria o banco de dados `digitalrepo_uema`
- Habilita extensões (UUID, pg_trgm, unaccent)
- Define tipos ENUM (roles, status, etc)
- Define setores da UEMA

### `01_create_users_table.sql`
- Tabela `users` com autenticação e perfil
- Campos: nome, email, senha (bcrypt), CPF, setor, cargo
- Controle de acesso: admin, user, viewer
- Índices para performance
- Trigger para atualizar `updated_at`

### `02_create_documents_table.sql`
- Tabela `documents` para armazenamento de arquivos
- Metadados: título, descrição, categoria, tags
- Controle de versão
- Workflow de aprovação (pending, approved, rejected)
- Features de IA: OCR, resumo automático, tags sugeridas
- Estatísticas: downloads, visualizações
- Índices full-text para busca

### `03_create_processes_table.sql`
- Tabela `processes` para processos administrativos
- ID único legível (ex: "2025/001234")
- Status workflow: pending → in_progress → completed
- Prioridades: low, medium, high, urgent
- Atribuição múltipla (assigned_to, approvers, reviewers)
- Histórico completo de ações (audit trail)
- Anexos e processos vinculados
- Features de IA: recomendações, análise de risco
- View para processos atrasados

### `04_create_indexes_and_views.sql`
- Índices compostos para queries comuns
- Materialized views para analytics:
  - Estatísticas por setor (documentos e processos)
  - Atividade de usuários
- Views úteis:
  - Documentos recentes (últimos 30 dias)
  - Aprovações pendentes
  - Processos ativos
  - Processos atrasados
- Função para refresh automático

### `05_seed_data.sql`
- **⚠️ APENAS PARA DEV/TEST!**
- Usuários iniciais:
  - `admin@uema.br` / `admin123` (admin)
  - `maria.silva@uema.br` / `user123` (PROGEP)
  - `joao.santos@uema.br` / `user123` (PROPLAD)
- 5 documentos de exemplo
- 5 processos de exemplo
- Refresh das materialized views

---

## 🔐 Credenciais Padrão (DEV)

**Admin:**
- Email: `admin@uema.br`
- Senha: `admin123`
- Papel: Administrador (acesso total)

**Usuários de Teste:**
- `maria.silva@uema.br` (PROGEP)
- `joao.santos@uema.br` (PROPLAD)
- `ana.costa@uema.br` (PROTOCOLO)
- `carlos.oliveira@uema.br` (PROEXAE)
- `beatriz.lima@uema.br` (PPG)
- `ricardo.souza@uema.br` (PROG)
- Senha: `user123` (todos)

**⚠️ IMPORTANTE:** Altere estas senhas em produção!

---

## 🏗️ Estrutura do Banco

### Tabelas Principais

```
users              (Usuários do sistema)
├── id (PK)
├── email (UNIQUE)
├── role (admin/user/viewer)
└── sector (PROGEP, PROPLAD, etc)

documents          (Documentos e arquivos)
├── id (PK)
├── uploaded_by_id (FK → users.id)
├── file_url
├── status (pending/approved/rejected)
└── sector

processes          (Processos administrativos)
├── id (PK)
├── process_id (UNIQUE, ex: "2025/001234")
├── created_by_id (FK → users.id)
├── status (pending/in_progress/completed)
├── assigned_to (ARRAY de user IDs)
└── history (JSONB audit trail)
```

### Relacionamentos

```
users (1) ─────< (N) documents   (Um usuário pode fazer upload de vários documentos)
users (1) ─────< (N) processes   (Um usuário pode criar vários processos)
processes (N) ─< (M) documents   (Processos podem ter múltiplos documentos anexados)
processes (N) ─< (M) users       (Processos podem ter múltiplos responsáveis)
```

---

## 🔍 Queries Úteis

### Ver estatísticas gerais
```sql
SELECT * FROM get_system_statistics();
```

### Documentos pendentes de aprovação
```sql
SELECT * FROM pending_approvals;
```

### Processos atrasados
```sql
SELECT * FROM overdue_processes;
```

### Documentos por setor
```sql
SELECT * FROM mv_documents_by_sector;
```

### Processos por setor
```sql
SELECT * FROM mv_processes_by_sector;
```

### Atividade dos usuários
```sql
SELECT * FROM mv_user_activity ORDER BY documents_uploaded DESC LIMIT 10;
```

### Busca full-text em documentos
```sql
SELECT title, sector, category 
FROM documents 
WHERE to_tsvector('portuguese', ocr_text) @@ to_tsquery('portuguese', 'universidade & educação');
```

---

## 🔄 Manutenção

### Refresh de Materialized Views
```sql
-- Manual
SELECT refresh_all_materialized_views();

-- Ou individual
REFRESH MATERIALIZED VIEW CONCURRENTLY mv_documents_by_sector;
```

### Reindex (se performance degradar)
```sql
REINDEX DATABASE digitalrepo_uema;
```

### Vacuum (limpeza periódica)
```sql
VACUUM ANALYZE users;
VACUUM ANALYZE documents;
VACUUM ANALYZE processes;
```

---

## 📊 Extensões Usadas

- **uuid-ossp**: Geração de UUIDs (não usado atualmente, mas preparado para uso futuro)
- **pg_trgm**: Busca por similaridade e índices trigram para busca fuzzy
- **unaccent**: Buscas insensíveis a acentuação

---

## 🚀 Performance

### Índices Criados

**Users:** 6 índices (email, CPF, setor, role, active, name)  
**Documents:** 14 índices (setor, status, tags, full-text, etc)  
**Processes:** 12 índices (process_id, setor, status, datas, assigned_to, etc)  
**Total:** ~32 índices para otimização de queries

### Materialized Views

Atualizadas diariamente (ou sob demanda) para analytics:
- `mv_documents_by_sector`
- `mv_processes_by_sector`
- `mv_user_activity`

---

## ⚠️ Avisos de Produção

1. **Altere as senhas padrão** antes de ir para produção
2. **Não execute `05_seed_data.sql`** em produção
3. **Configure backups automáticos** (pg_dump diário)
4. **Configure SSL/TLS** para conexões
5. **Limite conexões por IP** no `pg_hba.conf`
6. **Monitore performance** com `pg_stat_statements`
7. **Configure autovacuum** adequadamente

---

## 📝 Versioning

**Versão Atual:** 1.0  
**Data:** 05/10/2025  
**Compatibilidade:** PostgreSQL 12+  
**Charset:** UTF-8  
**Locale:** pt_BR.UTF-8

---

## 🆘 Troubleshooting

### Erro: "database already exists"
```sql
DROP DATABASE IF EXISTS digitalrepo_uema; -- CUIDADO!
```

### Erro: "extension does not exist"
```sql
-- Instale extensões como superuser
sudo apt-get install postgresql-contrib
```

### Erro de permissões
```sql
GRANT ALL PRIVILEGES ON DATABASE digitalrepo_uema TO seu_usuario;
```

---

**Elaborado por:** Equipe de Desenvolvimento UEMA  
**Última atualização:** 05/10/2025

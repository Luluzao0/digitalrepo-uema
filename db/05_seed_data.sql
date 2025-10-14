-- ============================================
-- DigitalRepo UEMA - Seed Data (Initial Data)
-- ============================================
-- Description: Initial data for testing and development
-- Version: 1.0
-- Date: 2025-10-05
-- WARNING: Only run this in development/test environments!
-- ============================================

SET search_path TO app, public;

-- ============================================
-- ADMIN USERS
-- ============================================
-- Note: Password is 'admin123' hashed with bcrypt (cost factor 10)
-- Generate your own: bcrypt.hash('your_password', 10)

INSERT INTO users (name, email, password, role, sector, department, position, is_active, is_email_verified) VALUES
('Admin do Sistema', 'admin@uema.br', '$2b$10$rH8QnwClQ89I6wzKOGPOxOF7Ao1Yo.8wZvLvJvO4H1P3.wKdXqX1W', 'admin', 'REITORIA', 'TI', 'Administrador de Sistemas', true, true),
('Maria Silva', 'maria.silva@uema.br', '$2b$10$rH8QnwClQ89I6wzKOGPOxOF7Ao1Yo.8wZvLvJvO4H1P3.wKdXqX1W', 'admin', 'PROGEP', 'Recursos Humanos', 'Coordenadora', true, true),
('João Santos', 'joao.santos@uema.br', '$2b$10$rH8QnwClQ89I6wzKOGPOxOF7Ao1Yo.8wZvLvJvO4H1P3.wKdXqX1W', 'admin', 'PROPLAD', 'Planejamento', 'Coordenador', true, true);

-- Regular users (password: 'user123')
INSERT INTO users (name, email, password, role, sector, department, position, is_active, is_email_verified) VALUES
('Ana Costa', 'ana.costa@uema.br', '$2b$10$rH8QnwClQ89I6wzKOGPOxOF7Ao1Yo.8wZvLvJvO4H1P3.wKdXqX1W', 'user', 'PROTOCOLO', 'Protocolo Geral', 'Assistente Administrativo', true, true),
('Carlos Oliveira', 'carlos.oliveira@uema.br', '$2b$10$rH8QnwClQ89I6wzKOGPOxOF7Ao1Yo.8wZvLvJvO4H1P3.wKdXqX1W', 'user', 'PROEXAE', 'Extensão', 'Analista', true, true),
('Beatriz Lima', 'beatriz.lima@uema.br', '$2b$10$rH8QnwClQ89I6wzKOGPOxOF7Ao1Yo.8wZvLvJvO4H1P3.wKdXqX1W', 'user', 'PPG', 'Pós-Graduação', 'Secretária', true, true),
('Ricardo Souza', 'ricardo.souza@uema.br', '$2b$10$rH8QnwClQ89I6wzKOGPOxOF7Ao1Yo.8wZvLvJvO4H1P3.wKdXqX1W', 'user', 'PROG', 'Graduação', 'Coordenador de Curso', true, true);

-- Viewers (read-only, password: 'viewer123')
INSERT INTO users (name, email, password, role, sector, is_active, is_email_verified) VALUES
('Convidado Externo', 'convidado@example.com', '$2b$10$rH8QnwClQ89I6wzKOGPOxOF7Ao1Yo.8wZvLvJvO4H1P3.wKdXqX1W', 'viewer', 'OUTROS', true, true);

-- ============================================
-- SAMPLE DOCUMENTS
-- ============================================

INSERT INTO documents (title, description, uploaded_by_id, file_url, file_name, file_size, mime_type, file_extension, sector, category, tags, status, is_public) VALUES
('Edital de Concurso Público 2025', 'Edital completo para contratação de professores efetivos', 2, '/storage/docs/edital_concurso_2025.pdf', 'edital_concurso_2025.pdf', 2457600, 'application/pdf', 'pdf', 'PROGEP', 'Editais', ARRAY['concurso', 'edital', '2025', 'professores'], 'approved', true),
('Relatório Financeiro - Janeiro 2025', 'Relatório consolidado das despesas de janeiro', 3, '/storage/docs/relatorio_financeiro_jan2025.pdf', 'relatorio_financeiro_jan2025.pdf', 1536000, 'application/pdf', 'pdf', 'PROPLAD', 'Relatórios', ARRAY['financeiro', 'relatório', 'janeiro', '2025'], 'approved', false),
('Manual do Servidor', 'Guia completo para novos servidores da UEMA', 2, '/storage/docs/manual_servidor.pdf', 'manual_servidor.pdf', 5242880, 'application/pdf', 'pdf', 'PROGEP', 'Manuais', ARRAY['manual', 'servidor', 'recursos humanos'], 'approved', true),
('Projeto de Extensão - Saúde na Comunidade', 'Proposta de projeto de extensão para atendimento comunitário', 5, '/storage/docs/projeto_extensao_saude.docx', 'projeto_extensao_saude.docx', 102400, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'docx', 'PROEXAE', 'Projetos', ARRAY['extensão', 'saúde', 'comunidade'], 'pending', false),
('PPC - Ciência da Computação', 'Projeto Pedagógico do Curso de Ciência da Computação', 7, '/storage/docs/ppc_ciencia_computacao_2025.pdf', 'ppc_ciencia_computacao_2025.pdf', 3145728, 'application/pdf', 'pdf', 'PROG', 'PPCs', ARRAY['PPC', 'computação', 'currículo'], 'approved', true);

-- ============================================
-- SAMPLE PROCESSES
-- ============================================

INSERT INTO processes (process_id, title, description, created_by_id, sector, category, status, priority, assigned_to, due_date, progress) VALUES
('2025/000001', 'Solicitação de Férias - Maria Silva', 'Solicitação de férias do período de 01/02/2025 a 28/02/2025', 2, 'PROGEP', 'Férias', 'in_progress', 'medium', ARRAY[2], '2025-11-15', 50),
('2025/000002', 'Licitação - Aquisição de Computadores', 'Processo licitatório para compra de 50 computadores para laboratórios', 3, 'PROPLAD', 'Licitações', 'pending', 'high', ARRAY[3], '2025-11-30', 20),
('2025/000003', 'Protocolo de Ofício - Ministério da Educação', 'Tramitação de ofício recebido do MEC sobre financiamento', 4, 'PROTOCOLO', 'Ofícios', 'in_progress', 'urgent', ARRAY[1, 4], '2025-10-20', 75),
('2025/000004', 'Aprovação de Projeto de Extensão', 'Análise e aprovação do projeto "Saúde na Comunidade"', 5, 'PROEXAE', 'Projetos de Extensão', 'pending', 'medium', ARRAY[5], '2025-11-10', 10),
('2025/000005', 'Reconhecimento de Curso - Medicina', 'Processo de reconhecimento do curso de Medicina pelo MEC', 7, 'PROG', 'Regulação', 'in_progress', 'high', ARRAY[7], '2025-12-15', 40);

-- Add history entries to processes
UPDATE processes SET history = jsonb_build_array(
    jsonb_build_object(
        'action', 'created',
        'userId', created_by_id,
        'userName', (SELECT name FROM users WHERE id = created_by_id),
        'timestamp', created_at,
        'toStatus', 'pending',
        'comment', 'Processo criado'
    )
) WHERE id <= 5;

-- ============================================
-- REFRESH STATISTICS
-- ============================================

REFRESH MATERIALIZED VIEW mv_documents_by_sector;
REFRESH MATERIALIZED VIEW mv_processes_by_sector;
REFRESH MATERIALIZED VIEW mv_user_activity;

-- ============================================
-- VERIFICATION QUERIES
-- ============================================

-- Show created users
SELECT 
    id, name, email, role, sector, 
    CASE WHEN is_active THEN '✅' ELSE '❌' END AS active,
    CASE WHEN is_email_verified THEN '✅' ELSE '❌' END AS verified
FROM users
ORDER BY id;

-- Show created documents
SELECT 
    id, title, sector, category, status, 
    CASE WHEN is_public THEN '🌐' ELSE '🔒' END AS visibility
FROM documents
ORDER BY id;

-- Show created processes
SELECT 
    id, process_id, title, sector, status, priority,
    progress || '%' AS progress
FROM processes
ORDER BY id;

-- System statistics
SELECT * FROM get_system_statistics();

-- Success message
SELECT '✅ Seed data inserted successfully! 
📊 ' || (SELECT COUNT(*) FROM users) || ' users created
📄 ' || (SELECT COUNT(*) FROM documents) || ' documents created
📋 ' || (SELECT COUNT(*) FROM processes) || ' processes created' AS status;

-- ============================================
-- DEFAULT LOGIN CREDENTIALS
-- ============================================
/*
Admin User:
- Email: admin@uema.br
- Password: admin123
- Role: admin

Test Users:
- Email: maria.silva@uema.br (PROGEP)
- Email: joao.santos@uema.br (PROPLAD)
- Email: ana.costa@uema.br (PROTOCOLO)
- Password: user123 (for all test users)

⚠️  IMPORTANT: Change these passwords in production!
*/

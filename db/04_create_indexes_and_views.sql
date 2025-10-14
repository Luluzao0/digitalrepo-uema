-- ============================================
-- DigitalRepo UEMA - Additional Indexes and Views
-- ============================================
-- Description: Performance optimization and useful views
-- Version: 1.0
-- Date: 2025-10-05
-- ============================================

SET search_path TO app, public;

-- ============================================
-- COMPOSITE INDEXES (Multiple columns)
-- ============================================

-- Users: frequently used filters combination
CREATE INDEX idx_users_active_sector ON users(is_active, sector) WHERE is_active = true;
CREATE INDEX idx_users_role_sector ON users(role, sector);

-- Documents: frequently used filters
CREATE INDEX idx_documents_sector_status ON documents(sector, status);
CREATE INDEX idx_documents_sector_category ON documents(sector, category);
CREATE INDEX idx_documents_status_created ON documents(status, created_at DESC);

-- Processes: frequently used filters
CREATE INDEX idx_processes_sector_status ON processes(sector, status);
CREATE INDEX idx_processes_status_priority ON processes(status, priority);
CREATE INDEX idx_processes_sector_created ON processes(sector, created_at DESC);

-- ============================================
-- MATERIALIZED VIEWS FOR ANALYTICS
-- ============================================

-- Documents statistics by sector
CREATE MATERIALIZED VIEW IF NOT EXISTS mv_documents_by_sector AS
SELECT 
    sector,
    COUNT(*) AS total_documents,
    COUNT(*) FILTER (WHERE status = 'pending') AS pending_count,
    COUNT(*) FILTER (WHERE status = 'approved') AS approved_count,
    COUNT(*) FILTER (WHERE status = 'rejected') AS rejected_count,
    COUNT(*) FILTER (WHERE is_archived = true) AS archived_count,
    SUM(file_size) AS total_size_bytes,
    SUM(download_count) AS total_downloads,
    SUM(view_count) AS total_views,
    MAX(created_at) AS last_document_date
FROM documents
GROUP BY sector
ORDER BY total_documents DESC;

CREATE UNIQUE INDEX idx_mv_documents_by_sector ON mv_documents_by_sector(sector);

-- Processes statistics by sector
CREATE MATERIALIZED VIEW IF NOT EXISTS mv_processes_by_sector AS
SELECT 
    sector,
    COUNT(*) AS total_processes,
    COUNT(*) FILTER (WHERE status = 'pending') AS pending_count,
    COUNT(*) FILTER (WHERE status = 'in_progress') AS in_progress_count,
    COUNT(*) FILTER (WHERE status = 'completed') AS completed_count,
    COUNT(*) FILTER (WHERE status = 'cancelled') AS cancelled_count,
    COUNT(*) FILTER (WHERE priority = 'urgent') AS urgent_count,
    COUNT(*) FILTER (WHERE due_date IS NOT NULL AND due_date < CURRENT_DATE AND status NOT IN ('completed', 'cancelled')) AS overdue_count,
    AVG(progress) AS avg_progress,
    MAX(created_at) AS last_process_date
FROM processes
GROUP BY sector
ORDER BY total_processes DESC;

CREATE UNIQUE INDEX idx_mv_processes_by_sector ON mv_processes_by_sector(sector);

-- User activity statistics
CREATE MATERIALIZED VIEW IF NOT EXISTS mv_user_activity AS
SELECT 
    u.id,
    u.name,
    u.email,
    u.sector,
    u.role,
    COUNT(DISTINCT d.id) AS documents_uploaded,
    COUNT(DISTINCT p.id) AS processes_created,
    u.last_login,
    u.created_at AS user_since
FROM users u
LEFT JOIN documents d ON d.uploaded_by_id = u.id
LEFT JOIN processes p ON p.created_by_id = u.id
WHERE u.is_active = true
GROUP BY u.id, u.name, u.email, u.sector, u.role, u.last_login, u.created_at
ORDER BY u.last_login DESC NULLS LAST;

CREATE UNIQUE INDEX idx_mv_user_activity ON mv_user_activity(id);

-- ============================================
-- USEFUL VIEWS
-- ============================================

-- Recent documents (last 30 days)
CREATE OR REPLACE VIEW recent_documents AS
SELECT 
    d.*,
    u.name AS uploaded_by_name,
    u.sector AS uploader_sector,
    EXTRACT(DAY FROM CURRENT_TIMESTAMP - d.created_at) AS days_ago
FROM documents d
JOIN users u ON d.uploaded_by_id = u.id
WHERE d.created_at >= CURRENT_DATE - INTERVAL '30 days'
ORDER BY d.created_at DESC;

-- Pending approvals (documents waiting for approval)
CREATE OR REPLACE VIEW pending_approvals AS
SELECT 
    d.id,
    d.title,
    d.sector,
    d.category,
    d.created_at,
    d.uploaded_by_id,
    u.name AS uploaded_by_name,
    EXTRACT(DAY FROM CURRENT_TIMESTAMP - d.created_at) AS days_pending
FROM documents d
JOIN users u ON d.uploaded_by_id = u.id
WHERE d.status = 'pending'
ORDER BY d.created_at ASC;

-- My documents (template for dynamic user_id)
CREATE OR REPLACE VIEW v_my_documents AS
SELECT 
    d.*,
    u.name AS uploaded_by_name
FROM documents d
JOIN users u ON d.uploaded_by_id = u.id
WHERE d.uploaded_by_id = current_setting('app.user_id', true)::INTEGER;

-- Active processes (not completed or cancelled)
CREATE OR REPLACE VIEW active_processes AS
SELECT 
    p.*,
    u.name AS created_by_name,
    CASE 
        WHEN p.due_date IS NOT NULL AND p.due_date < CURRENT_DATE 
        THEN true 
        ELSE false 
    END AS is_overdue,
    CASE 
        WHEN p.due_date IS NOT NULL AND p.due_date < CURRENT_DATE 
        THEN (CURRENT_DATE - p.due_date) 
        ELSE 0 
    END AS days_overdue
FROM processes p
JOIN users u ON p.created_by_id = u.id
WHERE p.status NOT IN ('completed', 'cancelled', 'archived')
ORDER BY 
    CASE WHEN p.priority = 'urgent' THEN 1
         WHEN p.priority = 'high' THEN 2
         WHEN p.priority = 'medium' THEN 3
         ELSE 4
    END,
    p.due_date ASC NULLS LAST;

-- ============================================
-- FUNCTIONS TO REFRESH MATERIALIZED VIEWS
-- ============================================

CREATE OR REPLACE FUNCTION refresh_all_materialized_views()
RETURNS VOID AS $$
BEGIN
    REFRESH MATERIALIZED VIEW CONCURRENTLY mv_documents_by_sector;
    REFRESH MATERIALIZED VIEW CONCURRENTLY mv_processes_by_sector;
    REFRESH MATERIALIZED VIEW CONCURRENTLY mv_user_activity;
    
    RAISE NOTICE 'All materialized views refreshed successfully';
END;
$$ LANGUAGE plpgsql;

-- Schedule automatic refresh (requires pg_cron extension)
-- Uncomment if you have pg_cron installed:
-- SELECT cron.schedule('refresh-stats', '0 2 * * *', 'SELECT refresh_all_materialized_views();');

-- ============================================
-- STATISTICS FUNCTIONS
-- ============================================

-- Get system-wide statistics
CREATE OR REPLACE FUNCTION get_system_statistics()
RETURNS TABLE (
    metric TEXT,
    value BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 'Total Users'::TEXT, COUNT(*)::BIGINT FROM users WHERE is_active = true
    UNION ALL
    SELECT 'Total Documents'::TEXT, COUNT(*)::BIGINT FROM documents
    UNION ALL
    SELECT 'Total Processes'::TEXT, COUNT(*)::BIGINT FROM processes
    UNION ALL
    SELECT 'Pending Documents'::TEXT, COUNT(*)::BIGINT FROM documents WHERE status = 'pending'
    UNION ALL
    SELECT 'Active Processes'::TEXT, COUNT(*)::BIGINT FROM processes WHERE status IN ('pending', 'in_progress', 'waiting')
    UNION ALL
    SELECT 'Overdue Processes'::TEXT, COUNT(*)::BIGINT FROM processes 
        WHERE due_date < CURRENT_DATE AND status NOT IN ('completed', 'cancelled', 'archived')
    UNION ALL
    SELECT 'Total Storage (MB)'::TEXT, (SUM(file_size) / 1024 / 1024)::BIGINT FROM documents
    UNION ALL
    SELECT 'Total Downloads'::TEXT, SUM(download_count)::BIGINT FROM documents;
END;
$$ LANGUAGE plpgsql;

-- Comments
COMMENT ON MATERIALIZED VIEW mv_documents_by_sector IS 'Aggregated statistics of documents per sector (refresh daily)';
COMMENT ON MATERIALIZED VIEW mv_processes_by_sector IS 'Aggregated statistics of processes per sector (refresh daily)';
COMMENT ON MATERIALIZED VIEW mv_user_activity IS 'User activity metrics (refresh daily)';
COMMENT ON VIEW recent_documents IS 'Documents created in the last 30 days';
COMMENT ON VIEW pending_approvals IS 'Documents waiting for approval';
COMMENT ON VIEW active_processes IS 'Processes that are not completed or cancelled';
COMMENT ON VIEW overdue_processes IS 'Processes that have passed their due date';

-- Success message
SELECT 'Indexes and views created successfully!' AS status;

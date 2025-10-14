-- ============================================
-- DigitalRepo UEMA - Processes Table
-- ============================================
-- Description: Stores administrative processes and workflow tracking
-- Version: 1.0
-- Date: 2025-10-05
-- ============================================

SET search_path TO app, public;

-- Create processes table
CREATE TABLE IF NOT EXISTS processes (
    -- Primary Key
    id SERIAL PRIMARY KEY,
    
    -- Unique Process Identifier (e.g., "2025/001234")
    process_id VARCHAR(100) UNIQUE NOT NULL,
    
    -- Basic Information
    title VARCHAR(500) NOT NULL,
    description TEXT,
    created_by_id INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    
    -- Classification
    sector sector_type NOT NULL,
    category VARCHAR(100),
    subcategory VARCHAR(100),
    tags TEXT[] DEFAULT '{}',
    
    -- Status and Priority
    status process_status DEFAULT 'pending',
    priority priority_level DEFAULT 'medium',
    progress INTEGER DEFAULT 0, -- 0 to 100
    
    -- Workflow Assignment
    assigned_to INTEGER[] DEFAULT '{}', -- array of user IDs
    approvers INTEGER[] DEFAULT '{}', -- array of user IDs who can approve
    reviewers INTEGER[] DEFAULT '{}', -- array of user IDs for review
    
    -- Dates and Deadlines
    due_date DATE,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    cancelled_at TIMESTAMP,
    cancellation_reason TEXT,
    reminder_date DATE,
    
    -- Time Tracking
    estimated_hours FLOAT,
    actual_hours FLOAT,
    
    -- Audit Trail (complete history of all actions)
    history JSONB DEFAULT '[]', -- array of {action, userId, userName, timestamp, fromStatus, toStatus, comment}
    last_activity_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Attachments and Relations
    attachments INTEGER[] DEFAULT '{}', -- array of document IDs
    linked_processes TEXT[] DEFAULT '{}', -- array of related process_ids
    
    -- Visibility
    is_public BOOLEAN DEFAULT false,
    is_archived BOOLEAN DEFAULT false,
    notifications_enabled BOOLEAN DEFAULT true,
    
    -- AI Features
    ai_recommendations TEXT[] DEFAULT '{}',
    ai_risk risk_level,
    
    -- Flexible Custom Fields per Sector
    custom_fields JSONB DEFAULT '{}',
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT progress_range CHECK (progress >= 0 AND progress <= 100),
    CONSTRAINT positive_hours CHECK (
        (estimated_hours IS NULL OR estimated_hours >= 0) AND 
        (actual_hours IS NULL OR actual_hours >= 0)
    ),
    CONSTRAINT valid_completion CHECK (
        (status = 'completed' AND completed_at IS NOT NULL) OR 
        (status != 'completed')
    ),
    CONSTRAINT valid_cancellation CHECK (
        (status = 'cancelled' AND cancelled_at IS NOT NULL AND cancellation_reason IS NOT NULL) OR 
        (status != 'cancelled')
    )
);

-- Indexes for performance
CREATE INDEX idx_processes_process_id ON processes(process_id);
CREATE INDEX idx_processes_created_by ON processes(created_by_id);
CREATE INDEX idx_processes_sector ON processes(sector);
CREATE INDEX idx_processes_status ON processes(status);
CREATE INDEX idx_processes_priority ON processes(priority);
CREATE INDEX idx_processes_due_date ON processes(due_date) WHERE due_date IS NOT NULL;
CREATE INDEX idx_processes_created_at ON processes(created_at DESC);
CREATE INDEX idx_processes_is_archived ON processes(is_archived) WHERE is_archived = false;

-- Array indexes
CREATE INDEX idx_processes_tags ON processes USING GIN(tags);
CREATE INDEX idx_processes_assigned_to ON processes USING GIN(assigned_to);
CREATE INDEX idx_processes_approvers ON processes USING GIN(approvers);
CREATE INDEX idx_processes_attachments ON processes USING GIN(attachments);

-- Full-text search
CREATE INDEX idx_processes_title_trgm ON processes USING gin(title gin_trgm_ops);
CREATE INDEX idx_processes_description_trgm ON processes USING gin(description gin_trgm_ops);

-- JSONB indexes
CREATE INDEX idx_processes_history ON processes USING gin(history);
CREATE INDEX idx_processes_custom_fields ON processes USING gin(custom_fields);

-- Trigger to auto-update updated_at and last_activity_at
CREATE OR REPLACE FUNCTION update_process_timestamps()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    NEW.last_activity_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_processes_timestamps 
    BEFORE UPDATE ON processes
    FOR EACH ROW
    EXECUTE FUNCTION update_process_timestamps();

-- Function to add history entry
CREATE OR REPLACE FUNCTION add_process_history_entry(
    p_process_id INTEGER,
    p_action TEXT,
    p_user_id INTEGER,
    p_user_name TEXT,
    p_from_status TEXT DEFAULT NULL,
    p_to_status TEXT DEFAULT NULL,
    p_comment TEXT DEFAULT NULL
)
RETURNS VOID AS $$
DECLARE
    history_entry JSONB;
BEGIN
    -- Build history entry
    history_entry := jsonb_build_object(
        'action', p_action,
        'userId', p_user_id,
        'userName', p_user_name,
        'timestamp', CURRENT_TIMESTAMP,
        'fromStatus', p_from_status,
        'toStatus', p_to_status,
        'comment', p_comment
    );
    
    -- Append to history array
    UPDATE processes 
    SET history = history || history_entry
    WHERE id = p_process_id;
END;
$$ LANGUAGE plpgsql;

-- Function to check if process is overdue
CREATE OR REPLACE FUNCTION is_process_overdue(p_process_id INTEGER)
RETURNS BOOLEAN AS $$
DECLARE
    v_due_date DATE;
    v_status process_status;
BEGIN
    SELECT due_date, status INTO v_due_date, v_status
    FROM processes
    WHERE id = p_process_id;
    
    -- Process is overdue if it has a due date, is not completed/cancelled, and due date has passed
    RETURN (
        v_due_date IS NOT NULL AND
        v_status NOT IN ('completed', 'cancelled', 'archived') AND
        v_due_date < CURRENT_DATE
    );
END;
$$ LANGUAGE plpgsql;

-- View for overdue processes
CREATE OR REPLACE VIEW overdue_processes AS
SELECT 
    p.*,
    (CURRENT_DATE - p.due_date) AS days_overdue,
    u.name AS created_by_name
FROM processes p
JOIN users u ON p.created_by_id = u.id
WHERE p.due_date IS NOT NULL
    AND p.due_date < CURRENT_DATE
    AND p.status NOT IN ('completed', 'cancelled', 'archived')
ORDER BY p.due_date ASC;

-- Comments for documentation
COMMENT ON TABLE processes IS 'Stores administrative processes with complete workflow tracking';
COMMENT ON COLUMN processes.process_id IS 'Unique human-readable identifier (e.g., "2025/001234")';
COMMENT ON COLUMN processes.history IS 'Complete audit trail of all actions performed on the process';
COMMENT ON COLUMN processes.assigned_to IS 'Array of user IDs responsible for this process';
COMMENT ON COLUMN processes.approvers IS 'Array of user IDs who can approve this process';
COMMENT ON COLUMN processes.attachments IS 'Array of document IDs attached to this process';
COMMENT ON COLUMN processes.linked_processes IS 'Array of process_ids that are related to this one';
COMMENT ON COLUMN processes.ai_recommendations IS 'AI-generated recommendations for process optimization';
COMMENT ON COLUMN processes.ai_risk IS 'AI-assessed risk level for this process';
COMMENT ON COLUMN processes.custom_fields IS 'Flexible JSON storage for sector-specific fields';

-- Success message
SELECT 'Processes table created successfully!' AS status;

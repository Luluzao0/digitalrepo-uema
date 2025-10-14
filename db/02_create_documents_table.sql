-- ============================================
-- DigitalRepo UEMA - Documents Table
-- ============================================
-- Description: Stores document metadata, files and version control
-- Version: 1.0
-- Date: 2025-10-05
-- ============================================

SET search_path TO app, public;

-- Create documents table
CREATE TABLE IF NOT EXISTS documents (
    -- Primary Key
    id SERIAL PRIMARY KEY,
    
    -- Basic Information
    title VARCHAR(500) NOT NULL,
    description TEXT,
    uploaded_by_id INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    
    -- File Information
    file_url TEXT NOT NULL, -- S3 URL or local path
    file_name VARCHAR(500) NOT NULL,
    file_size BIGINT NOT NULL, -- in bytes
    mime_type VARCHAR(100) NOT NULL,
    file_extension VARCHAR(10) NOT NULL,
    checksum VARCHAR(64), -- SHA256 hash for integrity
    thumbnail TEXT, -- URL to thumbnail image
    
    -- Classification
    sector sector_type NOT NULL,
    category VARCHAR(100),
    tags TEXT[] DEFAULT '{}',
    
    -- Version Control
    version INTEGER DEFAULT 1,
    version_history JSONB DEFAULT '[]', -- array of {version, date, user, changes}
    
    -- Approval Workflow
    status document_status DEFAULT 'pending',
    approved_by INTEGER REFERENCES users(id),
    approved_at TIMESTAMP,
    rejected_by INTEGER REFERENCES users(id),
    rejected_at TIMESTAMP,
    rejection_reason TEXT,
    
    -- Visibility and Archive
    is_public BOOLEAN DEFAULT false,
    is_archived BOOLEAN DEFAULT false,
    expires_at TIMESTAMP, -- document expiration date
    
    -- Statistics
    download_count INTEGER DEFAULT 0,
    view_count INTEGER DEFAULT 0,
    
    -- AI Features
    ocr_text TEXT, -- extracted text from PDF/images via OCR
    ai_summary TEXT, -- AI-generated summary
    ai_tags TEXT[] DEFAULT '{}', -- AI-suggested tags
    
    -- Custom Metadata
    metadata JSONB DEFAULT '{}', -- flexible metadata storage
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT positive_file_size CHECK (file_size > 0),
    CONSTRAINT positive_version CHECK (version > 0),
    CONSTRAINT positive_counts CHECK (download_count >= 0 AND view_count >= 0)
);

-- Indexes for performance
CREATE INDEX idx_documents_uploaded_by ON documents(uploaded_by_id);
CREATE INDEX idx_documents_sector ON documents(sector);
CREATE INDEX idx_documents_status ON documents(status);
CREATE INDEX idx_documents_category ON documents(category);
CREATE INDEX idx_documents_created_at ON documents(created_at DESC);
CREATE INDEX idx_documents_is_public ON documents(is_public) WHERE is_public = true;
CREATE INDEX idx_documents_is_archived ON documents(is_archived) WHERE is_archived = false;

-- Array indexes for tags
CREATE INDEX idx_documents_tags ON documents USING GIN(tags);
CREATE INDEX idx_documents_ai_tags ON documents USING GIN(ai_tags);

-- Full-text search indexes
CREATE INDEX idx_documents_title_trgm ON documents USING gin(title gin_trgm_ops);
CREATE INDEX idx_documents_description_trgm ON documents USING gin(description gin_trgm_ops);
CREATE INDEX idx_documents_ocr_text_fts ON documents USING gin(to_tsvector('portuguese', COALESCE(ocr_text, '')));

-- JSONB indexes
CREATE INDEX idx_documents_metadata ON documents USING gin(metadata);
CREATE INDEX idx_documents_version_history ON documents USING gin(version_history);

-- Trigger to auto-update updated_at
CREATE TRIGGER update_documents_updated_at 
    BEFORE UPDATE ON documents
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Function to increment download count
CREATE OR REPLACE FUNCTION increment_download_count(doc_id INTEGER)
RETURNS VOID AS $$
BEGIN
    UPDATE documents 
    SET download_count = download_count + 1 
    WHERE id = doc_id;
END;
$$ LANGUAGE plpgsql;

-- Function to increment view count
CREATE OR REPLACE FUNCTION increment_view_count(doc_id INTEGER)
RETURNS VOID AS $$
BEGIN
    UPDATE documents 
    SET view_count = view_count + 1 
    WHERE id = doc_id;
END;
$$ LANGUAGE plpgsql;

-- Comments for documentation
COMMENT ON TABLE documents IS 'Stores document metadata, files and version control';
COMMENT ON COLUMN documents.file_url IS 'URL or path to the actual file (S3, local storage, etc)';
COMMENT ON COLUMN documents.checksum IS 'SHA256 hash of file content for integrity verification';
COMMENT ON COLUMN documents.version IS 'Current version number (incremented on updates)';
COMMENT ON COLUMN documents.version_history IS 'JSON array with history of all versions';
COMMENT ON COLUMN documents.ocr_text IS 'Text extracted from PDF/images using OCR (Optical Character Recognition)';
COMMENT ON COLUMN documents.ai_summary IS 'AI-generated summary of document content';
COMMENT ON COLUMN documents.ai_tags IS 'Tags automatically suggested by AI based on content';
COMMENT ON COLUMN documents.metadata IS 'Flexible JSON storage for custom metadata per sector';

-- Success message
SELECT 'Documents table created successfully!' AS status;

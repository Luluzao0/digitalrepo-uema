-- ============================================
-- DigitalRepo UEMA - Users Table
-- ============================================
-- Description: Stores user accounts, authentication and profile information
-- Version: 1.0
-- Date: 2025-10-05
-- ============================================

SET search_path TO app, public;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    -- Primary Key
    id SERIAL PRIMARY KEY,
    
    -- Basic Information
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL, -- bcrypt hash
    cpf VARCHAR(14) UNIQUE,
    phone VARCHAR(20),
    
    -- Access Control
    role user_role NOT NULL DEFAULT 'user',
    sector sector_type,
    department VARCHAR(100),
    position VARCHAR(100), -- cargo/função
    
    -- Account Status
    is_active BOOLEAN DEFAULT true,
    is_email_verified BOOLEAN DEFAULT false,
    last_login TIMESTAMP,
    
    -- Password Recovery
    password_reset_token VARCHAR(255),
    password_reset_expires TIMESTAMP,
    
    -- Authentication Tokens
    refresh_token TEXT,
    
    -- Profile
    avatar VARCHAR(500), -- URL to profile picture
    preferences JSONB DEFAULT '{}', -- user preferences (theme, notifications, etc)
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$'),
    CONSTRAINT cpf_format CHECK (cpf ~ '^\d{3}\.\d{3}\.\d{3}-\d{2}$' OR cpf IS NULL)
);

-- Indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_cpf ON users(cpf) WHERE cpf IS NOT NULL;
CREATE INDEX idx_users_sector ON users(sector);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_active ON users(is_active) WHERE is_active = true;
CREATE INDEX idx_users_last_login ON users(last_login DESC);

-- Full-text search index on name
CREATE INDEX idx_users_name_trgm ON users USING gin(name gin_trgm_ops);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update updated_at
CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Comments for documentation
COMMENT ON TABLE users IS 'Stores user accounts for authentication and authorization';
COMMENT ON COLUMN users.id IS 'Unique user identifier';
COMMENT ON COLUMN users.email IS 'User email address (login username)';
COMMENT ON COLUMN users.password IS 'Bcrypt hashed password';
COMMENT ON COLUMN users.role IS 'User role: admin (full access), user (normal access), viewer (read-only)';
COMMENT ON COLUMN users.sector IS 'User primary sector/department at UEMA';
COMMENT ON COLUMN users.refresh_token IS 'JWT refresh token for maintaining sessions';
COMMENT ON COLUMN users.preferences IS 'User preferences stored as JSON (theme, language, notifications)';

-- Success message
SELECT 'Users table created successfully!' AS status;

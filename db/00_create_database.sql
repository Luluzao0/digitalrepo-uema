-- ============================================
-- DigitalRepo UEMA - Database Creation Script
-- ============================================
-- Description: Creates the database and enables required extensions
-- Version: 1.0
-- Date: 2025-10-05
-- Author: UEMA Development Team
-- ============================================

-- Create database (run as postgres superuser)
-- Note: If database already exists, skip this step
CREATE DATABASE digitalrepo_uema
    WITH 
    ENCODING = 'UTF8'
    LC_COLLATE = 'pt_BR.UTF-8'
    LC_CTYPE = 'pt_BR.UTF-8'
    TEMPLATE = template0;

-- Connect to the database
\c digitalrepo_uema;

-- Enable UUID extension for generating unique identifiers
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable pg_trgm for full-text search with similarity
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Enable unaccent for accent-insensitive searches
CREATE EXTENSION IF NOT EXISTS "unaccent";

-- Create schema for application
CREATE SCHEMA IF NOT EXISTS app;

-- Set default schema
SET search_path TO app, public;

-- Create custom types/enums
CREATE TYPE user_role AS ENUM ('admin', 'user', 'viewer');
CREATE TYPE document_status AS ENUM ('pending', 'approved', 'rejected', 'archived');
CREATE TYPE process_status AS ENUM ('pending', 'in_progress', 'waiting', 'completed', 'cancelled', 'archived');
CREATE TYPE priority_level AS ENUM ('low', 'medium', 'high', 'urgent');
CREATE TYPE risk_level AS ENUM ('low', 'medium', 'high');

-- Create sector enum (UEMA specific)
CREATE TYPE sector_type AS ENUM (
    'PROGEP',      -- Pró-Reitoria de Gestão de Pessoas
    'PROPLAD',     -- Pró-Reitoria de Planejamento e Administração
    'PROTOCOLO',   -- Protocolo Geral
    'PROEXAE',     -- Pró-Reitoria de Extensão e Assuntos Estudantis
    'PPG',         -- Pró-Reitoria de Pós-Graduação e Pesquisa
    'PROG',        -- Pró-Reitoria de Graduação
    'REITORIA',    -- Reitoria
    'OUTROS'       -- Outros setores
);

-- Success message
SELECT 'Database digitalrepo_uema created successfully!' AS status;

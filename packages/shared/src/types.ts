import type { SectorType, ProcessStatus, Priority, UserRole } from './constants';

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  sector: SectorType;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  name: string;
  sector: SectorType;
  role?: UserRole;
}

// Document Types
export interface Document {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  sector: SectorType;
  category: string;
  tags: string[];
  uploadedBy: string;
  isPublic: boolean;
  version: number;
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface DocumentFilters {
  sector?: SectorType;
  category?: string;
  tags?: string[];
  search?: string;
  startDate?: Date;
  endDate?: Date;
}

// Process Types
export interface Process {
  id: string;
  processId: string;
  title: string;
  description: string;
  sector: SectorType;
  status: ProcessStatus;
  priority: Priority;
  assignedTo: string[];
  createdBy: string;
  documents: string[];
  dueDate?: Date;
  completedAt?: Date;
  tags: string[];
  history: ProcessHistoryEntry[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProcessHistoryEntry {
  action: string;
  performedBy: string;
  timestamp: Date;
  notes?: string;
}

export interface ProcessFilters {
  sector?: SectorType;
  status?: ProcessStatus;
  priority?: Priority;
  assignedTo?: string;
  search?: string;
}

// Sector Types
export interface Sector {
  name: string;
  fullName: string;
}

export interface SectorStats {
  sector: string;
  documents: number;
  processes: number;
  users: number;
}

// API Response Types
export interface ApiResponse<T = any> {
  status: 'success' | 'error';
  data?: T;
  message?: string;
  errors?: any[];
}

export interface PaginatedResponse<T = any> {
  status: 'success';
  data: {
    items: T[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  };
}

// AI Types
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIAnalysisResult {
  category: string;
  tags: string[];
  summary: string;
}

export interface SearchResult {
  id: string;
  type: 'document' | 'process';
  title: string;
  description: string;
  sector: SectorType;
  relevance: number;
}

// Setores da UEMA
export const SECTORS = {
  PROGEP: 'PROGEP',
  PROPLAD: 'PROPLAD',
  PROTOCOLO: 'Protocolo',
  PROEXAE: 'PROEXAE',
  PPG: 'PPG',
  PROG: 'PROG',
} as const;

export const SECTOR_NAMES = {
  PROGEP: 'Pró-Reitoria de Gestão de Pessoas',
  PROPLAD: 'Pró-Reitoria de Planejamento e Administração',
  Protocolo: 'Setor de Protocolo',
  PROEXAE: 'Pró-Reitoria de Extensão e Assuntos Estudantis',
  PPG: 'Programa de Pós-Graduação',
  PROG: 'Pró-Reitoria de Graduação',
} as const;

export type SectorType = keyof typeof SECTORS;

// Status de processos
export const PROCESS_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  UNDER_REVIEW: 'under_review',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export type ProcessStatus = typeof PROCESS_STATUS[keyof typeof PROCESS_STATUS];

// Prioridades
export const PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
} as const;

export type Priority = typeof PRIORITIES[keyof typeof PRIORITIES];

// Roles de usuários
export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  VIEWER: 'viewer',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

// Configurações de paginação
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;

// Tamanho máximo de arquivo (10MB)
export const MAX_FILE_SIZE = 10 * 1024 * 1024;

// Tipos de arquivo permitidos
export const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'image/jpeg',
  'image/png',
  'image/gif',
] as const;

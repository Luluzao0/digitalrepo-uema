// Design System Moderno - Componentes UI Profissionais

import React from 'react';

/**
 * Botão iOS Moderno
 */
export const Button = ({ 
  variant = 'primary', 
  size = 'medium',
  children,
  className = '',
  icon,
  ...props 
}: {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  [key: string]: any;
}) => {
  const variants = {
    primary: 'bg-primary-500 hover:bg-primary-600 active:bg-primary-700 text-white shadow-md hover:shadow-lg',
    secondary: 'bg-neutral-100 hover:bg-neutral-200 active:bg-neutral-300 text-neutral-900 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-white',
    success: 'bg-success-500 hover:bg-success-600 active:bg-success-700 text-white shadow-md hover:shadow-lg',
    warning: 'bg-warning-500 hover:bg-warning-600 active:bg-warning-700 text-white shadow-md hover:shadow-lg',
    error: 'bg-error-500 hover:bg-error-600 active:bg-error-700 text-white shadow-md hover:shadow-lg',
    ghost: 'bg-transparent hover:bg-neutral-100 active:bg-neutral-200 text-neutral-900 dark:hover:bg-neutral-800 dark:text-white',
  };

  const sizes = {
    small: 'text-sm px-4 py-2 rounded-lg',
    medium: 'text-base px-6 py-2.5 rounded-xl',
    large: 'text-lg px-8 py-3 rounded-xl',
  };

  return (
    <button 
      className={`
        font-semibold
        transition-all duration-200
        active:scale-[0.98]
        disabled:opacity-50 disabled:cursor-not-allowed
        flex items-center justify-center gap-2
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {icon && <span className="w-5 h-5">{icon}</span>}
      {children}
    </button>
  );
};

/**
 * Card Moderno com Glass Effect
 */
export const Card = ({ 
  children,
  className = '',
  hover = false,
  glass = false,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
}) => {
  return (
    <div className={`
      ${glass 
        ? 'bg-white/70 dark:bg-dark-light/70 backdrop-blur-xl' 
        : 'bg-white dark:bg-dark-light'
      }
      border border-neutral-200 dark:border-dark-darker
      rounded-2xl
      p-6
      shadow-card
      ${hover ? 'hover:shadow-card-hover transition-all duration-300' : ''}
      ${className}
    `}>
      {children}
    </div>
  );
};

/**
 * Input Moderno iOS Style
 */
export const Input = ({ 
  label,
  error,
  helper,
  leftIcon,
  rightIcon,
  className = '',
  ...props
}: {
  label?: string;
  error?: string;
  helper?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  [key: string]: any;
}) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
            {leftIcon}
          </div>
        )}
        <input
          className={`
            w-full
            ${leftIcon ? 'pl-12' : 'pl-4'}
            ${rightIcon ? 'pr-12' : 'pr-4'}
            py-3
            bg-neutral-50 dark:bg-neutral-900
            border-2 border-neutral-200 dark:border-neutral-700
            rounded-xl
            text-base text-neutral-900 dark:text-white
            placeholder:text-neutral-400
            focus:outline-none
            focus:border-primary-500
            focus:ring-4
            focus:ring-primary-500/10
            transition-all duration-200
            ${error ? 'border-error-500 focus:border-error-500 focus:ring-error-500/10' : ''}
            ${className}
          `}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400">
            {rightIcon}
          </div>
        )}
      </div>
      {error && (
        <p className="text-sm text-error-500 flex items-center gap-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
      {helper && !error && (
        <p className="text-sm text-neutral-500">
          {helper}
        </p>
      )}
    </div>
  );
};

/**
 * Badge Moderno
 */
export const Badge = ({ 
  variant = 'primary',
  size = 'medium',
  children,
  icon,
  className = '',
}: {
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'neutral' | 'accent';
  size?: 'small' | 'medium' | 'large';
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}) => {
  const variants = {
    primary: 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300',
    success: 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300',
    warning: 'bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-300',
    error: 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300',
    neutral: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300',
    accent: 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300',
  };

  const sizes = {
    small: 'text-xs px-2 py-0.5',
    medium: 'text-sm px-2.5 py-1',
    large: 'text-base px-3 py-1.5',
  };

  return (
    <span className={`
      inline-flex items-center gap-1.5
      rounded-full
      font-semibold
      ${variants[variant]}
      ${sizes[size]}
      ${className}
    `}>
      {icon && <span className="w-3.5 h-3.5">{icon}</span>}
      {children}
    </span>
  );
};

/**
 * Avatar Moderno
 */
export const Avatar = ({
  src,
  alt,
  size = 'medium',
  status,
  className = '',
}: {
  src?: string;
  alt?: string;
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  status?: 'online' | 'offline' | 'away';
  className?: string;
}) => {
  const sizes = {
    small: 'w-8 h-8',
    medium: 'w-10 h-10',
    large: 'w-12 h-12',
    xlarge: 'w-16 h-16',
  };

  const statusColors = {
    online: 'bg-success-500',
    offline: 'bg-neutral-400',
    away: 'bg-warning-500',
  };

  const initials = alt?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '?';

  return (
    <div className={`relative inline-block ${sizes[size]}`}>
      <div className={`
        ${sizes[size]}
        rounded-full
        overflow-hidden
        ring-2 ring-white dark:ring-dark-light
        ${className}
      `}>
        {src ? (
          <img src={src} alt={alt} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-semibold">
            {initials}
          </div>
        )}
      </div>
      {status && (
        <span className={`
          absolute bottom-0 right-0
          w-3 h-3
          ${statusColors[status]}
          border-2 border-white dark:border-dark-light
          rounded-full
        `} />
      )}
    </div>
  );
};

/**
 * Switch/Toggle iOS
 */
export const Switch = ({
  checked,
  onChange,
  disabled = false,
  className = '',
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}) => {
  return (
    <button
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`
        relative inline-flex h-7 w-12
        items-center rounded-full
        transition-colors duration-200 ease-in-out
        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${checked ? 'bg-primary-500' : 'bg-neutral-300 dark:bg-neutral-700'}
        ${className}
      `}
    >
      <span
        className={`
          inline-block h-5 w-5
          transform rounded-full bg-white
          transition-transform duration-200 ease-in-out
          shadow-md
          ${checked ? 'translate-x-6' : 'translate-x-1'}
        `}
      />
    </button>
  );
};

/**
 * Exemplo de Uso - Dashboard Moderno
 */
export const ModernDashboardExample = () => {
  const [darkMode, setDarkMode] = React.useState(false);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-neutral-50 dark:bg-dark p-6 transition-colors duration-300">
        {/* Header */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-2">
                UEMA Digital Repo
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400">
                Sistema de Gestão Documental Universitária
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-neutral-600 dark:text-neutral-400">Modo Escuro</span>
                <Switch checked={darkMode} onChange={setDarkMode} />
              </div>
              <Avatar 
                alt="User Name" 
                size="large" 
                status="online"
              />
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card hover className="flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-xl">
                  <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <Badge variant="primary">+12%</Badge>
              </div>
              <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mb-1">1,234</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Documentos</p>
            </Card>

            <Card hover className="flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-success-100 dark:bg-success-900/30 rounded-xl">
                  <svg className="w-6 h-6 text-success-600 dark:text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <Badge variant="success">+8%</Badge>
              </div>
              <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mb-1">567</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Processos</p>
            </Card>

            <Card hover className="flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-accent-100 dark:bg-accent-900/30 rounded-xl">
                  <svg className="w-6 h-6 text-accent-600 dark:text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <Badge variant="accent">+5%</Badge>
              </div>
              <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mb-1">89</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Usuários</p>
            </Card>

            <Card hover className="flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-warning-100 dark:bg-warning-900/30 rounded-xl">
                  <svg className="w-6 h-6 text-warning-600 dark:text-warning-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <Badge variant="warning">23</Badge>
              </div>
              <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mb-1">45</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Pendentes</p>
            </Card>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form Section */}
            <Card className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
                Novo Documento
              </h2>
              <div className="space-y-4">
                <Input
                  label="Título do Documento"
                  placeholder="Digite o título..."
                  leftIcon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  }
                />
                <Input
                  label="Categoria"
                  placeholder="Selecione a categoria..."
                  leftIcon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                  }
                />
                <div className="flex gap-3">
                  <Button variant="primary" className="flex-1">
                    Enviar Documento
                  </Button>
                  <Button variant="ghost">
                    Cancelar
                  </Button>
                </div>
              </div>
            </Card>

            {/* Activity Section */}
            <Card>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
                Atividades Recentes
              </h2>
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-start gap-3 pb-4 border-b border-neutral-200 dark:border-neutral-700 last:border-0">
                    <Avatar size="small" alt={`User ${i}`} />
                    <div className="flex-1">
                      <p className="text-sm text-neutral-900 dark:text-white font-medium">
                        Documento aprovado
                      </p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Há {i} hora{i > 1 ? 's' : ''}
                      </p>
                    </div>
                    <Badge variant="success" size="small">Novo</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

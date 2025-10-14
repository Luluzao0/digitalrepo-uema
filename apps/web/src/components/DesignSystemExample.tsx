// Exemplo de componente usando o Design System iOS

import React from 'react';

/**
 * Exemplo de Botão com estilo iOS
 */
export const Button = ({ 
  variant = 'primary', 
  size = 'medium',
  children,
  ...props 
}: {
  variant?: 'primary' | 'success' | 'warning' | 'error';
  size?: 'small' | 'medium' | 'large';
  children: React.ReactNode;
  [key: string]: any;
}) => {
  const variants = {
    primary: 'bg-primary-500 hover:bg-primary-600 text-white',
    success: 'bg-success hover:bg-success-dark text-white',
    warning: 'bg-warning hover:bg-warning-dark text-white',
    error: 'bg-error hover:bg-error-dark text-white',
  };

  const sizes = {
    small: 'text-action-s px-3 py-1.5 rounded-md',
    medium: 'text-action-m px-4 py-2 rounded-lg',
    large: 'text-action-l px-6 py-3 rounded-xl',
  };

  return (
    <button 
      className={`
        font-semibold
        transition-colors duration-200
        active:scale-95
        ${variants[variant]}
        ${sizes[size]}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

/**
 * Exemplo de Card com estilo iOS
 */
export const Card = ({ 
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={`
      bg-white dark:bg-dark-light
      border border-neutral-light dark:border-dark-darker
      rounded-2xl
      p-4
      shadow-sm
      transition-colors duration-200
      ${className}
    `}>
      {children}
    </div>
  );
};

/**
 * Exemplo de Typography com estilo iOS
 */
export const Typography = {
  H1: ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <h1 className={`text-h1 font-semibold text-dark dark:text-white ${className}`}>
      {children}
    </h1>
  ),
  
  H2: ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <h2 className={`text-h2 font-semibold text-dark dark:text-white ${className}`}>
      {children}
    </h2>
  ),
  
  H3: ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <h3 className={`text-h3 font-semibold text-dark dark:text-white ${className}`}>
      {children}
    </h3>
  ),
  
  Body: ({ children, size = 'l', className = '' }: { 
    children: React.ReactNode; 
    size?: 'xl' | 'l' | 'm' | 's' | 'xs';
    className?: string;
  }) => (
    <p className={`text-body-${size} text-dark-text dark:text-neutral ${className}`}>
      {children}
    </p>
  ),
  
  Caption: ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <span className={`text-caption-m text-dark-darkest dark:text-dark-text ${className}`}>
      {children}
    </span>
  ),
};

/**
 * Exemplo de Badge/Status com estilo iOS
 */
export const Badge = ({ 
  variant = 'primary',
  children 
}: {
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'neutral';
  children: React.ReactNode;
}) => {
  const variants = {
    primary: 'bg-primary-50 text-primary-600 dark:bg-primary-700 dark:text-primary-100',
    success: 'bg-success-light text-success-dark dark:bg-success-dark dark:text-success-light',
    warning: 'bg-warning-light text-warning-dark dark:bg-warning-dark dark:text-warning-light',
    error: 'bg-error-light text-error-dark dark:bg-error-dark dark:text-error-light',
    neutral: 'bg-neutral text-dark-text dark:bg-dark-darker dark:text-neutral',
  };

  return (
    <span className={`
      inline-flex items-center
      px-2.5 py-0.5
      rounded-full
      text-caption-m
      font-semibold
      ${variants[variant]}
    `}>
      {children}
    </span>
  );
};

/**
 * Exemplo de Input com estilo iOS
 */
export const Input = ({ 
  label,
  error,
  className = '',
  ...props
}: {
  label?: string;
  error?: string;
  className?: string;
  [key: string]: any;
}) => {
  return (
    <div className="space-y-1">
      {label && (
        <label className="text-body-m font-semibold text-dark dark:text-white">
          {label}
        </label>
      )}
      <input
        className={`
          w-full
          px-4 py-2.5
          bg-neutral-dark dark:bg-dark
          border border-neutral-light dark:border-dark-darker
          rounded-xl
          text-body-l text-dark dark:text-white
          placeholder:text-dark-darkest dark:placeholder:text-dark-text
          focus:outline-none
          focus:ring-2
          focus:ring-primary-500
          focus:border-transparent
          transition-all duration-200
          ${error ? 'border-error ring-2 ring-error/20' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <Typography.Caption className="text-error">
          {error}
        </Typography.Caption>
      )}
    </div>
  );
};

/**
 * Exemplo de uso dos componentes
 */
export const ExampleUsage = () => {
  return (
    <div className="space-y-6 p-6 bg-neutral-dark dark:bg-dark min-h-screen">
      <Typography.H1>Design System iOS</Typography.H1>
      
      <Card>
        <Typography.H2 className="mb-4">Componentes de UI</Typography.H2>
        
        <div className="space-y-4">
          <div>
            <Typography.Body size="m" className="mb-2">Botões:</Typography.Body>
            <div className="flex gap-2 flex-wrap">
              <Button variant="primary">Primary</Button>
              <Button variant="success">Success</Button>
              <Button variant="warning">Warning</Button>
              <Button variant="error">Error</Button>
            </div>
          </div>

          <div>
            <Typography.Body size="m" className="mb-2">Badges:</Typography.Body>
            <div className="flex gap-2 flex-wrap">
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
              <Badge variant="neutral">Neutral</Badge>
            </div>
          </div>

          <div>
            <Input 
              label="Email" 
              placeholder="seu@email.com"
              type="email"
            />
          </div>

          <div>
            <Input 
              label="Senha" 
              placeholder="Digite sua senha"
              type="password"
              error="Senha muito curta"
            />
          </div>
        </div>
      </Card>

      <Card>
        <Typography.H3 className="mb-2">Tipografia</Typography.H3>
        <div className="space-y-2">
          <Typography.Body size="xl">Body XL - Texto grande</Typography.Body>
          <Typography.Body size="l">Body L - Texto padrão</Typography.Body>
          <Typography.Body size="m">Body M - Texto médio</Typography.Body>
          <Typography.Body size="s">Body S - Texto pequeno</Typography.Body>
          <Typography.Body size="xs">Body XS - Texto muito pequeno</Typography.Body>
          <Typography.Caption>Caption - Legendas e notas</Typography.Caption>
        </div>
      </Card>
    </div>
  );
};

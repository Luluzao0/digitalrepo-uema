-- Inserir admin com hash correto
INSERT INTO users (name, email, password, role, sector, department, position, is_active, is_email_verified, created_at, updated_at) 
VALUES (
    'Super Admin UEMA',
    'admin@uema.br',
    '$2a$10$3GKpKgyClw7lbm.bO36Ooee8EK4f8EZ/bQ93zeClZVR7b6ZW0lYTW',
    'admin',
    'REITORIA',
    'TI',
    'Administrador de Sistemas',
    true,
    true,
    NOW(),
    NOW()
);

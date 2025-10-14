# Guia de Contribuição - Repositório Digital UEMA

Obrigado por considerar contribuir para o Repositório Digital UEMA! Este documento fornece diretrizes para contribuir com o projeto.

## 📋 Índice

- [Código de Conduta](#código-de-conduta)
- [Como Posso Contribuir?](#como-posso-contribuir)
- [Configuração do Ambiente](#configuração-do-ambiente)
- [Padrões de Código](#padrões-de-código)
- [Processo de Pull Request](#processo-de-pull-request)
- [Commits Convencionais](#commits-convencionais)
- [Testes](#testes)

## 📜 Código de Conduta

Este projeto segue um Código de Conduta que todos os contribuidores devem seguir. Seja respeitoso e profissional em todas as interações.

## 🤝 Como Posso Contribuir?

### Reportando Bugs

Antes de criar um relatório de bug, verifique se o problema já não foi reportado. Quando criar um relatório, inclua:

- **Descrição clara** do problema
- **Passos para reproduzir** o bug
- **Comportamento esperado** vs **comportamento atual**
- **Screenshots** se aplicável
- **Informações do ambiente** (OS, navegador, versão do Node.js, etc.)

### Sugerindo Melhorias

Sugestões de melhorias são sempre bem-vindas! Abra uma issue com:

- **Descrição detalhada** da melhoria
- **Justificativa** de por que seria útil
- **Exemplos** de uso, se possível

### Contribuindo com Código

1. Fork o repositório
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Faça suas alterações
4. Commit suas mudanças (veja [Commits Convencionais](#commits-convencionais))
5. Push para a branch (`git push origin feature/AmazingFeature`)
6. Abra um Pull Request

## 🛠️ Configuração do Ambiente

### Pré-requisitos

- Node.js >= 18.0.0
- npm >= 9.0.0
- MongoDB (local ou remoto)
- Git

### Instalação

```bash
# Clone o repositório
git clone https://github.com/luluza0/digital-repo.git
cd digitalrepo

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp apps/backend/.env.example apps/backend/.env
cp apps/web/.env.example apps/web/.env

# crie seu db no postgres
inicie o postgres

# Inicie o backend
npm run backend

# Em outro terminal, inicie o web
npm run web

# Para mobile (opcional)
npm run mobile
```

## 🎨 Padrões de Código

### TypeScript

- Use **TypeScript** em todos os arquivos
- Defina tipos explícitos sempre que possível
- Evite usar `any`
- Use interfaces para objetos complexos

```typescript
// ✅ Bom
interface User {
  id: string;
  name: string;
  email: string;
}

function getUser(id: string): User {
  // ...
}

// ❌ Ruim
function getUser(id: any): any {
  // ...
}
```

### Nomenclatura

- **Componentes React**: PascalCase (`UserProfile.tsx`)
- **Hooks**: camelCase com prefixo `use` (`useAuth.ts`)
- **Utilitários**: camelCase (`formatDate.ts`)
- **Constantes**: UPPER_SNAKE_CASE (`MAX_FILE_SIZE`)
- **Interfaces/Types**: PascalCase (`UserData`)

## 🔄 Processo de Pull Request

1. **Atualize sua branch** com a main antes de criar o PR
2. **Teste suas alterações** localmente
3. **Atualize a documentação** se necessário
4. **Descreva suas alterações** de forma clara no PR
5. **Aguarde review** de pelo menos um mantenedor
6. **Faça as correções** solicitadas, se houver
7. **Aguarde aprovação** final e merge

### Checklist do PR

- [ ] O código segue os padrões do projeto
- [ ] Testes foram adicionados/atualizados
- [ ] A documentação foi atualizada
- [ ] Todos os testes passam
- [ ] Não há conflitos com a branch main
- [ ] O commit segue o padrão de Commits Convencionais

## 📝 Commits Convencionais

Este projeto segue a especificação de [Conventional Commits](https://www.conventionalcommits.org/).

### Formato

```
<tipo>(<escopo>): <descrição>

[corpo opcional]

[rodapé opcional]
```

### Tipos

- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Apenas documentação
- `style`: Mudanças que não afetam o código (espaços, formatação)
- `refactor`: Refatoração de código
- `perf`: Melhoria de performance
- `test`: Adição ou correção de testes
- `chore`: Tarefas de manutenção, configuração

### Exemplos

```bash
feat(auth): add JWT authentication
fix(documents): resolve upload error for large files
docs(readme): update installation instructions
style(button): adjust padding and colors
refactor(api): simplify error handling
perf(search): optimize database queries
test(user): add unit tests for user service
chore(deps): update dependencies
```

## 🧪 Testes

### Executando Testes

```bash
# Todos os testes
npm run test

# Testes com coverage
npm run test:coverage

# Testes de um workspace específico
npm run test --workspace=apps/backend
```

### Escrevendo Testes

- Escreva testes para **todas as novas funcionalidades**
- Mantenha **cobertura acima de 80%**
- Use **describe** e **it** para organizar testes
- Teste **casos de sucesso e erro**
- Use **mocks** para dependências externas

```typescript
describe('formatDate', () => {
  it('should format date to Brazilian format', () => {
    const date = new Date('2024-01-15');
    expect(formatDate(date)).toBe('15/01/2024');
  });

  it('should include time when specified', () => {
    const date = new Date('2024-01-15T14:30:00');
    expect(formatDate(date, true)).toBe('15/01/2024, 14:30');
  });
});
```

## 📚 Recursos Adicionais

- [Documentação React](https://react.dev/)
- [Documentação TypeScript](https://www.typescriptlang.org/docs/)
- [Documentação Express](https://expressjs.com/)
- [Documentação MongoDB](https://www.mongodb.com/docs/)
- [OpenAI API Reference](https://platform.openai.com/docs/)

---

**Obrigado por contribuir para o Repositório Digital UEMA!**

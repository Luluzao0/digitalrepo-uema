# DigitalRepo UEMA - Mobile App (Versão Simples) 📱

Aplicativo mobile **SUPER SIMPLES** para o DigitalRepo UEMA.

## ✅ O que este app faz:

1. ✅ Abre sem problemas
2. ✅ Faz login no sistema
3. ✅ Mostra documentos do backend
4. ✅ Funciona no Expo Go (celular ou emulador)

## 🚀 Como usar:

### 1. Certifique-se que o backend está rodando:

```bash
# Em outro terminal, na raiz do projeto:
cd apps/backend
npm start
```

O backend deve estar rodando em `http://localhost:3001`

### 2. Inicie o app mobile:

```bash
cd apps/mobile-simple
npm start
```

### 3. Escaneie o QR code:

- **Android**: Abra o app Expo Go e escaneie o QR code
- **iPhone**: Abra a câmera e escaneie o QR code

### 4. Login:

Use as credenciais padrão:
- **Email**: `admin@uema.br`
- **Senha**: `admin123`

## ⚙️ Configuração do IP (apenas se necessário):

### Para Emulador Android:
✅ Já configurado! Usa `http://10.0.2.2:3001/api`

### Para Celular Físico:
1. Descubra o IP da sua máquina:
   ```bash
   # Windows
   ipconfig
   
   # Procure por "IPv4" (ex: 192.168.1.100)
   ```

2. Edite o arquivo `App.js` linha 7:
   ```javascript
   const API_URL = 'http://SEU_IP_AQUI:3001/api';
   // Exemplo: 'http://192.168.1.100:3001/api'
   ```

## 📱 O que você vai ver:

### Tela de Login:
- Logo UEMA
- Campos de email e senha
- Botão "Entrar"

### Tela Principal (após login):
- Boas-vindas com seu nome
- Cards com estatísticas (documentos, processos)
- Lista de documentos recentes
- Botão de sair

## 🔧 Tecnologias:

- ✅ React Native (via Expo)
- ✅ Expo SDK 51
- ✅ Apenas dependências essenciais
- ✅ Sem bibliotecas complexas
- ✅ Fetch API nativa (sem axios)

## 🐛 Problemas?

### "Não consegue conectar ao servidor"
- Verifique se o backend está rodando
- Verifique se o IP está correto (para celular físico)
- Celular e computador devem estar na mesma rede Wi-Fi

### "Login falhou"
- Use as credenciais corretas: `admin@uema.br` / `admin123`
- Verifique se o backend criou os usuários (rode `npm run db:setup`)

### "App não abre no Expo Go"
- Tente fechar e abrir o Expo Go novamente
- Execute `npm start -- --clear` para limpar o cache
- Certifique-se que está usando Expo SDK 51

## 📦 Estrutura:

```
mobile-simple/
├── App.js          # TODO o código do app (1 arquivo só!)
├── package.json    # Dependências mínimas
├── app.json        # Configuração do Expo
└── README.md       # Este arquivo
```

## 🎯 Próximos Passos (opcional):

- [ ] Adicionar tela de processos
- [ ] Adicionar busca
- [ ] Adicionar upload de documentos
- [ ] Adicionar câmera para scan

---

**Desenvolvido com ❤️ para UEMA**

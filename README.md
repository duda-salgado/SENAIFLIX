# SenaiFlix - Plataforma Educacional de Cursos de Programação

## 📚 Descrição

SenaiFlix é uma plataforma educacional completa desenvolvida para oferecer cursos de programação estruturados em C, Python e JavaScript. A plataforma integra conteúdo local com vídeos do YouTube incorporados, proporcionando uma experiência de aprendizado rica e interativa.

## 🚀 Tecnologias Utilizadas

### Frontend
- **React 18.2.0** - Biblioteca JavaScript para construção de interfaces
- **React Router DOM 6.20.0** - Roteamento para aplicações React
- **Axios 1.6.2** - Cliente HTTP para requisições à API
- **CSS3** - Estilização da interface

### Backend
- **Node.js** - Ambiente de execução JavaScript
- **Express 4.18.2** - Framework web para Node.js
- **bcryptjs 2.4.3** - Biblioteca para hash de senhas
- **jsonwebtoken 9.0.2** - Geração e validação de tokens JWT
- **express-validator 7.0.1** - Validação de dados de entrada
- **fs-extra 11.1.1** - Operações avançadas com sistema de arquivos

## 📋 Requisitos Funcionais

### RF01 - Autenticação e Autorização
- Sistema completo de registro de usuários com validação de dados
- Login com email e senha
- Geração e validação de tokens JWT
- Diferenciação entre usuários comuns e administradores
- Proteção de rotas baseada em autenticação e permissões

### RF02 - Gerenciamento de Conteúdo
- Carregamento dinâmico de conteúdo a partir de arquivos .txt locais
- Parser automático de arquivos de aula extraindo:
  - Links do YouTube
  - Textos explicativos
  - Exercícios sugeridos
- Suporte para múltiplas linguagens de programação (C, Python, JavaScript)
- Exibição de vídeos do YouTube incorporados via iframe

### RF03 - Interface do Usuário
- Página inicial (Home) com apresentação da plataforma
- Navegação entre cursos de diferentes linguagens
- Exibição de aulas com vídeos, explicações e exercícios
- Interface responsiva para diferentes tamanhos de tela
- Design simples e intuitivo com paleta de cores neutra

### RF04 - Painel Administrativo
- Acesso restrito apenas para administradores
- Visualização de estatísticas da plataforma
- Listagem de todos os usuários cadastrados
- Informações sobre distribuição de usuários (admin vs. regular)

## 🔒 Requisitos Não Funcionais

### RNF01 - Segurança
- Senhas armazenadas com hash bcrypt (10 rounds)
- Autenticação baseada em JWT com expiração de 7 dias
- Validação de dados de entrada em todas as rotas sensíveis
- Proteção contra acesso não autorizado a rotas administrativas
- Sanitização de dados de entrada

### RNF02 - Performance
- Carregamento assíncrono de conteúdo
- Parsing eficiente de arquivos .txt
- Otimização de requisições HTTP
- Interface responsiva com feedback visual de carregamento

### RNF03 - Usabilidade
- Interface intuitiva e fácil de navegar
- Mensagens de erro claras e informativas
- Feedback visual para ações do usuário
- Design responsivo para desktop e mobile

### RNF04 - Manutenibilidade
- Código organizado em módulos
- Separação clara entre frontend e backend
- Estrutura de pastas bem definida
- Comentários e documentação no código

### RNF05 - Escalabilidade
- Arquitetura preparada para integração com banco de dados
- Sistema de autenticação extensível
- Estrutura de conteúdo facilmente expansível
- Suporte para adição de novas linguagens de programação

## 📁 Estrutura do Projeto

```
SenaiFlix/
├── client/                 # Frontend React
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/     # Componentes reutilizáveis
│   │   │   ├── Navbar.js
│   │   │   ├── Navbar.css
│   │   │   ├── PrivateRoute.js
│   │   │   ├── AulaCard.js
│   │   │   └── AulaCard.css
│   │   ├── context/         # Context API
│   │   │   └── AuthContext.js
│   │   ├── pages/          # Páginas da aplicação
│   │   │   ├── Home.js
│   │   │   ├── Home.css
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Auth.css
│   │   │   ├── LanguagePage.js
│   │   │   ├── LanguagePage.css
│   │   │   ├── AdminPanel.js
│   │   │   └── AdminPanel.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── server/                 # Backend Node.js/Express
│   ├── middleware/         # Middlewares
│   │   └── auth.js
│   ├── models/             # Modelos de dados
│   │   └── User.js
│   ├── routes/             # Rotas da API
│   │   ├── auth.js
│   │   ├── content.js
│   │   └── admin.js
│   ├── utils/              # Utilitários
│   │   └── contentParser.js
│   ├── scripts/            # Scripts auxiliares
│   │   └── initAdmin.js
│   ├── index.js            # Arquivo principal do servidor
│   ├── package.json
│   └── .env.example
├── Aulas/                  # Conteúdo das aulas
│   ├── C/
│   │   ├── aula1.txt
│   │   ├── aula2.txt
│   │   ├── aula3.txt
│   │   └── aula4.txt
│   ├── Python/
│   │   ├── aula1.txt
│   │   ├── aula2.txt
│   │   ├── aula3.txt
│   │   └── aula4.txt
│   └── JavaScript/
│       ├── aula1.txt
│       ├── aula2.txt
│       ├── aula3.txt
│       └── aula4.txt
├── package.json            # Configuração do projeto raiz
├── .gitignore
└── README.md
```

## 📝 Formato dos Arquivos de Aula

Cada arquivo `.txt` na pasta `Aulas/[Linguagem]/` deve seguir o formato exato abaixo:

```
Link Youtube: https://www.youtube.com/watch?v=VIDEO_ID

Texto: 

[Explicação resumida do conteúdo da aula em 2-3 parágrafos]

Exercício sugerido: [Descrição prática do exercício com instruções claras]
```

### Exemplo de Arquivo

```
Link Youtube: https://www.youtube.com/watch?v=9djHztCK1d8

Texto: 

Nesta aula você aprende o que são variáveis em C — ou seja, "caixinhas" para guardar dados — e os tipos de dados primitivos: inteiros (int), caracteres (char), ponto flutuante (float, double), entre outros. A aula mostra como declarar e inicializar variáveis, como atribuir valores e imprimir resultados usando printf, além de explicar que cada tipo ocupa um espaço diferente na memória. O objetivo é entender que, diferente de linguagens que inferem tipo automaticamente, em C você deve declarar explicitamente o tipo.

Exercício sugerido: crie um programa em C que declare:

- uma variável int representando sua idade,

- uma char com a inicial do seu nome,

- uma float com sua altura.

Em seguida, imprima uma frase como: "Tenho X anos, me chamo Y e minha altura é Z."
```

## 🔧 Instalação e Configuração

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm (geralmente vem com Node.js)

### Passo a Passo

1. **Clone ou baixe o repositório**

2. **Instale as dependências do projeto raiz**
   ```bash
   npm install
   ```

3. **Instale as dependências do backend**
   ```bash
   cd server
   npm install
   ```

4. **Instale as dependências do frontend**
   ```bash
   cd ../client
   npm install
   ```

5. **Configure as variáveis de ambiente do backend**
   ```bash
   cd ../server
   cp .env.example .env
   ```
   
   Edite o arquivo `.env` e configure:
   ```
   PORT=5000
   JWT_SECRET=seu_jwt_secret_aqui_mude_em_producao
   NODE_ENV=development
   ```

6. **Inicialize o usuário administrador (opcional)**
   
   O sistema já vem com um usuário admin pré-configurado:
   - Email: `admin@senai.com`
   - Senha: `admin123`

   Para gerar um novo hash de senha, execute:
   ```bash
   cd server
   node scripts/initAdmin.js
   ```

## 🚀 Executando o Projeto

### Opção 1: Executar tudo junto (recomendado)

No diretório raiz do projeto:
```bash
npm run dev
```

Isso iniciará tanto o servidor backend (porta 5000) quanto o frontend (porta 3000).

### Opção 2: Executar separadamente

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

### Acessar a aplicação

Abra seu navegador e acesse: `http://localhost:3000`

## 📖 Guia de Uso

### Para Usuários

1. **Cadastro**
   - Acesse a página inicial
   - Clique em "Cadastrar" ou "Começar Agora"
   - Preencha nome, email e senha (mínimo 6 caracteres)
   - Clique em "Cadastrar"

2. **Login**
   - Acesse a página de login
   - Informe email e senha
   - Clique em "Entrar"

3. **Navegar pelos Cursos**
   - Após o login, use o menu de navegação para acessar:
     - **C**: Curso de programação em C
     - **Python**: Curso de programação em Python
     - **JavaScript**: Curso de programação em JavaScript

4. **Assistir Aulas**
   - Selecione uma linguagem
   - Escolha uma aula na lista
   - Assista ao vídeo incorporado do YouTube
   - Leia a explicação abaixo do vídeo
   - Pratique com o exercício sugerido

### Para Administradores

1. **Acesso ao Painel**
   - Faça login com credenciais de administrador
   - Clique em "Admin" no menu de navegação

2. **Visualizar Estatísticas**
   - O painel exibe:
     - Total de usuários cadastrados
     - Número de administradores
     - Número de usuários regulares

3. **Gerenciar Usuários**
   - Visualize lista completa de usuários
   - Veja informações de cada usuário (ID, nome, email, tipo)

## 🔌 Documentação da API

### Autenticação

#### POST `/api/auth/register`
Registra um novo usuário.

**Body:**
```json
{
  "name": "Nome do Usuário",
  "email": "usuario@email.com",
  "password": "senha123"
}
```

**Resposta (201):**
```json
{
  "message": "Usuário criado com sucesso",
  "user": {
    "id": 1,
    "email": "usuario@email.com",
    "name": "Nome do Usuário",
    "role": "user"
  },
  "token": "jwt_token_aqui"
}
```

#### POST `/api/auth/login`
Autentica um usuário existente.

**Body:**
```json
{
  "email": "usuario@email.com",
  "password": "senha123"
}
```

**Resposta (200):**
```json
{
  "message": "Login realizado com sucesso",
  "user": {
    "id": 1,
    "email": "usuario@email.com",
    "name": "Nome do Usuário",
    "role": "user"
  },
  "token": "jwt_token_aqui"
}
```

#### GET `/api/auth/verify`
Verifica se o token JWT é válido. Requer autenticação.

**Headers:**
```
Authorization: Bearer jwt_token_aqui
```

**Resposta (200):**
```json
{
  "user": {
    "id": 1,
    "email": "usuario@email.com",
    "name": "Nome do Usuário",
    "role": "user"
  }
}
```

### Conteúdo

#### GET `/api/content/languages`
Lista todas as linguagens disponíveis. Requer autenticação.

**Resposta (200):**
```json
{
  "languages": ["C", "Python", "JavaScript"]
}
```

#### GET `/api/content/:language`
Lista todas as aulas de uma linguagem. Requer autenticação.

**Resposta (200):**
```json
{
  "language": "C",
  "aulas": [
    {
      "id": "aula1",
      "nome": "Aula 1",
      "arquivo": "aula1.txt",
      "linkYoutube": "https://www.youtube.com/watch?v=...",
      "embedUrl": "https://www.youtube.com/embed/...",
      "texto": "Explicação da aula...",
      "exercicio": "Exercício sugerido..."
    }
  ]
}
```

#### GET `/api/content/:language/:aulaId`
Busca uma aula específica. Requer autenticação.

**Resposta (200):**
```json
{
  "language": "C",
  "aula": {
    "id": "aula1",
    "nome": "Aula 1",
    "arquivo": "aula1.txt",
    "linkYoutube": "https://www.youtube.com/watch?v=...",
    "embedUrl": "https://www.youtube.com/embed/...",
    "texto": "Explicação da aula...",
    "exercicio": "Exercício sugerido..."
  }
}
```

### Administração

#### GET `/api/admin/users`
Lista todos os usuários. Requer autenticação e permissão de administrador.

**Resposta (200):**
```json
{
  "users": [
    {
      "id": 1,
      "email": "admin@senai.com",
      "name": "Administrador",
      "role": "admin"
    }
  ]
}
```

#### GET `/api/admin/stats`
Retorna estatísticas da plataforma. Requer autenticação e permissão de administrador.

**Resposta (200):**
```json
{
  "stats": {
    "totalUsers": 10,
    "totalAdmins": 1,
    "totalRegularUsers": 9
  }
}
```

## 🎨 Paleta de Cores

A plataforma utiliza uma paleta de cores neutra e profissional:

- **Primária**: `#2563eb` (Azul)
- **Secundária**: `#6b7280` (Cinza)
- **Fundo**: `#f5f5f5` (Cinza claro)
- **Texto**: `#1f2937` (Cinza escuro)
- **Bordas**: `#e5e7eb` (Cinza médio)
- **Navbar**: `#1f2937` (Cinza escuro)

## 🔐 Segurança

### Boas Práticas Implementadas

- Senhas são hasheadas com bcrypt antes do armazenamento
- Tokens JWT com expiração de 7 dias
- Validação de dados de entrada em todas as rotas
- Proteção de rotas sensíveis com middleware de autenticação
- Verificação de permissões para rotas administrativas
- Sanitização de dados para prevenir injeção

### Recomendações para Produção

- Use um banco de dados real (MongoDB, PostgreSQL, etc.)
- Configure HTTPS
- Use variáveis de ambiente para secrets
- Implemente rate limiting
- Adicione logs de segurança
- Configure CORS adequadamente
- Use um JWT_SECRET forte e único

## 🐛 Troubleshooting

### Problema: Erro ao instalar dependências
**Solução**: Certifique-se de ter Node.js versão 14 ou superior instalado.

### Problema: Porta já em uso
**Solução**: Altere a porta no arquivo `.env` do servidor ou pare o processo que está usando a porta.

### Problema: Vídeos do YouTube não carregam
**Solução**: Verifique se os links do YouTube nos arquivos .txt estão corretos e acessíveis.

### Problema: Erro de autenticação
**Solução**: Verifique se o token JWT está sendo enviado corretamente no header Authorization.

## 📝 Notas de Desenvolvimento

- O sistema atual usa armazenamento em memória para usuários. Em produção, substitua por um banco de dados.
- Os arquivos de aula são lidos diretamente do sistema de arquivos. Para melhor performance em produção, considere cache.
- O parser de conteúdo suporta múltiplos formatos de URL do YouTube.

## 👥 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é de uso educacional.

## 📧 Contato

Para dúvidas ou sugestões, entre em contato através do repositório do projeto.

---

**Desenvolvido com ❤️ para educação em programação**


# Trabalho de Conclusão de Curso (TCC)
## Akadox - Repositório Colaborativo Universitário de Cabo Verde (RCUCV)

---

## 📋 Resumo Executivo

O **Akadox** é uma plataforma web colaborativa desenvolvida para conectar estudantes, professores e universidades de Cabo Verde, facilitando a partilha, exploração e validação de trabalhos académicos. A plataforma incorpora um sistema de gamificação com ranking de utilizadores, incentivando a participação ativa e a qualidade do conteúdo partilhado.

---

## 🎯 Objetivos do Projeto

### Objetivo Geral
Criar uma plataforma web moderna e intuitiva que centralize recursos académicos das universidades de Cabo Verde, promovendo a colaboração e o acesso democrático ao conhecimento.

### Objetivos Específicos
- Facilitar a partilha de materiais académicos entre estudantes e professores
- Implementar sistema de validação de conteúdo por professores e universidades
- Criar sistema de gamificação para incentivar contribuições de qualidade
- Desenvolver ranking de utilizadores baseado em participação e qualidade
- Garantir segurança e controlo de acesso através de autenticação robusta
- Proporcionar interface moderna e responsiva inspirada em plataformas populares

---

## 🚀 Stack Tecnológica

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS v4
- **Componentes UI**: shadcn/ui (Radix UI)
- **Ícones**: Lucide React
- **Tipografia**: Montserrat (títulos), Open Sans (corpo de texto)

### Backend
- **Runtime**: Node.js (via Next.js)
- **API**: Next.js API Routes e Server Actions
- **Autenticação**: Supabase Auth (JWT)
- **Base de Dados**: PostgreSQL (via Supabase)
- **ORM**: Supabase Client (SQL direto)

### Infraestrutura
- **Hospedagem**: Vercel
- **Base de Dados**: Supabase
- **Armazenamento de Ficheiros**: Vercel Blob / Supabase Storage
- **Email**: Sistema de notificações por email

### Ferramentas de Desenvolvimento
- **Controlo de Versão**: Git
- **Gestão de Pacotes**: Bun / npm
- **Linting**: ESLint
- **Formatação**: Prettier (implícito)

---

## 👥 Perfis de Utilizador

### 1. Administrador Total
- Controlo completo da plataforma
- Gestão de utilizadores e permissões
- Moderação de conteúdo
- Acesso a analytics e estatísticas do sistema
- Aprovação de contas de Diretores/Universidades

### 2. Diretor/Universidade
- Gestão de cursos da sua universidade
- Validação de uploads de estudantes
- Visualização de estatísticas da universidade
- Aprovação de professores
- Requer aprovação do Administrador para criar conta

### 3. Professor
- Publicação de materiais académicos
- Validação de trabalhos de estudantes
- Comentários e avaliações
- Acesso a recursos da sua área

### 4. Aluno
- Upload de trabalhos e materiais
- Comentários e avaliações
- Sistema de pontos e badges
- Acesso a todos os recursos públicos
- Perfil com histórico de atividades

### 5. Pessoa Comum (Visitante)
- Visualização de conteúdos públicos
- Acesso limitado sem autenticação
- Pode criar conta para acesso completo

---

## 🔐 Sistema de Autenticação

### Páginas de Autenticação

#### Login (`/login`)
- Email e senha
- Botão "Entrar"
- Link "Esqueceu a senha?"
- Link para registo
- Validação de credenciais
- Redirecionamento baseado no tipo de utilizador

#### Registo (`/register`)
Campos comuns:
- Nome completo
- Email
- Senha
- Confirmar senha
- Data de nascimento
- Tipo de utilizador

Campos condicionais (apenas para Alunos):
- Curso
- Universidade
- Ano académico

Campos ocultos para Diretor/Universidade:
- Curso e Ano (não aplicável)

**Sistema de Aprovação**:
- Diretores/Universidades: requerem aprovação manual via email
- Administradores Totais: requerem aprovação manual via email
- Email de aprovação enviado para: ggomes.l21@us.edu.cv

### Fluxo de Autenticação
1. Utilizador preenche formulário de registo
2. Sistema valida dados
3. Se tipo especial (Diretor/Admin): envia email de aprovação
4. Administrador aprova/rejeita via painel admin
5. Utilizador recebe notificação do resultado
6. Após aprovação, pode fazer login normalmente

---

## 🏠 Estrutura da Aplicação

### Página Inicial (`/`)
Design inspirado na Netflix com toque futurista azul/ciano (cores da marca Akadox).

**Elementos principais**:
- Cabeçalho com logo Akadox e navegação
- Hero section com mensagem principal:
  - "Conhecimento Sem Limites"
  - "A plataforma mais avançada para estudantes universitários de Cabo Verde"
- Botões de ação: "Começar Agora" e "Explorar Conteúdo"
- Seções horizontais de conteúdos populares
- Área "Universidades Participantes" com logos e dados
- Sessão "Ranking e Gamificação" com níveis visuais
- Estatísticas globais (Recursos, Estudantes, Universidades, Cursos)
- Footer com links úteis

**Conteúdos Populares**:
- Algoritmos e Estruturas de Dados (Eng. Informática)
- Anatomia Humana Básica (Medicina)
- Direito Constitucional (Direito)
- Microeconomia Avançada (Economia)

### Explorar (`/browse`)
- Barra de pesquisa avançada
- Filtros por curso, disciplina, universidade, ano
- Grid de cards de documentos
- Sistema de paginação
- Botão de notificações funcional
- Ordenação por relevância, data, avaliação

### Detalhes do Documento (`/browse/[id]`)
- Informações completas do documento
- Autor, curso, disciplina, ano
- Avaliação média e número de comentários
- Botão de download
- Seção de comentários
- Documentos relacionados
- Botões de partilha e denúncia

### Upload (`/upload`)
**Formulário de upload**:
- Título do trabalho
- Descrição
- Curso
- Disciplina
- Ano académico
- Upload de ficheiro (PDF, DOC, DOCX)
- Preview do ficheiro
- Feedback ao enviar: "+50 pontos"

**Uploads recentes**:
- Lista dos últimos uploads do utilizador
- Status de validação

### Universidades (`/universidade/[code]`)
- Informações da universidade
- Logo e descrição
- Estatísticas (estudantes, cursos, documentos)
- Filtros específicos
- Lista de trabalhos publicados
- Cards com informações detalhadas

**Exemplo de documento**:
\`\`\`
Introdução à Programação - Apontamentos
Por Prof. Carlos Mendes
Disciplina: Programação
Curso: Engenharia Informática
Ano: 2024
Avaliação: ⭐ 4.8 (156 comentários)
Visualizações: 892
\`\`\`

### Ranking (`/leaderboard`)
- Tabela de classificação de utilizadores
- Nome, universidade, pontos, nível
- Badges visuais coloridas
- Filtros: geral, por universidade, por curso
- Top 3 destacados com design especial
- Paginação

### Perfil (`/profile`)
- Foto do utilizador
- Nome, universidade, curso
- Pontos totais e nível atual
- Barra de progresso para próximo nível
- Histórico de atividades
- Uploads realizados
- Comentários feitos
- Badges conquistadas
- Estatísticas pessoais

### Dashboard (`/dashboard`)
Varia conforme o tipo de utilizador:

**Aluno** (`/dashboard/aluno`):
- Resumo de pontos e nível
- Uploads recentes
- Atividade recente
- Recomendações personalizadas

**Professor** (`/dashboard/professor`):
- Materiais publicados
- Validações pendentes
- Estatísticas de visualizações
- Comentários recebidos

**Administrador** (`/admin`):
- Estatísticas gerais do sistema
- Gestão de utilizadores
- Moderação de conteúdo
- Analytics do sistema
- Aprovações pendentes (Diretores/Admins)

**Diretor/Universidade** (`/university-admin`):
- Gestão de cursos
- Validação de uploads
- Estatísticas da universidade
- Gestão de professores

### Notificações (`/browse` - dropdown)
Sistema de notificações em tempo real:
- Badge com contador de não lidas
- Dropdown com lista de notificações
- Tipos de notificações:
  - Conquistas de badges
  - Novos comentários
  - Validações de uploads
  - Aprovações de conta
  - Menções

**Exemplos**:
- "🎉 Parabéns! Ganhou 50 pontos por enviar um novo trabalho."
- "💬 Ana comentou no seu trabalho de Física Geral."
- "✅ Seu trabalho foi validado por Prof. João Silva."

### Favoritos (`/favoritos`)
- Lista de documentos marcados como favoritos
- Filtros e ordenação
- Remoção de favoritos
- Acesso rápido aos documentos salvos

### Comunidade (`/community`)
- Feed de atividades recentes
- Utilizadores mais ativos
- Discussões em destaque
- Eventos académicos

### Outras Páginas
- `/contact` - Formulário de contacto
- `/help` - Centro de ajuda e FAQ
- `/privacy` - Política de privacidade
- `/terms` - Termos de uso
- `/users` - Diretório de utilizadores

---

## 🎮 Sistema de Gamificação

### Tabela de Pontos

| Ação | Pontos |
|------|--------|
| Upload de trabalho | +50 |
| Comentário útil | +10 |
| Avaliação de trabalho | +5 |
| Validação por professor/universidade | +20 |
| Trabalho com alta avaliação (4.5+) | +30 |
| Primeiro upload do mês | +25 |

### Níveis de Utilizador

| Nível | Pontos Necessários | Cor | Ícone |
|-------|-------------------|-----|-------|
| Bronze | 0 - 100 | Laranja | Trophy |
| Prata | 101 - 500 | Cinza | Shield |
| Ouro | 501 - 1000 | Dourado | Crown |
| Diamante | 1000+ | Ciano | Zap |

### Badges Especiais
- 🏆 Primeiro Upload
- 📚 Bibliófilo (10 uploads)
- 💬 Comentador Ativo (50 comentários)
- ⭐ Avaliador (100 avaliações)
- 👑 Top Contribuidor (Top 10 do ranking)
- 🎓 Mentor (Professor com 20+ validações)

### Progressão Visual
- Barra de progresso animada
- Badges coloridas e animadas
- Efeitos de brilho (glow) para níveis superiores
- Notificações de conquistas
- Perfil público com conquistas

---

## 💾 Estrutura da Base de Dados

### Tabelas Principais

#### `users`
\`\`\`sql
- id (UUID, PK)
- email (TEXT, UNIQUE)
- full_name (TEXT)
- user_type (ENUM: 'aluno', 'professor', 'diretor', 'admin', 'pessoa_comum')
- birth_date (DATE)
- course (TEXT, nullable)
- university (TEXT, nullable)
- academic_year (INTEGER, nullable)
- points (INTEGER, default: 0)
- level (TEXT, default: 'Bronze')
- avatar_url (TEXT, nullable)
- approval_status (ENUM: 'pending', 'approved', 'rejected', default: 'approved')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
\`\`\`

#### `files`
\`\`\`sql
- id (UUID, PK)
- title (TEXT)
- description (TEXT)
- course (TEXT)
- discipline (TEXT)
- academic_year (INTEGER)
- file_url (TEXT)
- file_type (TEXT)
- author_id (UUID, FK -> users)
- university (TEXT)
- views (INTEGER, default: 0)
- downloads (INTEGER, default: 0)
- average_rating (DECIMAL, default: 0)
- validation_status (ENUM: 'pending', 'approved', 'rejected')
- validated_by (UUID, FK -> users, nullable)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
\`\`\`

#### `comments`
\`\`\`sql
- id (UUID, PK)
- file_id (UUID, FK -> files)
- user_id (UUID, FK -> users)
- content (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
\`\`\`

#### `ratings`
\`\`\`sql
- id (UUID, PK)
- file_id (UUID, FK -> files)
- user_id (UUID, FK -> users)
- rating (INTEGER, 1-5)
- created_at (TIMESTAMP)
\`\`\`

#### `notifications`
\`\`\`sql
- id (UUID, PK)
- user_id (UUID, FK -> users)
- type (TEXT)
- title (TEXT)
- message (TEXT)
- read (BOOLEAN, default: false)
- related_id (UUID, nullable)
- created_at (TIMESTAMP)
\`\`\`

#### `favorites`
\`\`\`sql
- id (UUID, PK)
- user_id (UUID, FK -> users)
- file_id (UUID, FK -> files)
- created_at (TIMESTAMP)
\`\`\`

#### `badges`
\`\`\`sql
- id (UUID, PK)
- user_id (UUID, FK -> users)
- badge_type (TEXT)
- earned_at (TIMESTAMP)
\`\`\`

#### `approval_requests`
\`\`\`sql
- id (UUID, PK)
- user_id (UUID, FK -> users)
- requested_role (TEXT)
- status (ENUM: 'pending', 'approved', 'rejected')
- reviewed_by (UUID, FK -> users, nullable)
- created_at (TIMESTAMP)
- reviewed_at (TIMESTAMP, nullable)
\`\`\`

### Relações
- Um utilizador pode ter múltiplos ficheiros (1:N)
- Um ficheiro pode ter múltiplos comentários (1:N)
- Um ficheiro pode ter múltiplas avaliações (1:N)
- Um utilizador pode ter múltiplas notificações (1:N)
- Um utilizador pode ter múltiplos favoritos (1:N)
- Um utilizador pode ter múltiplas badges (1:N)

---

## 📁 Estrutura do Projeto

\`\`\`
akadox/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Grupo de rotas de autenticação
│   │   ├── login/
│   │   │   └── page.tsx         # Página de login
│   │   ├── register/
│   │   │   └── page.tsx         # Página de registo
│   │   └── auth/
│   │       ├── callback/
│   │       │   └── route.ts     # Callback do Supabase Auth
│   │       └── auth-code-error/
│   │           └── page.tsx     # Página de erro de autenticação
│   │
│   ├── admin/                    # Painel de administração
│   │   ├── page.tsx             # Dashboard do admin
│   │   └── loading.tsx          # Loading state
│   │
│   ├── browse/                   # Exploração de conteúdo
│   │   ├── page.tsx             # Lista de documentos
│   │   ├── [id]/
│   │   │   └── page.tsx         # Detalhes do documento
│   │   └── loading.tsx
│   │
│   ├── dashboard/                # Dashboards por tipo de utilizador
│   │   ├── page.tsx             # Dashboard genérico
│   │   ├── aluno/
│   │   │   └── page.tsx         # Dashboard do aluno
│   │   ├── professor/
│   │   │   └── page.tsx         # Dashboard do professor
│   │   └── pessoa-comum/
│   │       └── page.tsx         # Dashboard de visitante
│   │
│   ├── university-admin/         # Painel de diretor/universidade
│   │   ├── page.tsx
│   │   └── loading.tsx
│   │
│   ├── universidade/             # Páginas de universidades
│   │   └── [code]/
│   │       └── page.tsx         # Página específica da universidade
│   │
│   ├── upload/                   # Upload de documentos
│   │   └── page.tsx
│   │
│   ├── leaderboard/              # Ranking de utilizadores
│   │   └── page.tsx
│   │
│   ├── profile/                  # Perfil do utilizador
│   │   └── page.tsx
│   │
│   ├── favoritos/                # Favoritos do utilizador
│   │   └── page.tsx
│   │
│   ├── community/                # Página da comunidade
│   │   └── page.tsx
│   │
│   ├── users/                    # Diretório de utilizadores
│   │   └── page.tsx
│   │
│   ├── contact/                  # Contacto
│   │   └── page.tsx
│   │
│   ├── help/                     # Centro de ajuda
│   │   └── page.tsx
│   │
│   ├── privacy/                  # Política de privacidade
│   │   └── page.tsx
│   │
│   ├── terms/                    # Termos de uso
│   │   └── page.tsx
│   │
│   ├── layout.tsx                # Layout raiz da aplicação
│   ├── page.tsx                  # Página inicial
│   ├── globals.css               # Estilos globais
│   └── loading.tsx               # Loading state global
│
├── components/                   # Componentes React
│   ├── admin/                    # Componentes do admin
│   │   ├── admin-stats.tsx
│   │   ├── content-moderation.tsx
│   │   ├── pending-approvals.tsx
│   │   ├── system-analytics.tsx
│   │   └── user-management.tsx
│   │
│   ├── auth/                     # Componentes de autenticação
│   │   ├── login-form.tsx
│   │   └── register-form.tsx
│   │
│   ├── browse/                   # Componentes de exploração
│   │   ├── comments-section.tsx
│   │   ├── file-card.tsx
│   │   ├── file-detail.tsx
│   │   ├── file-grid.tsx
│   │   ├── rating-section.tsx
│   │   ├── related-files.tsx
│   │   ├── search-filters.tsx
│   │   └── search-suggestions.tsx
│   │
│   ├── leaderboard/              # Componentes de ranking
│   │   ├── leaderboard-filters.tsx
│   │   ├── leaderboard-table.tsx
│   │   └── top-contributors.tsx
│   │
│   ├── notifications/            # Sistema de notificações
│   │   └── notifications-dropdown.tsx
│   │
│   ├── profile/                  # Componentes de perfil
│   │   ├── achievement-grid.tsx
│   │   ├── profile-header.tsx
│   │   ├── profile-stats.tsx
│   │   ├── recent-activity.tsx
│   │   └── user-files.tsx
│   │
│   ├── upload/                   # Componentes de upload
│   │   ├── recent-uploads.tsx
│   │   └── upload-form.tsx
│   │
│   ├── ui/                       # Componentes UI (shadcn/ui)
│   │   ├── accordion.tsx
│   │   ├── alert-dialog.tsx
│   │   ├── alert.tsx
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── logo.tsx             # Componente do logo Akadox
│   │   ├── select.tsx
│   │   ├── table.tsx
│   │   ├── tabs.tsx
│   │   ├── textarea.tsx
│   │   └── ... (outros componentes UI)
│   │
│   ├── report-button.tsx         # Botão de denúncia
│   ├── share-modal.tsx           # Modal de partilha
│   └── theme-provider.tsx        # Provider de tema
│
├── lib/                          # Bibliotecas e utilitários
│   ├── actions/                  # Server Actions
│   │   ├── admin.ts             # Ações de administração
│   │   └── auth.ts              # Ações de autenticação
│   │
│   ├── supabase/                 # Configuração Supabase
│   │   ├── client.ts            # Cliente browser
│   │   └── server.ts            # Cliente servidor
│   │
│   ├── utils/                    # Utilitários
│   │   └── tokens.ts            # Gestão de tokens
│   │
│   ├── email.tsx                 # Sistema de emails
│   └── utils.ts                  # Utilitários gerais
│
├── hooks/                        # React Hooks customizados
│   ├── use-mobile.ts            # Hook para detecção mobile
│   └── use-toast.ts             # Hook para toasts
│
├── public/                       # Ficheiros estáticos
│   ├── akadox-logo.png          # Logo da aplicação
│   ├── akadox-background.png    # Background
│   └── ... (imagens de exemplo)
│
├── scripts/                      # Scripts SQL
│   ├── 01-create-tables.sql     # Criação de tabelas
│   ├── 02-insert-initial-data.sql
│   ├── 03-approval-system-migration.sql
│   └── 04-notifications-system.sql
│
├── middleware.ts                 # Middleware do Next.js
├── next.config.mjs              # Configuração do Next.js
├── package.json                 # Dependências
├── tsconfig.json                # Configuração TypeScript
└── README.md                    # Documentação

\`\`\`

### Explicação da Estrutura

#### `/app` - Diretório de Rotas
O Next.js 14 usa o App Router, onde cada pasta representa uma rota. Ficheiros especiais:
- `page.tsx` - Componente da página
- `layout.tsx` - Layout partilhado
- `loading.tsx` - Estado de carregamento
- `route.ts` - API Route

#### `/components` - Componentes Reutilizáveis
Organizados por funcionalidade:
- **admin/** - Gestão administrativa
- **auth/** - Autenticação e registo
- **browse/** - Exploração de conteúdo
- **ui/** - Componentes de interface (shadcn/ui)

#### `/lib` - Lógica de Negócio
- **actions/** - Server Actions do Next.js
- **supabase/** - Configuração da base de dados
- **utils/** - Funções utilitárias

#### `/scripts` - Migrações SQL
Scripts para configuração da base de dados, executados sequencialmente.

#### `/public` - Recursos Estáticos
Imagens, logos e outros ficheiros acessíveis publicamente.

---

## 🎨 Design System

### Paleta de Cores

#### Cores Principais
- **Background**: `#0f1419` (Azul escuro profundo)
- **Foreground**: `#ffffff` (Branco)
- **Primary**: `#00d4ff` (Ciano Akadox)
- **Secondary**: `#1e3a5f` (Azul médio)
- **Accent**: `#00e6ff` (Ciano brilhante)

#### Cores de Conteúdo (Charts)
- **Chart 1**: `#ff6b35` (Laranja - para cards de conteúdo)
- **Chart 2**: `#00d4ff` (Ciano)
- **Chart 3**: `#8b5cf6` (Roxo)
- **Chart 4**: `#10b981` (Verde)
- **Chart 5**: `#f59e0b` (Âmbar)

#### Cores de Estado
- **Muted**: `#2a3441` (Cinza azulado)
- **Border**: `#334155` (Cinza escuro)
- **Destructive**: `#ef4444` (Vermelho)

### Tipografia
- **Títulos**: Montserrat (weights: 400, 600, 700, 900)
- **Corpo**: Open Sans (weights: 400, 500, 600)
- **Monospace**: Courier New, Monaco

### Efeitos Visuais

#### Animações CSS
\`\`\`css
/* Brilho Akadox */
.akadox-glow {
  animation: akadox-glow 3s ease-in-out infinite;
}

/* Gradiente animado */
.akadox-gradient {
  background: linear-gradient(135deg, #0f1419 0%, #00d4ff 50%, #1a2332 100%);
  background-size: 200% 200%;
  animation: gradient-shift 4s ease infinite;
}

/* Texto com gradiente */
.akadox-text {
  background: linear-gradient(45deg, #00d4ff, #ffffff, #00e6ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Cards com hover */
.akadox-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 30px rgba(0, 212, 255, 0.2);
}
\`\`\`

#### Partículas Flutuantes
Efeito de partículas ciano flutuando no background para criar atmosfera futurista.

### Componentes de Design

#### Cards
- Background semi-transparente
- Borda com cor primária
- Efeito hover com elevação
- Transições suaves

#### Botões
- Primário: Background ciano com glow
- Secundário: Outline com hover
- Ghost: Transparente com hover

#### Badges
- Coloridas por nível
- Ícones integrados
- Animações de conquista

---

## ⚙️ Funcionalidades Técnicas

### Autenticação e Autorização
- JWT via Supabase Auth
- Row Level Security (RLS) no PostgreSQL
- Middleware para proteção de rotas
- Refresh token automático
- Sessão persistente

### Upload de Ficheiros
- Suporte para PDF, DOC, DOCX
- Validação de tipo e tamanho
- Preview antes do upload
- Armazenamento seguro
- URLs assinadas para download

### Sistema de Pesquisa
- Pesquisa full-text
- Filtros múltiplos (curso, disciplina, universidade, ano)
- Ordenação por relevância, data, avaliação
- Sugestões de pesquisa
- Histórico de pesquisas

### Sistema de Notificações
- Notificações em tempo real
- Badge com contador
- Dropdown com lista
- Marcar como lida
- Tipos variados de notificações

### Sistema de Comentários
- Comentários aninhados
- Edição e eliminação
- Moderação por admins
- Notificações de respostas

### Sistema de Avaliações
- Avaliação de 1 a 5 estrelas
- Média calculada automaticamente
- Uma avaliação por utilizador por documento
- Atualização em tempo real

### Analytics
- Visualizações de documentos
- Downloads
- Utilizadores ativos
- Estatísticas por universidade
- Gráficos interativos (Recharts)

---

## 🔒 Segurança

### Medidas Implementadas
- Autenticação JWT
- Row Level Security (RLS)
- Validação de inputs (Zod)
- Sanitização de dados
- HTTPS obrigatório
- Rate limiting
- CORS configurado
- SQL injection prevention
- XSS protection

### Políticas RLS (Row Level Security)
\`\`\`sql
-- Exemplo: Utilizadores só podem editar seus próprios ficheiros
CREATE POLICY "Users can update own files"
ON files FOR UPDATE
USING (auth.uid() = author_id);

-- Exemplo: Apenas admins podem eliminar utilizadores
CREATE POLICY "Only admins can delete users"
ON users FOR DELETE
USING (
  EXISTS (
    SELECT 1 FROM users
    WHERE id = auth.uid()
    AND user_type = 'admin'
  )
);
\`\`\`

---

## 📊 Fluxos de Trabalho

### Fluxo de Upload de Documento
1. Aluno acede à página `/upload`
2. Preenche formulário com informações
3. Seleciona ficheiro (validação de tipo/tamanho)
4. Submete formulário
5. Sistema valida dados
6. Ficheiro é enviado para storage
7. Registo criado na base de dados
8. Aluno ganha 50 pontos
9. Notificação de sucesso
10. Documento fica pendente de validação

### Fluxo de Validação de Documento
1. Professor/Diretor acede ao dashboard
2. Visualiza documentos pendentes
3. Revê documento
4. Aprova ou rejeita
5. Sistema atualiza status
6. Autor recebe notificação
7. Se aprovado: autor ganha 20 pontos adicionais
8. Documento torna-se público

### Fluxo de Aprovação de Conta Especial
1. Utilizador regista-se como Diretor/Admin
2. Sistema cria conta com status "pending"
3. Email enviado para ggomes.l21@us.edu.cv
4. Admin acede ao painel `/admin`
5. Visualiza aprovações pendentes
6. Revê informações do utilizador
7. Aprova ou rejeita
8. Sistema atualiza status da conta
9. Utilizador recebe email de notificação
10. Se aprovado: pode fazer login

---

## 🚀 Deployment e Infraestrutura

### Ambiente de Produção
- **Hospedagem**: Vercel (Edge Network)
- **Base de Dados**: Supabase (PostgreSQL)
- **CDN**: Vercel Edge Network
- **SSL**: Automático via Vercel

### Variáveis de Ambiente
\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Site
NEXT_PUBLIC_SITE_URL=

# Email (Resend)
RESEND_API_KEY=

# Supabase Redirect (Dev)
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=
\`\`\`

### Performance
- Server-Side Rendering (SSR)
- Static Site Generation (SSG) onde aplicável
- Image Optimization automática
- Code Splitting
- Lazy Loading de componentes
- Caching agressivo

---

## 📈 Métricas de Sucesso

### KPIs (Key Performance Indicators)
- Número de utilizadores registados
- Número de documentos partilhados
- Taxa de validação de documentos
- Engagement (comentários, avaliações)
- Tempo médio na plataforma
- Taxa de retorno de utilizadores
- Documentos mais visualizados
- Universidades mais ativas

### Analytics Implementados
- Google Analytics (opcional)
- Vercel Analytics
- Métricas customizadas no dashboard admin

---

## 🔮 Funcionalidades Futuras

### Fase 2
- Sistema de mensagens privadas
- Grupos de estudo
- Calendário académico integrado
- Sistema de eventos
- Integração com Google Drive/OneDrive
- App mobile (React Native)

### Fase 3
- IA para recomendações personalizadas
- Deteção de plágio
- Transcrição automática de vídeos
- Tradução automática de documentos
- Sistema de mentoria
- Marketplace de tutoriais

---

## 📚 Referências Técnicas

### Documentação Oficial
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

### Bibliotecas Utilizadas
- **@supabase/ssr**: ^0.7.0
- **@supabase/supabase-js**: ^2.58.0
- **next**: 14.2.16
- **react**: 18.3.1
- **tailwindcss**: 4.1.13
- **lucide-react**: ^0.454.0
- **recharts**: ^2.15.4
- **zod**: ^3.25.67

---

## 👨‍💻 Informações do Projeto

### Autor
**Nome**: [Seu Nome]
**Email**: ggomes.l21@us.edu.cv
**Universidade**: Universidade de Santiago
**Curso**: [Seu Curso]
**Ano**: 2025

### Orientador
**Nome**: [Nome do Orientador]
**Departamento**: [Departamento]

### Instituição
**Universidade de Santiago**
Cabo Verde

---

## 📝 Conclusão

O **Akadox** representa uma solução moderna e completa para a centralização e partilha de conhecimento académico em Cabo Verde. Através de uma interface intuitiva, sistema de gamificação envolvente e tecnologias web de ponta, a plataforma promove a colaboração entre estudantes, professores e universidades.

A implementação com Next.js 14, TypeScript e Supabase garante performance, segurança e escalabilidade, enquanto o design inspirado em plataformas populares assegura uma experiência de utilizador familiar e agradável.

O sistema de aprovação para contas especiais, o ranking de utilizadores e as badges de conquistas incentivam a participação ativa e a qualidade do conteúdo partilhado, criando uma comunidade académica vibrante e colaborativa.

---

## 📄 Licença

Este projeto foi desenvolvido como Trabalho de Conclusão de Curso (TCC) e está sujeito às políticas da Universidade de Santiago.

---

**Data de Conclusão**: Janeiro 2025
**Versão do Documento**: 1.0
**Status**: Completo e em Produção

---

*Akadox - Conhecimento Sem Limites* 🚀

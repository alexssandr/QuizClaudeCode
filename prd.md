# PRD — Claude Code Quiz

## Visão Geral

Sistema de quiz interativo sobre Claude Code, projetado para desenvolvedores de todos os níveis. O objetivo é testar e aprofundar o conhecimento sobre o Claude Code CLI, seus recursos, automações e integrações, de forma gamificada e acessível.

---

## Objetivos do Produto

- Tornar o aprendizado sobre Claude Code engajante e mensurável
- Cobrir os principais pilares do Claude Code: CLI, Hooks, MCP Servers e Agent SDK
- Permitir que qualquer desenvolvedor (iniciante a avançado) encontre valor no quiz
- Funcionar de forma 100% client-side, sem backend ou infraestrutura externa

---

## Público-Alvo

| Perfil | Descrição |
|---|---|
| Iniciante | Nunca ou raramente usou Claude Code, quer aprender o básico |
| Intermediário | Usa Claude Code no dia a dia, quer descobrir features avançadas |
| Avançado | Power user, quer validar domínio sobre MCP, SDK e automação |

O quiz deve atender a todos os perfis simultaneamente via sistema de níveis de dificuldade.

---

## Stack Técnica

| Camada | Tecnologia |
|---|---|
| Framework | Next.js (App Router) |
| Estilização | Tailwind CSS |
| Linguagem | TypeScript |
| Persistência | localStorage (browser) |
| Banco de questões | Arquivo JSON estático no repositório |
| Deploy | Vercel (recomendado) |

Sem backend. Sem banco de dados externo. Sem autenticação OAuth.

---

## Funcionalidades — MVP

### 1. Onboarding / Entrada
- Tela inicial com nome do quiz, breve descrição e campo para o usuário digitar um **apelido (nickname)**
- Nickname armazenado no localStorage para persistência entre sessões
- Seleção de **categoria** e **nível de dificuldade** antes de iniciar

### 2. Categorias de Perguntas

| Categoria | Slug | Descrição |
|---|---|---|
| CLI e Comandos | `cli` | Uso do terminal, flags, atalhos de teclado, comandos do Claude Code |
| Hooks e Automação | `hooks` | Configuração de hooks, eventos e workflows automatizados |
| MCP Servers | `mcp` | Model Context Protocol: o que é, como configurar e usar |
| Agentes e SDK | `sdk` | Claude Agent SDK, sub-agentes, orquestração e casos avançados |

### 3. Níveis de Dificuldade

| Nível | Descrição | Questões por sessão |
|---|---|---|
| Básico | Conceitos fundamentais e uso cotidiano | 10 |
| Intermediário | Configurações, customizações e integrações | 10 |
| Avançado | Casos de uso complexos, SDK, MCP avançado | 10 |

### 4. Sessão de Quiz (Gameplay)

- **Formato**: Questões sequenciais, uma por vez
- **Tipos de questão**: Múltipla escolha (4 opções), apenas uma correta
- **Timer**: 30 segundos por questão (configurável no JSON)
  - Barra de progresso visual decrescente
  - Resposta automática como "sem resposta" ao esgotar o tempo
- **Feedback imediato**: Após cada resposta, exibir:
  - Indicação de acerto ou erro (cor + ícone)
  - **Explicação detalhada** da resposta correta
  - Link para documentação oficial quando aplicável
- **Pontuação**: Base de 100 pontos por questão correta, com bônus de velocidade proporcional ao tempo restante
- **Progresso**: Barra de progresso indicando questão atual / total

### 5. Tela de Resultado

- Score final com pontuação e porcentagem de acertos
- Breakdown por categoria (quando quiz misto)
- Botões: "Tentar Novamente", "Escolher outra categoria", "Ver Ranking"

### 6. Ranking / Leaderboard

- Ranking global por categoria e por nível (armazenado no localStorage)
- Exibe: posição, nickname, score, data e nível da sessão
- Persiste os top 20 scores por categoria/nível
- Destaque visual para o score do usuário atual

### 7. Progresso Salvo

- Sessão em andamento salva automaticamente no localStorage
- Ao retornar, oferecer opção de continuar a sessão anterior ou iniciar nova
- Histórico de sessões concluídas (últimas 10) visível no perfil

---

## Estrutura de Dados

### Arquivo de Questões (`/data/questions.json`)

```json
{
  "questions": [
    {
      "id": "cli-001",
      "category": "cli",
      "level": "basic",
      "question": "Qual comando inicia o Claude Code no modo interativo?",
      "options": [
        "claude start",
        "claude",
        "claude --interactive",
        "claude run"
      ],
      "correctIndex": 1,
      "explanation": "O comando `claude` sem argumentos inicia o Claude Code no modo REPL interativo, permitindo conversar e executar tarefas diretamente no terminal.",
      "docUrl": "https://docs.anthropic.com/claude-code",
      "timeLimit": 30
    }
  ]
}
```

### Estado no localStorage

```
quiz_nickname          → string
quiz_leaderboard       → JSON (array de scores por categoria/nível)
quiz_session_current   → JSON (sessão em andamento)
quiz_history           → JSON (array das últimas 10 sessões)
```

---

## Estrutura de Páginas (Next.js App Router)

```
app/
├── page.tsx                  # Tela inicial / onboarding
├── quiz/
│   ├── page.tsx              # Seleção de categoria e nível
│   ├── [sessionId]/
│   │   └── page.tsx          # Gameplay (questão ativa)
│   └── result/
│       └── page.tsx          # Resultado da sessão
├── ranking/
│   └── page.tsx              # Leaderboard global
└── layout.tsx                # Layout base com header
```

---

## Requisitos Não-Funcionais

| Requisito | Meta |
|---|---|
| Performance | First Load JS < 150kb, LCP < 1.5s |
| Acessibilidade | WCAG 2.1 AA — teclado navegável, contraste adequado |
| Responsividade | Mobile-first, funcional em telas ≥ 320px |
| Offline | Funcional offline após primeiro carregamento (PWA opcional) |
| Manutenibilidade | Adicionar novas questões apenas editando o JSON |

---

## Fora do Escopo (MVP)

- Autenticação / login real
- Backend ou banco de dados externo
- Modo multiplayer / batalha em tempo real
- Editor de questões via UI
- Integração com a API do Claude para gerar questões dinamicamente
- Internacionalização (i18n)

---

## Critérios de Aceitação do MVP

- [ ] Usuário consegue digitar nickname e iniciar quiz em < 30 segundos
- [ ] Timer visual funciona e encerra a questão ao zerar
- [ ] Feedback e explicação aparecem após cada resposta
- [ ] Score é calculado corretamente com bônus de velocidade
- [ ] Ranking persiste entre sessões via localStorage
- [ ] Sessão interrompida pode ser retomada
- [ ] Funciona corretamente em Chrome, Firefox e Safari (desktop e mobile)
- [ ] Nenhuma chamada de rede necessária após carregamento inicial da página

---

## Banco de Questões — Meta de Conteúdo

| Categoria | Básico | Intermediário | Avançado | Total |
|---|---|---|---|---|
| CLI e Comandos | 15 | 10 | 8 | 33 |
| Hooks e Automação | 10 | 12 | 8 | 30 |
| MCP Servers | 8 | 12 | 10 | 30 |
| Agentes e SDK | 5 | 10 | 15 | 30 |
| **Total** | **38** | **44** | **41** | **123** |

---

## Próximos Passos

1. Configurar repositório Next.js com Tailwind e TypeScript
2. Criar estrutura de arquivos conforme App Router acima
3. Montar banco inicial de questões no JSON (mínimo 10 por categoria/nível)
4. Implementar fluxo de gameplay (timer + feedback + score)
5. Implementar localStorage (sessão, ranking, histórico)
6. Implementar telas: onboarding → seleção → quiz → resultado → ranking
7. Testes de usabilidade e ajuste de UX
8. Deploy na Vercel

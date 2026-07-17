# Barros — Landing Page de Vendas (Treinamento Conteúdo Vendedor)

Página de vendas em React para o infoproduto "Treinamento Conteúdo Vendedor", de Cauã Barros (Barros Agency), com checkout via Kiwify.

## O que é

Este repositório contém uma landing page de página única (single page) desenvolvida para divulgar e vender um treinamento sobre criação de conteúdo estratégico e vendas orgânicas pelo Instagram. A página apresenta o público-alvo do curso, a apresentação do criador, provas sociais (prints de resultados de alunos), os módulos do treinamento, bônus inclusos e uma seção de oferta com link direto de pagamento (Kiwify). É um projeto completo e funcional, gerado inicialmente na plataforma [Lovable](https://lovable.dev) e hospedado na Vercel.

Este projeto parece ser uma versão anterior de outro repositório relacionado do mesmo cliente — o conteúdo e a estrutura aqui são mais simples/antigos em comparação a uma versão mais recente encontrada em outro repositório.

## Stack

- **React 18** + **TypeScript**
- **Vite** (build e dev server, com `@vitejs/plugin-react-swc`)
- **Tailwind CSS** + **shadcn/ui** (componentes baseados em Radix UI)
- **React Router DOM** (roteamento)
- **TanStack Query** (`@tanstack/react-query`)
- **React Hook Form** + **Zod** (validação de formulários, embora não usados na página atual)
- **Vitest** + **Testing Library** (testes)
- Deploy configurado para **Vercel** (`vercel.json` com rewrite de SPA)

## Estrutura

- `src/pages/Index.tsx` — página única com todas as seções (hero, público-alvo, sobre o criador, provas sociais, módulos, oferta e rodapé)
- `src/pages/NotFound.tsx` — página 404
- `src/components/ui` — componentes de UI do shadcn/ui
- `src/assets` — imagens do banner, módulos e provas sociais
- `src/test` — configuração e exemplo de teste com Vitest

## Como rodar localmente

```bash
# instalar dependências
npm install

# rodar em modo desenvolvimento
npm run dev

# build de produção
npm run build

# rodar testes
npm run test
```

## Observações

- Não há backend/API neste repositório — é uma página estática de marketing/vendas.
- O link de pagamento aponta para o Kiwify e é específico do cliente/produto original.

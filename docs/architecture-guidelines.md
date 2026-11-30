# Diretrizes Arquiteturais & Critérios de Excelência: Landing Page Dra. Katiane Vieira Da Silva

**Autor:** Tech Lead & Software Architect  
**Data:** 30/11/2026  
**Status:** Aprovado para Execução pelo Squad  

---

## 1. Diagnóstico Arquitetural & Feedback de UX/UI
Após as primeiras iterações no Hero, o layout necessita de um salto qualitativo para refletir a autoridade e sofisticação de escritórios boutique renomados (como Mattos Filho, Pinheiro Neto e boutiques internacionais de White-Collar/Private Wealth).

### Pontos Críticos Mapeados:
1. **Hierarquia Visual e Tipografia:**
   - O uso de fontes serifadas deve ser cirúrgico: títulos de impacto em *Cormorant Garamond* com kerning aberto e sutileza nas espessuras (`font-normal` e `italic`), contrastando com corpo de texto técnico e limpo em *Plus Jakarta Sans*.
2. **Glassmorphism & Microinterações:**
   - Substituição de fundos sólidos chapados por cartões com blur sutil (`backdrop-blur-md`), bordas refinadas de 1px em dourado escurecido (`rgba(197, 168, 128, 0.15)`) e elevações suaves ao pairar (`hover:-translate-y-1`).
3. **Formulário de Captação e Validação de Leads:**
   - Integração com feedback visual dinâmico, máscara de telefone/WhatsApp e opção direta de envio via WhatsApp com mensagem pré-formatada.
4. **Desempenho & Acessibilidade (WCAG 2.1 AA):**
   - Garantia de contraste superior a 4.5:1 nos textos dourados e cinzas contra o fundo azul petróleo profundo (`#070B14`).
   - Tags semânticas adequadas (`<main>`, `<article>`, `<header>`, `aria-expanded` no menu mobile).

---

## 2. Divisão de Responsabilidades por Especialista

```mermaid
flowchart TD
    subgraph TL [Tech Lead & Arquitetura]
        A1[Governança de Design Tokens & Componentização]
        A2[Contratos de Dados em src/data.ts]
    end

    subgraph FE [Frontend Dev]
        B1[Redesign Integral de Seções: Atuação, Método, Depoimentos]
        B2[Refinamento de Microinterações, Glassmorphism & Hover States]
        B3[Ajuste Fino de Responsividade Mobile/Tablet]
    end

    subgraph QA [QA Engineer]
        C1[Testes de Regressão Visual nas Viewports 375px, 768px, 1440px]
        C2[Auditoria Automatizada de Acessibilidade com axe-core]
        C3[Validação Funcional do Formulário e Links de WhatsApp]
    end

    subgraph DO [DevOps Engineer]
        D1[Monitoramento do Pipeline Vercel & Cache de Assets]
        D2[Otimização de Headers de Segurança e Compressão]
    end

    TL --> FE
    FE --> QA
    FE --> DO
```

---

## 3. Critérios de Aceite para a Próxima Entrega
- [ ] **Zero Quebras Visuais:** Nenhuma sobreposição de elementos ou cortes em telas de 360px a 4K.
- [ ] **Lighthouse Score:** Mínimo de 95 em Performance, Acessibilidade e Melhores Práticas.
- [ ] **Build Estrito:** Compilação TypeScript (`tsc -b`) e Vite sem warnings.

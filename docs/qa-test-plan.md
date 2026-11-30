# Plano de Garantia de Qualidade e Critérios de Aceite (QA)
**Projeto:** Landing Page Dra. Katiane Vieira Da Silva  
**Responsável:** QA Engineer (Soft Labs)  
**Data:** 30/11/2026  
**Status:** Em execução  

---

## 1. Escopo de Validação e Critérios de Aceite (DoD)

### 1.1 Responsividade & Layout (Cross-Viewport)
- [ ] **Mobile (375px - 414px):**
  - Zero overflow horizontal (`scrollWidth === clientWidth`).
  - Menu hambúrguer funcional, com contraste e touch targets mínimos de 44x44px.
  - O selo flutuante e o monograma/foto no Hero não devem colidir ou ocultar tipografia de apresentação.
  - Espaçamentos verticais equilibrados sem rolagem excessiva.
- [ ] **Tablet (768px - 820px):**
  - Grid de 2 colunas fluido para as Áreas de Atuação e Metodologia.
- [ ] **Desktop (1024px - 1440px):**
  - Layout refinado estilo escritório boutique de alto padrão com alinhamento preciso e microinterações de hover.

### 1.2 Formulário e Conversão
- [ ] Validação de campos obrigatórios (Nome, Telefone/WhatsApp, Mensagem).
- [ ] Máscara dinâmica de telefone e sanitização de dados.
- [ ] Redirecionamento/integração via link direto WhatsApp (`https://wa.me/...`) com mensagem codificada em URI.

### 1.3 Acessibilidade (WCAG 2.1 AA)
- [ ] Contraste de cor mínimo de 4.5:1 para texto normal e 3:1 para títulos grandes contra fundo `#070B14`.
- [ ] Semântica HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`).
- [ ] Atributos `aria-label` e `aria-expanded` para botões interativos e modais/menus.

---

## 2. Matriz de Cenários de Testes Automatizados

| ID | Cenário | Tipo | Viewport | Critério de Sucesso |
|---|---|---|---|---|
| TC-01 | Renderização do Hero e Monograma sem colisão | Visual / DOM | 375px, 1440px | Elementos sem sobreposição de z-index |
| TC-02 | Verificação de Overflow Horizontal | Layout | 360px, 375px, 768px, 1440px | `document.body.scrollWidth <= window.innerWidth` |
| TC-03 | Submissão do formulário de contato | Funcional | Todas | Validação de campos e link WhatsApp gerado |
| TC-04 | Navegação por âncoras | Funcional | Todas | Rolagem suave até as respectivas seções |

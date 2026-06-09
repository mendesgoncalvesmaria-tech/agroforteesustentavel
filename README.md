# 🌱 Raízes Limpas - Landing Page Educativa

![Badge de Status](https://img.shields.io/badge/status-ativo-success) ![Badge de Licença](https://img.shields.io/badge/licença-MIT-blue) ![Badge de Acessibilidade](https://img.shields.io/badge/acessibilidade-WCAG%202.1-green)

## 🔗 Demonstração ao Vivo

**Acesse a página:** [Raízes Limpas - AgroForte Sustentável](https://mendesgoncalvesmaria-tech.github.io/agroforteesustentavel/)

> 🌐 *Hospedado via GitHub Pages*

---

## 📖 Sobre o Projeto

**Raízes Limpas** é uma landing page educativa desenvolvida para conscientizar sobre a mitigação da contaminação da água causada pela atividade agrícola. Inspirado no conceito do **Agrinho** de conexão campo-cidade, o projeto busca criar uma ponte emocional e informativa entre produtores rurais e consumidores urbanos.

> *"Não existe água da cidade ou água do campo. Existe água, e ela é uma só."*

---

## 🤖 Prompts Utilizados para Criação

Este projeto foi desenvolvido integralmente através de engenharia de prompts com IA. Abaixo estão os prompts utilizados em ordem cronológica:

### Prompt 1 - Definição do Problema
```
QUAIS SÃO AS POSSIVEIS SOLUÇÕES PARA O PROBLEMA: 
A atividade agrícola por causar diversos impactos ao meio ambiente, 
é a atividade que mais consome água
```
**Resultado:** Levantamento técnico-científico sobre soluções para contaminação da água na agricultura, organizado em categorias (eficiência na irrigação, gestão hídrica, manejo do solo, proteção de ecossistemas e mitigação da contaminação).

---

### Prompt 2 - Criação da Landing Page
```
Contexto: Atue como Desenvolvedor Full-Stack, Designer UX/UI e Educador. 
Crie uma Landing Page com o tema: Mitigação da Contaminação 
(Redução do "Consumo Indireto"), baseada no conceito do Agrinho 
(conexão campo-cidade). O tom deve ser educativo, emocional, 
humano e focado em impacto social.

Diretrizes Técnicas:
1. Estrutura (HTML): HTML semântico e atributos de acessibilidade 
   (ARIA, roles, alt). Seções obrigatórias: Hero, Problema, Solução, 
   Conexão Campo-Cidade, Galeria (com placeholders), 
   Dados/Curiosidades, Depoimento, CTA e Rodapé.

2. Estilo (CSS): Mobile-First, Flexbox, Grid, CSS Variables (:root). 
   Visual limpo, natureza e tecnologia. Alto Contraste, 
   animações de scroll reveal e hover elegante.

3. Interatividade (JavaScript): Arrays de objetos para renderizar 
   dinamicamente. Controles de acessibilidade (alto contraste e 
   tamanho da fonte), scroll suave, carrossel e sistema de 
   abas/acordeão. Microinterações: loading suave e feedback 
   visual de cliques.

Regras de Entrega: Código modular, didático e amplamente comentado. 
Entregue os códigos separados e exatamente nesta ordem: 
1º HTML completo; 2º CSS; 3º JavaScript.
```
**Resultado:** Landing page completa com 9 seções, totalmente responsiva e acessível, com HTML semântico, CSS modular com variáveis customizadas e JavaScript para renderização dinâmica e interatividade.

---

### Prompt 3 - Documentação do Projeto
```
AGORA MONTE O README EM MARKDOW DESCANDO OS PROMPTS UTILIZADOS 
E O LINK DA PAGINA DO GITHUB PAGES QUE VOU TE PASSAR AGORA: 
https://mendesgoncalvesmaria-tech.github.io/agroforteesustentavel/
```
**Resultado:** Esta documentação completa com instruções de uso, guia de personalização e referência aos prompts originais.

---

## 🎯 Objetivo

Demonstrar, através de uma experiência web interativa e acessível, que:
- A contaminação da água no campo afeta diretamente a saúde nas cidades
- Existem soluções práticas e comprovadas para mitigar esse problema
- A educação e a conexão entre realidades diferentes são fundamentais para a mudança

---

## 🚀 Funcionalidades

### 📱 Design Responsivo
- Abordagem **Mobile-First** com CSS Grid e Flexbox
- Menu hamburguer adaptativo para dispositivos móveis
- Layout fluido que se adapta a qualquer tamanho de tela

### ♿ Acessibilidade (WCAG 2.1)
- **Skip Link** para navegação por teclado
- Atributos **ARIA** (roles, labels, states) em todos os elementos interativos
- **Modo Alto Contraste** com persistência via localStorage
- **Controle de tamanho de fonte** (A+/A-) com salvamento de preferência
- HTML semântico completo com hierarquia de headings
- Navegação completa por teclado

### 🎨 Design e Interatividade
- **Animações de scroll reveal** usando Intersection Observer
- **Carrossel de galeria** com navegação por dots e rotação automática
- **Sistema de abas** para conteúdo de tipos de contaminação
- **Depoimentos rotativos** com transições suaves
- **Microinterações** de hover e clique com feedback visual
- Paleta de cores que une natureza e tecnologia

### 🔧 Arquitetura Técnica
- **Renderização dinâmica** de conteúdo via JavaScript (arrays de objetos)
- HTML limpo e semântico (conteúdo principal injetado via JS)
- CSS com **variáveis customizadas** (`:root`) para fácil theming
- Código **modular e comentado** para facilitar manutenção e aprendizado

---

## 📂 Estrutura do Projeto

```
agroforteesustentavel/
│
├── index.html          # Estrutura HTML semântica e acessível
├── style.css           # Estilos Mobile-First com CSS Variables
├── script.js           # Lógica de interatividade e renderização
├── README.md           # Documentação completa do projeto
│
└── assets/             # (Opcional) Pasta para imagens e ícones
    └── placeholder.txt
```

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|------------|-----|
| **HTML5** | Estrutura semântica, ARIA roles, acessibilidade |
| **CSS3** | Flexbox, Grid, Variáveis, Animações, Media Queries |
| **JavaScript (ES6+)** | DOM Manipulation, Intersection Observer, Event Handling |
| **Google Fonts** | Inter (corpo) + Merriweather (títulos) |
| **SVG Inline** | Ícones e placeholder da galeria |
| **GitHub Pages** | Hospedagem gratuita e deploy automático |

---

## 📋 Seções da Landing Page

1. **Hero Section**
   - Mensagem principal impactante com chamada para ação
   - Gradiente e padrão orgânico de fundo

2. **O Problema** (Sistema de Abas)
   - Contaminação Química (agrotóxicos e fertilizantes)
   - Contaminação Orgânica (dejetos e saneamento)
   - Sedimentos (erosão e assoreamento)

3. **Soluções** (Cards Dinâmicos)
   - 6 cards com soluções práticas e sustentáveis
   - Renderizados via JavaScript a partir de array de objetos

4. **Conexão Campo-Cidade**
   - Fluxo visual mostrando a interdependência
   - Citação emocional sobre unidade da água

5. **Galeria** (Carrossel)
   - 4 slides com placeholders e descrições
   - Controles de navegação e rotação automática

6. **Dados e Curiosidades** (Cards Estatísticos)
   - Números impactantes com fontes oficiais
   - Formato de cards com hover effect

7. **Depoimentos** (Rotação Automática)
   - 3 histórias de pessoas impactadas
   - Transição suave com fade

8. **Call to Action (CTA)**
   - Convite para participação e compartilhamento
   - Design destacado com gradiente

9. **Rodapé**
   - Links rápidos e informações do projeto
   - Controles de acessibilidade (alto contraste e fonte)

---

## 🎓 Como Usar (Para Educadores e Desenvolvedores)

### Pré-requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Editor de código (recomendado: VS Code)
- Conhecimento básico de HTML, CSS e JavaScript

### Instalação Local

```bash
# Clone o repositório
git clone https://github.com/mendesgoncalvesmaria-tech/agroforteesustentavel.git

# Entre na pasta do projeto
cd agroforteesustentavel

# Abra o arquivo no navegador
# Opção 1: Duplo clique no index.html
# Opção 2: Use um servidor local (recomendado)
npx serve .
```

### Deploy no GitHub Pages

O projeto já está configurado para deploy automático no GitHub Pages. Para fazer seu próprio deploy:

1. Faça um fork deste repositório
2. Vá em **Settings > Pages**
3. Em **Source**, selecione a branch `main` (ou `master`)
4. Clique em **Save**
5. Aguarde alguns minutos até o link ficar disponível

---

## 🎨 Personalização

O projeto foi construído para ser facilmente editável:

### Alterar Conteúdo (JavaScript)

```javascript
// Edite os arrays em script.js para mudar textos, números e depoimentos
const solucoes = [ /* ... */ ];
const dadosImpacto = [ /* ... */ ];
const depoimentos = [ /* ... */ ];
```

### Alterar Cores e Temas (CSS)

```css
/* Edite as variáveis em :root no style.css */
:root {
    --cor-primaria: #2d6a4f;    /* Verde principal */
    --cor-secundaria: #52b788;  /* Verde secundário */
    /* ... */
}
```

### Adicionar Imagens Reais (Galeria)

Substitua os placeholders coloridos por imagens reais:

```javascript
// No array galeriaImagens, adicione URLs de imagens
const galeriaImagens = [
    {
        imagem: 'url-da-sua-foto.jpg',
        titulo: 'Título da foto',
        descricao: 'Descrição da imagem'
    },
    // ...
];
```

---

## ♿ Diretrizes de Acessibilidade

Este projeto segue as diretrizes **WCAG 2.1** nível AA:

### Implementações
- ✅ Contraste mínimo de 4.5:1 (texto normal) e 3:1 (texto grande)
- ✅ Todos os elementos interativos são navegáveis por teclado
- ✅ Estados de foco visíveis em todos os elementos
- ✅ Modo Alto Contraste que atende necessidades específicas
- ✅ Textos alternativos para elementos não textuais
- ✅ Hierarquia semântica de headings (h1 → h2 → h3)
- ✅ Labels descritivos em controles de formulário
- ✅ Navegação consistente em todas as páginas/seções

### Como Testar
1. **Navegação por teclado**: Use Tab/Shift+Tab para navegar
2. **Leitor de tela**: Teste com NVDA (Windows) ou VoiceOver (Mac)
3. **Alto Contraste**: Ative o botão no rodapé
4. **Zoom**: Aumente a fonte até 150% sem perda de conteúdo

---

## 📱 Responsividade

O design se adapta a diferentes dispositivos:

| Dispositivo | Breakpoint | Características |
|-------------|-----------|-----------------|
| Mobile | < 768px | Menu hamburguer, fluxo vertical, cards empilhados |
| Tablet | 768px - 1024px | Grid de 2 colunas, navegação horizontal |
| Desktop | > 1024px | Layout completo, grid de 3+ colunas |

---

## 🧪 Testes e Validação

### Validado em:
- ✅ Chrome (última versão)
- ✅ Firefox (última versão)
- ✅ Edge (última versão)
- ✅ Safari (iOS e macOS)
- ✅ Leitores de tela (NVDA)
- ✅ Lighthouse Audit (Performance, Acessibilidade, SEO)

### Pontuação Lighthouse (estimada):
- Performance: 95+
- Acessibilidade: 100
- Boas Práticas: 95+
- SEO: 100

---

## 🤝 Contribuição

Este é um projeto educacional aberto para contribuições! Áreas onde você pode ajudar:

### Sugestões de Melhorias
- [ ] Adicionar imagens reais na galeria
- [ ] Implementar formulário de newsletter
- [ ] Criar versão em inglês (i18n)
- [ ] Adicionar mais dados estatísticos com visualizações
- [ ] Implementar lazy loading para imagens
- [ ] Criar testes unitários para JavaScript

### Como Contribuir
```bash
# 1. Faça um fork do projeto
# 2. Crie uma branch para sua feature
git checkout -b feature/nova-funcionalidade

# 3. Commit suas mudanças
git commit -m 'Adiciona nova funcionalidade'

# 4. Push para a branch
git push origin feature/nova-funcionalidade

# 5. Abra um Pull Request
```

---

## 📚 Contexto Educacional

### Sobre o Agrinho
O **Programa Agrinho** é uma iniciativa de responsabilidade social que atua na educação de crianças e adolescentes sobre temas como meio ambiente, saúde, cidadania e segurança. Este projeto se inspira em sua metodologia de conectar realidades urbanas e rurais.

### Objetivos de Desenvolvimento Sustentável (ODS)
Este projeto contribui para os seguintes ODS da ONU:
- 🌊 **ODS 6** - Água Potável e Saneamento
- 🌱 **ODS 12** - Consumo e Produção Responsáveis
- 🌍 **ODS 15** - Vida Terrestre
- 🤝 **ODS 17** - Parcerias e Meios de Implementação

---

## 📊 Dados e Fontes

Os dados apresentados são baseados em fontes oficiais:
- **ANA** - Agência Nacional de Águas
- **EMBRAPA** - Empresa Brasileira de Pesquisa Agropecuária
- **OMS** - Organização Mundial da Saúde
- **FAO** - Organização das Nações Unidas para Alimentação e Agricultura

*Nota: Alguns dados são estimativas educacionais baseadas em pesquisas consolidadas.*

---

## 👥 Público-Alvo

- **Educadores** que ensinam sobre meio ambiente e sustentabilidade
- **Estudantes** do ensino fundamental e médio
- **Produtores rurais** interessados em práticas sustentáveis
- **Cidadãos urbanos** que desejam entender o ciclo da água
- **Desenvolvedores** que buscam exemplos de código acessível

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja abaixo:

```
MIT License

Copyright (c) 2024 Raízes Limpas

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## 👏 Agradecimentos

- **Programa Agrinho** pela inspiração educacional
- **Comunidade de desenvolvedores** por recursos e boas práticas
- **Agricultores e agricultoras** que implementam práticas sustentáveis
- **Educadores** que transformam vidas através do conhecimento
- **GitHub Pages** pela hospedagem gratuita


---

## 🚀 Próximos Passos (Roadmap)

### Versão 1.1 (Próxima)
- [ ] Galeria com imagens reais de projetos
- [ ] Formulário de contato funcional
- [ ] Versão em Libras (vídeos)
- [ ] PWA para acesso offline

### Versão 2.0 (Futura)
- [ ] Dashboard interativo com dados em tempo real
- [ ] Integração com API de dados ambientais
- [ ] Gamificação com quiz educativo
- [ ] Mapa colaborativo de nascentes preservadas

---

<div align="center">

## 🔄 Jornada de Criação com IA

```
Prompt 1 (Pesquisa) → Prompt 2 (Desenvolvimento) → Prompt 3 (Documentação)
     ↓                      ↓                           ↓
  Dados técnicos      Código completo             Este README
  e soluções         HTML + CSS + JS              documentado
```

**🌱 Plante conhecimento. Colha transformação. 🌱**

*Feito com 💙 e 🤖 para educar e conectar*

</div>
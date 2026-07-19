# GitBrain - Sistema de Análise e Recrutamento Tech

O **GitBrain** é uma Single Page Application (SPA) projetada para conectar talentos de desenvolvimento Front-End a oportunidades ideais de emprego de forma inteligente e acessível.

## 🚀 Problema Resolvido
O RH e os recrutadores técnicos comumente enfrentam dificuldades em cruzar pilhas de currículos com os requisitos exatos das vagas de tecnologia. O **GitBrain** traz o motor lógico do console diretamente para uma interface de usuário fluida e totalmente responsiva. Ele calcula a compatibilidade imediata, identifica habilidades em falta e sugere caminhos de estudo.

## 🛠️ Tecnologias e Técnicas Aplicadas
- **HTML5 Semântico:** Uso de Landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), acessibilidade ARIA-Live e SEO On-Page.
- **CSS3 Mobile-First:** Estrutura fluida adaptada via Flexbox de dispositivos móveis a desktops sem colapsos de componentes.
- **JavaScript Moderno (ES6+):** Programação Orientada a Objetos com Herança (`VagaFrontEnd`), Closures, Callbacks e processamento assíncrono.
- **Persistência Local e Assincronismo:** Hydration do formulário via `localStorage` e captura de vagas via Fetch API simulando transações seguras de dados.
- **Organização no Trello:** A ferramenta Trello foi usada para organizar as etapas do projeto, acesse aqui: https://trello.com/invite/b/6a5cbc8622c61f6ae32bdfc2/ATTI85550552fa5ec25314ca8868bcd65fea0FB35504/gitbrain

## 🏃 Como Executar o Projeto
1. Clone o repositório em sua máquina.
2. Certifique-se de ter a extensão **Live Server** instalada no VS Code.
3. Clique com o botão direito no arquivo `index.html` e selecione **"Open with Live Server"**.
*Nota: Devido à arquitetura baseada em Módulos ES locais e requisições HTTP locais (`fetch`), a execução direta via protocolo `file://` não funcionará por questões de segurança do navegador.*

## 🐛 Registro de Depuração (Debugger)
Durante o desenvolvimento do mapeamento e cruzamento de dados na camada lógica (`main.js`), usamos ferramentas nativas do ecossistema do navegador (`DevTools`) por meio da diretiva explícita `debugger;`. Investigamos os ciclos e escopos de bloco onde os métodos de iteração como `.map()` criavam instâncias da classe `VagaFrontEnd`. Isso nos permitiu remover logs espalhados temporários no escopo global garantindo a higienização do código.

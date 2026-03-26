# 🏗️ Projeto Base de Landing Pages em React + Vite

> **Observação:** Este projeto é um exercício/prática pessoal e serve como base de referência para a criação de landing pages. Ideal para mostrar habilidades em React, estrutura de componentes e integração com APIs.  

---

## 🔹 Sobre o Projeto

Este projeto foi desenvolvido para servir como **base modular de landing pages**, utilizando boas práticas de desenvolvimento em React e Vite.  
Ele inclui:

- Estrutura de layout reutilizável (`Navbar`, `Footer`, `MainLayout`).  
- Componentes de exibição dinâmica (`Card`) com dados consumidos via API.  
- Páginas principais: **Home**, **Sobre** e **Contato**.  
- Navegação SPA com `react-router-dom`.  
- Formulário de contato funcional com placeholders prontos para integração futura.  

> Este projeto é ideal para treinar a criação de landing pages modernas e escaláveis.

---

## 🔹 Tecnologias Utilizadas

- **React 18** – criação de interfaces reativas.  
- **Vite** – bundler rápido e eficiente para desenvolvimento frontend.  
- **React Router Dom** – navegação SPA entre páginas.  
- **CSS modular** – para estilização de componentes e layouts.  
- **Fetch API** – consumo de dados externos para renderização dinâmica.

---

## 🔹 Estrutura de Componentes
```bash
src/
│
├─ components/
│ ├─ Card.jsx
│ ├─ Footer.jsx
│ └─ Navbar.jsx
│
├─ layout/
│ └─ MainLayout.jsx
│
├─ pages/
│ ├─ Home.jsx
│ ├─ Sobre.jsx
│ └─ Contato.jsx
│
└─ routes/
└─ AppRouter.jsx
```

**Componentes principais:**

- **Card** – exibe produtos ou informações em blocos.  
- **Navbar** – barra de navegação entre páginas.  
- **Footer** – rodapé com links e direitos autorais.  
- **MainLayout** – container padrão que organiza Navbar, conteúdo e Footer.

---

## 🔹 Demonstração (Imagens Fictícias com Tamanho Ajustado)

Exemplo de visualização do projeto. Todas as imagens possuem **largura máxima de 800px** para README:  

<p align="center">
  <img src="https://via.placeholder.com/800x400.png?text=Home+Page" alt="Home Page" width="800" height="400" />
</p>

<p align="center">
  <img src="https://via.placeholder.com/800x400.png?text=Sobre+Page" alt="Sobre Page" width="800" height="400" />
</p>

<p align="center">
  <img src="https://via.placeholder.com/800x400.png?text=Contato+Page" alt="Contato Page" width="800" height="400" />
</p>

---

## 🔹 Funcionalidades

- 🚀 **Página Home**: exibe produtos dinamicamente via API (`https://fakestoreapi.com/products`) usando o componente `Card`.  
- 📄 **Página Sobre**: seção com missão, visão e valores da empresa.  
- ✉️ **Página Contato**: formulário funcional para envio de mensagem (apenas front-end por enquanto).  
- 🔗 **Navegação SPA**: transição suave entre páginas sem reload completo.  

---

## 🔹 Como Rodar o Projeto

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/projeto-landing-pages.git
cd projeto-landing-pages

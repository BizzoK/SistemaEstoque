# API de Gestão de Estoque (Flask + SQLite)
<div align="center">
  <img src="https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54" alt="Python" />
  <img src="https://img.shields.io/badge/flask-%23000.svg?style=for-the-badge&logo=flask&logoColor=white" alt="Flask" />
  <img src="https://img.shields.io/badge/sqlite-%2307405e.svg?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />
  <img src="https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E" alt="JavaScript" />
  <img src="https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/Render-%46E3B7.svg?style=for-the-badge&logo=render&logoColor=white" alt="Render" />
</div>
<br>

Aplicação Full-Stack com forte ênfase no desenvolvimento **Back-end**. O sistema consiste em uma **RESTful API** construída em Python/Flask que gerencia o fluxo de dados de um estoque, integrada a um Front-end assíncrono que consome esses dados via requisições HTTP.

**[Acesse a aplicação rodando ao vivo no Render](https://sistemaestoqueeletronicos.onrender.com)**

<img width="1136" height="822" alt="image" src="https://github.com/user-attachments/assets/41e2bd92-a540-4b81-bbfb-ffa061c7dbdb" />

> **Nota sobre a demonstração:** O projeto está hospedado na camada gratuita do Render. A instância entra em hibernação após 15 minutos de inatividade (pode levar ~50 segundos para o primeiro carregamento). Além disso, o servidor possui um disco efêmero, o que significa que o banco de dados reinicia automaticamente com os itens de teste a cada novo deploy ou ciclo de hibernação, servindo como um ambiente de demonstração seguro (sandbox).

---

## Arquitetura e Foco (Back-end)

O principal objetivo deste projeto foi estruturar um back-end sólido e desacoplado, focado no fornecimento ágil de dados.

* **API RESTful:** Implementação de rotas limpas utilizando os métodos HTTP corretos (GET, POST, PUT, DELETE) para realizar as operações de CRUD.
* **Comunicação JSON:** O Flask foi configurado para serializar os dados do banco e retornar respostas JSON padronizadas, simulando o comportamento de microsserviços modernos.
* **Banco de Dados:** Utilização do SQLite para persistência de dados. A lógica de negócio garante que as operações de escrita, atualização e exclusão reflitam instantaneamente na interface do usuário.
* **Deploy em Nuvem:** Configuração do servidor de produção utilizando `gunicorn` para gerenciar as requisições no ambiente Linux do Render.

---

## Documentação dos Endpoints (API)

A API foi construída para ser facilmente consumida por qualquer cliente (Web, Mobile ou Desktop). 

| Método | Rota | Descrição | Payload (Body) |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/produtos` | Retorna a lista completa de produtos em estoque. | N/A |
| `POST` | `/api/produtos` | Cadastra um novo produto no banco de dados. | `{ "nome": "str", "qtd": int, "preco": float }` |
| `PUT` | `/api/produtos/<id>` | Atualiza as informações de um produto existente. | `{ "nome": "str", "qtd": int, "preco": float }` |
| `DELETE`| `/api/produtos/<id>` | Remove o produto do banco de dados. | N/A |

---

## Front-end (Consumo da API)

O Front-end foi desenvolvido utilizando HTML5, CSS3 e **JavaScript Vanilla**. 
Embora o foco do projeto seja a arquitetura da API, a interface implementa lógicas avançadas de UX/UI consumindo o Back-end de forma totalmente assíncrona:

* **Fetch API:** Comunicação com o Python sem recarregamento da página (Single Page Application - SPA).
* **Dashboard Dinâmico:** Cálculos em tempo real de métricas (Valor Total, Estoque Baixo).
* **Filtros em Memória:** Ordenação de dados (Sort) e sistema de busca implementados diretamente no JavaScript para poupar processamento do servidor.

---

## Tecnologias Utilizadas

* **Linguagem:** Python 3
* **Framework:** Flask
* **Banco de Dados:** SQLite
* **Servidor WSGI:** Gunicorn
* **Front-end:** JavaScript, HTML, CSS
* **Deploy:** Render

---

# MiniProj2 - Programação Web Avançada

> **Universidade Aberta | Mestrado em Engenharia Informática e Tecnologia Web**  
> **Unidade Curricular:** Programação Web Avançada (Ano Letivo 2026/2027)  
> **Estudante:** Miguel Correia (N.º 1103691)  
> **Atividade:** Tarefa 3.2 — Mini Projeto 2 (Replicação e Extensão do Projeto Animalec)

---

## 1. Enquadramento e Propósito do Repositório

O presente repositório (`MiniProj2`) foi criado no âmbito da **Tarefa 3.2** da unidade curricular de Programação Web Avançada.

O seu objetivo central é albergar o código-fonte, histórico de desenvolvimento e documentação associada ao processo de:
1. **Replicação em ambiente local** do ecossistema completo do projeto **Animalec** (front-end SPA e back-end RESTful em Node.js com persistência em base de dados documental MongoDB), com base no caso de estudo da obra de referência de Queirós & Portela (2020);
2. **Extensão funcional da aplicação**, integrando no front-end as novas entidades de negócio modeladas e especificadas na Tarefa 3.1:
   - **`sponsors` (Patrocinadores):** Mecenas e parceiros institucionais articulados por escalões (Ouro, Prata, Bronze) e associados à proteção de espécies;
   - **`experts` (Especialistas Científicos):** Investigadores, curadores e biólogos responsáveis pela validação científica de conteúdos pedagógicos e quizzes.

---

## 2. Estrutura Prevista do Projeto

O repositório acolherá os seguintes módulos:

```text
MiniProj2/
│
├── Back-end/             # Servidor de API RESTful (Node.js, Express, Mongoose / MongoDB)
├── Front-end/            # Aplicação Single Page Application (Vue.js, Vue CLI, BootstrapVue)
│   ├── src/
│   │   ├── api/          # Comunicação HTTP e serviços de dados
│   │   ├── components/   # Componentes modulares reutilizáveis
│   │   ├── views/        # Vistas e ecrãs do Back-Office (incluindo Sponsors e Experts)
│   │   ├── router.js     # Definição e proteção de rotas da aplicação
│   │   └── store/        # Gestão de estado reativo centralizado
│   └── package.json
│
└── README.md             # Especificação técnica, notas de configuração e guia de execução
```

---

## 3. Estado de Desenvolvimento

- [x] Inicialização do repositório Git (`MiniProj2`) e definição do âmbito do projeto;
- [ ] Configuração do ambiente de base de dados local (MongoDB);
- [ ] Replicação e validação do Back-end local (porta 8080);
- [ ] Replicação e validação do Front-end local (porta 8081);
- [ ] Implementação das vistas e componentes de gestão das novas entidades (`sponsors` e `experts`);
- [ ] Conclusão dos testes de integração e documentação das instruções de execução.

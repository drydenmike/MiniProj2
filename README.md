# MiniProj2 — Extensão do Front-end Animalec

**Universidade Aberta | Mestrado em Engenharia Informática e Tecnologia Web**  
**Unidade Curricular:** Programação Web Avançada (2026/2027)  
**Estudante:** Miguel Correia (N.º 1103691)  
**Atividade:** Tarefa 3.2 — Miniprojeto: Desenvolvimento do Front-end  

---

## 1. Enquadramento e Objetivos

O presente projeto concretiza a **Tarefa 3.2 (Miniprojeto - Desenvolvimento do front-end)**, tendo por finalidade estender a Single Page Application (SPA) **Animalec** com base nas especificações conceptuais, modelos de dados e protótipos de interface validados na **Tarefa 3.1b**.

A arquitetura original do ecossistema Animalec (Queirós & Portela, 2020) foi enriquecida com a implementação completa, no Back-Office administrativo, de **duas novas entidades de domínio**:
1. **Patrocinadores ()**: Gestão de entidades mecenas e parceiros de conservação da biodiversidade, categorizados por escalões de patrocínio (*Ouro*, *Prata* e *Bronze*) e associados a espécies animais protegidas.
2. **Especialistas Científicos ()**: Gestão de biólogos, investigadores e curadores científicos credenciados, responsáveis pela validação técnica de conteúdos pedagógicos e revisão de questões/quizzes sobre a fauna ibérica.

---

## 2. Arquitetura da Solução e Tecnologias

A aplicação foi construída sobre a stack tecnológica de referência da unidade curricular:
* **Framework SPA:** Vue.js 2 (Options API);
* **Gestão de Estado Centralizado:** Vuex (arquitetura modular com *Namespaced Modules* e sincronização reativa);
* **Roteamento Dinâmico:** Vue Router (modo HTML5 History e guardas de autenticação );
* **Design System & UI:** BootstrapVue e FontAwesome 5;
* **Comunicação HTTP / REST:** Fetch API com serviços dedicados desacoplados ().

---

## 3. Estrutura de Ficheiros Desenvolvida

A implementação seguiu o princípio da separação estrita de responsabilidades (Separation of Concerns), preservando a integridade dos módulos legados e adicionando os novos componentes de forma limpa e modular:



---

## 4. Funcionalidades Implementadas

### A. Gestão de Patrocinadores ()
* **Listagem em Tabela Reativa:** Apresentação tabular ( / Bootstrap) com nome da entidade, espécie protegida e data de adesão;
* **Badges Metálicos Diferenciados:** Destaque visual por escalão com gradientes cromáticos específicos:
  * Ouro: Dourado luminoso com ícone de destaque;
  * Prata: Prateado metálico reluzente;
  * Bronze: Acobreado quente;
* **Filtro Rápido por Escalão:** Seletor reativo permitindo filtrar instantaneamente patrocinadores de determinado nível ou visualizar todos;
* **Modais Integrados ():**
  * *Ver Detalhes:* Ficha completa do patrocinador;
  * *Adicionar / Editar:* Formulário validado com campos de entidade, espécie animal e seleção de escalão;
  * *Remover:* Confirmação de remoção com alerta de segurança ().

### B. Gestão de Especialistas Científicos ()
* **Listagem e Curadoria:** Registo de biólogos, respetivas instituições de investigação e especialidades zoológicas;
* **Pesquisa Reativa em Tempo Real:** Campo de pesquisa textual que filtra dinamicamente por nome, instituição académica ou especialidade;
* **Operações CRUD Completas:** Adição de novo especialista, edição de dados profissionais e remoção de registos com feedback reativo.

### C. Resiliência e Autonomia do Front-end
* Os módulos  e  foram arquitetados com **dupla camada de resiliência**:
  1. Efetuam pedidos HTTP assíncronos ao serviço REST;
  2. Caso o servidor Back-end não esteja ativo ou a rota ainda não esteja provisionada, a aplicação opera de forma transparente recorrendo a dados de inicialização da Tarefa 3.1b e sincroniza todas as alterações (criação, edição e remoção) no  do browser.

---

## 5. Instruções de Instalação e Execução

### Pré-requisitos
* **Node.js** (v12.x, v14.x ou superior recomendada);
* **npm** (v6.x ou superior).

### Instalação das Dependências
No terminal, dentro da pasta raiz do projeto:


### Execução em Modo de Desenvolvimento
Para iniciar o servidor local com *Hot-Reload*:


Aceder à aplicação no navegador em:  
👉 

---

## 6. Credenciais de Teste

Para aceder à área de administração:
* **URL:**  (ou clicar em **LOGIN** no cabeçalho)
* **Utilizador:** 
* **Palavra-passe:** 
* Após autenticação, clicar no menu superior **ADMIN** para aceder ao Back-Office de gestão.

---

## 7. Conformidade com as Linhas Orientadoras da UC
O código segue escrupulosamente:
* As diretrizes de engenharia de software e padrões de projeto Web (MVC/SPA) lecionados em Programação Web Avançada;
* As convenções de código limpo do ecossistema Vue CLI e ESLint;
* A arquitetura de interface e wireframes formalizados e validados na **Tarefa 3.1b**.

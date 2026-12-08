# 📚 Agenda UFF

<div align="center">

![Agenda UFF Banner](https://img.shields.io/badge/Agenda-UFF-003d7a?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**Sistema de gerenciamento de matérias para estudantes da Universidade Federal Fluminense**

[Demo](#) • [Documentação](DOCUMENTACAO.md) • [Contribuir](#-como-contribuir)

</div>

---

## 📋 Sobre o Projeto

A **Agenda UFF** é uma aplicação web moderna e intuitiva para ajudar estudantes da UFF a organizar suas matérias e cronogramas de estudo. Com design inspirado nas cores oficiais da universidade, oferece uma experiência simples e eficiente.

### ✨ Principais Funcionalidades

- 📝 **Adicionar matérias** com nome e cronograma
- 🔍 **Busca em tempo real** por matérias
- 📊 **Ordenação múltipla** (alfabética, por data)
- ✏️ **Editar matérias** existentes
- 🗑️ **Deletar** matérias individualmente ou todas de uma vez
- 💾 **Exportar/Importar** dados em JSON
- 📈 **Estatísticas** sobre suas matérias
- 💻 **Interface responsiva** para desktop e mobile
- 🎨 **Design moderno** com as cores oficiais da UFF

---

## 🖼️ Screenshots

### Tela Inicial

![Tela inicial da Agenda UFF mostrando formulário vazio](screenshots/desktop-home.png)

### Preenchendo uma Matéria

![Exemplo de preenchimento de matéria com cronograma](screenshots/desktop-preenchido.png)

### Lista de Matérias

![Matéria adicionada com sucesso na lista](screenshots/desktop-lista.png)

---

## 🚀 Como Usar

### Opção 1: Usar Online (Recomendado)

Acesse diretamente: [agenda-uff.github.io](#) _(em breve)_

### Opção 2: Rodar Localmente

1. **Clone o repositório**

```bash
git clone https://github.com/KauaGouvei9/agenda-uff.git
cd agenda-uff
```

2. **Abra o arquivo**

- Basta abrir o arquivo `index.html` no seu navegador
- Ou use um servidor local (recomendado):

**Com Python:**

```bash
python -m http.server 8000
```

**Com Node.js:**

```bash
npx http-server
```

3. **Acesse no navegador**

```
http://localhost:8000
```

---

## 📁 Estrutura do Projeto

```
agenda-uff/
│
├── index.html              # Estrutura HTML
├── style.css               # Estilos CSS
├── script.js               # JavaScript básico
├── script-advanced.js      # JavaScript avançado (recomendado)
├── DOCUMENTACAO.md         # Documentação técnica completa
├── README.md               # Este arquivo
├── LICENSE                 # Licença MIT
└── .gitignore             # Arquivos ignorados pelo Git
```

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização moderna com variáveis CSS
- **JavaScript ES6+** - Lógica e interatividade
  - Classes e OOP
  - LocalStorage API
  - File/Blob API
  - Arrow Functions
  - Array Methods modernos

---

## 📚 Documentação

Para entender como o código funciona internamente, consulte a [documentação completa](DOCUMENTACAO.md).

A documentação inclui:

- Explicação da arquitetura
- Detalhes de cada classe e método
- Conceitos de JavaScript aplicados
- Guia para iniciantes
- Sugestões de melhorias futuras

---

## 🎯 Roadmap

### Versão Atual (v1.0)

- [x] CRUD completo de matérias
- [x] Busca e ordenação
- [x] Exportar/Importar JSON
- [x] Design responsivo
- [x] LocalStorage

### Próximas Versões

#### v1.1

- [ ] Modo escuro/claro
- [ ] Categorias/tags para matérias
- [ ] Contador de caracteres em tempo real

#### v1.2

- [ ] Modal para edição (substituir prompt)
- [ ] Drag & Drop para reordenar
- [ ] Filtros avançados

#### v2.0

- [ ] Backend (Node.js + Express)
- [ ] Banco de dados (MongoDB)
- [ ] Autenticação de usuários
- [ ] Sincronização na nuvem
- [ ] Progressive Web App (PWA)

---

## 🤝 Como Contribuir

Contribuições são sempre bem-vindas! Veja como você pode ajudar:

1. **Fork** o projeto
2. **Crie uma branch** para sua feature
   ```bash
   git checkout -b feature/MinhaFeature
   ```
3. **Commit** suas mudanças
   ```bash
   git commit -m 'Add: Minha nova feature'
   ```
4. **Push** para a branch
   ```bash
   git push origin feature/MinhaFeature
   ```
5. Abra um **Pull Request**

### 📋 Diretrizes de Contribuição

- Siga o padrão de código existente
- Comente código complexo
- Teste suas mudanças
- Atualize a documentação se necessário
- Use commits semânticos (Add, Fix, Update, etc.)

---

## 🐛 Reportar Bugs

Encontrou um bug? Abra uma [issue](https://github.com/KauaGouvei9/agenda-uff/issues) com:

- Descrição clara do problema
- Passos para reproduzir
- Comportamento esperado vs atual
- Screenshots (se aplicável)
- Navegador e versão

---

## 💡 Sugestões de Melhorias

Tem uma ideia? Adoraríamos ouvir! Abra uma [issue](https://github.com/KauaGouvei9/agenda-uff/issues) com a tag `enhancement`.

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👤 Autor

**Kauã Gouveia**

- GitHub: [@KauaGouvei9](https://github.com/KauaGouvei9)
- Email: kaua04gouveia@gmail.com
- LinkedIn: Kauã Gouveia de Carvalho

---

## 🙏 Agradecimentos

- Universidade Federal Fluminense pela inspiração
- Comunidade open source
- Todos os contribuidores

---

## 📊 Status do Projeto

![GitHub repo size](https://img.shields.io/github/repo-size/KauaGouvei9/agenda-uff)
![GitHub stars](https://img.shields.io/github/stars/KauaGouvei9/agenda-uff?style=social)
![GitHub forks](https://img.shields.io/github/forks/KauaGouvei9/agenda-uff?style=social)
![GitHub issues](https://img.shields.io/github/issues/KauaGouvei9/agenda-uff)

---

<div align="center">

**Feito com ❤️ para a comunidade UFF**

⭐ Se este projeto te ajudou, deixe uma estrela!

</div>

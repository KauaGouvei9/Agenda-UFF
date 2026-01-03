# 🤝 Guia de Contribuição

Obrigado por considerar contribuir com a Agenda UFF! Este documento fornece diretrizes para contribuir com o projeto.

## 📋 Código de Conduta

Este projeto adere a um código de conduta. Ao participar, espera-se que você mantenha este código:

- Seja respeitoso e inclusivo
- Aceite críticas construtivas
- Foque no que é melhor para a comunidade
- Mostre empatia com outros membros

## 🚀 Como Posso Contribuir?

### 🐛 Reportando Bugs

Antes de reportar um bug:
1. Verifique se já não existe uma issue sobre o problema
2. Verifique se o bug ocorre na versão mais recente

**Formato para reportar bugs:**

```markdown
**Descrição do Bug**
Uma descrição clara e concisa do bug.

**Como Reproduzir**
Passos para reproduzir o comportamento:
1. Vá para '...'
2. Clique em '....'
3. Role até '....'
4. Veja o erro

**Comportamento Esperado**
Descrição do que você esperava que acontecesse.

**Screenshots**
Se aplicável, adicione screenshots para ajudar a explicar o problema.

**Ambiente:**
 - OS: [e.g. Windows, MacOS, Linux]
 - Navegador: [e.g. Chrome, Safari, Firefox]
 - Versão: [e.g. 22]
```

### 💡 Sugerindo Melhorias

**Formato para sugestões:**

```markdown
**A sugestão está relacionada a um problema?**
Uma descrição clara do problema. Ex: Eu fico frustrado quando [...]

**Descreva a solução que você gostaria**
Uma descrição clara do que você quer que aconteça.

**Descreva alternativas que você considerou**
Uma descrição de soluções ou features alternativas.

**Contexto Adicional**
Adicione qualquer contexto ou screenshots sobre a sugestão.
```

### 🔧 Pull Requests

1. **Fork o repositório** e crie sua branch a partir da `main`
2. **Nomeie sua branch** de forma descritiva:
   - `feature/nome-da-feature`
   - `fix/nome-do-bug`
   - `docs/atualizacao-doc`
   - `refactor/nome-refatoracao`

3. **Faça suas mudanças**:
   - Siga o estilo de código existente
   - Comente código quando necessário
   - Mantenha funções pequenas e focadas
   - Use nomes descritivos para variáveis

4. **Teste suas mudanças**:
   - Teste em diferentes navegadores
   - Teste em diferentes tamanhos de tela
   - Verifique se não quebrou funcionalidades existentes

5. **Commit suas mudanças**:
   Use commits semânticos:
   ```bash
   git commit -m "Add: Nova funcionalidade X"
   git commit -m "Fix: Corrige bug Y"
   git commit -m "Update: Atualiza documentação Z"
   git commit -m "Refactor: Melhora código W"
   git commit -m "Remove: Remove feature V"
   ```

6. **Push para sua branch**:
   ```bash
   git push origin feature/sua-feature
   ```

7. **Abra um Pull Request**:
   - Descreva claramente o que foi feito
   - Referencie issues relacionadas
   - Adicione screenshots se relevante

## 📝 Padrões de Código

### HTML
```html
<!-- Use indentação de 4 espaços -->
<div class="container">
    <h1>Título</h1>
    <p>Parágrafo</p>
</div>

<!-- Use classes semânticas -->
<button class="btn-primary">Clique</button>
```

### CSS
```css
/* Use nomes de classes descritivas */
.task-container {
    display: flex;
    padding: 20px;
}

/* Agrupe propriedades relacionadas */
.button {
    /* Layout */
    display: flex;
    padding: 10px;
    
    /* Visual */
    background: #003d7a;
    color: white;
    
    /* Tipografia */
    font-size: 16px;
    font-weight: 600;
    
    /* Animações */
    transition: all 0.3s ease;
}

/* Use variáveis CSS */
:root {
    --cor-principal: #003d7a;
}
```

### JavaScript
```javascript
// Use const/let em vez de var
const taskManager = new TaskManager();
let counter = 0;

// Use arrow functions quando apropriado
const addTask = (subject, schedule) => {
    // código
};

// Nomeie funções claramente
function validateUserInput(input) {
    // código
}

// Comente código complexo
// Calcula a média ponderada considerando o peso de cada matéria
function calculateWeightedAverage(tasks) {
    // código
}

// Use template literals
const message = `Você tem ${count} matérias cadastradas`;
```

## 🎯 Prioridades de Desenvolvimento

### Alta Prioridade
- Correção de bugs críticos
- Melhorias de acessibilidade
- Performance e otimização
- Segurança

### Média Prioridade
- Novas funcionalidades do roadmap
- Melhorias de UX
- Refatoração de código

### Baixa Prioridade
- Melhorias estéticas
- Funcionalidades experimentais

## 🧪 Testando

Antes de submeter um PR, teste:

1. **Funcionalidade básica**:
   - Adicionar matéria
   - Editar matéria
   - Deletar matéria
   - Buscar matérias
   - Ordenar matérias

2. **Persistência**:
   - Recarregue a página
   - Feche e abra o navegador
   - Exporte e importe dados

3. **Responsividade**:
   - Desktop (1920x1080, 1366x768)
   - Tablet (768x1024)
   - Mobile (375x667, 414x896)

4. **Navegadores**:
   - Chrome/Edge
   - Firefox
   - Safari

## 📚 Recursos Úteis

- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript.info](https://javascript.info/)
- [CSS Tricks](https://css-tricks.com/)
- [Can I Use](https://caniuse.com/)

## ❓ Dúvidas?

Se tiver dúvidas sobre como contribuir:
1. Abra uma issue com a tag `question`
2. Envie um email para [seu-email]
3. Leia a [documentação](DOCUMENTACAO.md)

## 🎉 Obrigado!

Sua contribuição, não importa o tamanho, é muito valorizada! 

Contribuidores serão creditados no README.md e terão nossa eterna gratidão! 🙏

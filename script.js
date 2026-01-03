// Referências aos elementos
const taskForm = document.getElementById('taskForm');
const tasksContainer = document.getElementById('tasksContainer');

// Recuperar tarefas do localStorage ao carregar a página
window.addEventListener('load', () => {
    const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    storedTasks.forEach(({ subject, schedule }) => {
        addTaskToDOM(subject, schedule);
    });
});

// Manipulação do formulário
taskForm.addEventListener('submit', function(event) {
    event.preventDefault();

    // Pegar valores dos campos
    const subject = document.getElementById('subject').value.trim();
    const schedule = document.getElementById('schedule').value.trim();

    // Validar campos
    if (!subject || !schedule) {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    // Adicionar tarefa ao DOM
    addTaskToDOM(subject, schedule);

    // Salvar tarefa no localStorage
    saveTaskToLocalStorage(subject, schedule);

    // Limpar formulário
    taskForm.reset();

    // Feedback visual
    const button = taskForm.querySelector('button');
    const originalText = button.innerHTML;
    button.innerHTML = '✓ Adicionado!';
    button.style.background = '#28a745';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
    }, 2000);
});

// Função para adicionar tarefa ao DOM
function addTaskToDOM(subject, schedule) {
    const task = document.createElement('div');
    task.classList.add('task');
    
    // Criar botão de deletar
    const deleteBtn = document.createElement('button');
    deleteBtn.innerHTML = '🗑️';
    deleteBtn.className = 'delete-btn';
    deleteBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        background: #dc3545;
        color: white;
        border: none;
        padding: 8px 12px;
        border-radius: 5px;
        cursor: pointer;
        font-size: 16px;
        transition: all 0.3s ease;
        opacity: 0;
    `;
    
    // Mostrar botão ao passar o mouse
    task.addEventListener('mouseenter', () => {
        deleteBtn.style.opacity = '1';
    });
    
    task.addEventListener('mouseleave', () => {
        deleteBtn.style.opacity = '0';
    });
    
    // Deletar tarefa
    deleteBtn.addEventListener('click', () => {
        if (confirm('Tem certeza que deseja deletar esta matéria?')) {
            task.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                task.remove();
                deleteTaskFromLocalStorage(subject, schedule);
            }, 300);
        }
    });
    
    task.innerHTML = `
        <h3>${escapeHtml(subject)}</h3>
        <p>${escapeHtml(schedule)}</p>
    `;
    
    task.appendChild(deleteBtn);
    tasksContainer.appendChild(task);
    
    // Animação de entrada
    task.style.animation = 'fadeIn 0.5s ease';
}

// Função para salvar tarefa no localStorage
function saveTaskToLocalStorage(subject, schedule) {
    const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    storedTasks.push({ subject, schedule });
    localStorage.setItem('tasks', JSON.stringify(storedTasks));
}

// Função para deletar tarefa do localStorage
function deleteTaskFromLocalStorage(subject, schedule) {
    let storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    storedTasks = storedTasks.filter(task => 
        task.subject !== subject || task.schedule !== schedule
    );
    localStorage.setItem('tasks', JSON.stringify(storedTasks));
}

// Função para escapar HTML e prevenir XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Adicionar animações CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-20px);
        }
    }
    
    .delete-btn:hover {
        background: #c82333 !important;
        transform: scale(1.1);
    }
`;
document.head.appendChild(style);

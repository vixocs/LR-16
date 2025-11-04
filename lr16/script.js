// Лабораторная работа №16: Дополнение функционала ToDo List
function createToDoListApp() {
    // 1. Динамическое добавление стилей (CSS)
    const styleElement = document.createElement('style');
    styleElement.textContent = `
        /* Основные стили для контейнера */
        .todo-container {
            max-width: 500px;
            margin: 50px auto;
            border: 1px solid #ddd;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            font-family: Arial, sans-serif;
        }
        .todo-header {
            background-color: #007bff;
            color: white;
            padding: 15px;
            font-size: 20px;
            border-top-left-radius: 10px;
            border-top-right-radius: 10px;
            text-align: center;
        }
        .task-input-container {
            padding: 15px;
            border-bottom: 1px solid #ddd;
        }
        .task-input {
            width: 100%;
            padding: 10px;
            box-sizing: border-box;
            border: 1px solid #ccc;
            border-radius: 4px;
            font-size: 16px;
        }
        .task-input:focus {
            border-color: #007bff;
            outline: none;
        }
        /* Стили для списка задач */
        .task-list {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        .task-list li {
            display: flex;
            align-items: center;
            padding: 10px 15px;
            border-bottom: 1px solid #eee;
            cursor: pointer;
            transition: background-color 0.2s;
        }
        .task-list li:hover {
            background-color: #f8f8f8;
        }
        .task-list li:last-child {
            border-bottom: none;
        }
        /* Элемент чекбокса */
        .task-checkbox {
            width: 20px;
            height: 20px;
            border: 2px solid #ccc;
            border-radius: 4px;
            margin-right: 15px;
            display: flex;
            justify-content: center;
            align-items: center;
            transition: all 0.2s;
            flex-shrink: 0;
        }
        .task-checkbox.checked {
            background-color: #28a745;
            border-color: #28a745;
            color: white;
            font-size: 14px;
        }
        .task-checkbox.checked::after {
            content: '✓'; /* Символ галочки */
        }
        /* Текст задачи */
        .task-text {
            flex-grow: 1;
            font-size: 16px;
            word-break: break-word;
        }
        /* Зачеркнутый текст */
        .task-list li.completed .task-text {
            text-decoration: line-through; /* Зачеркивание задачи */
            color: #999;
        }
        /* Кнопки управления */
        .task-controls button {
            background: none;
            border: none;
            cursor: pointer;
            margin-left: 10px;
            color: #007bff;
            font-size: 14px;
            transition: color 0.2s;
            padding: 5px;
        }
        .task-controls button:hover {
            color: #0056b3;
        }
        /* Контейнер для кнопок очистки */
        .clear-button-container {
            padding: 15px;
            text-align: right;
        }
        .clear-button {
            background-color: #dc3545;
            color: white;
            padding: 8px 15px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            transition: background-color 0.2s;
            margin-left: 10px; /* Отступ между кнопками */
        }
        .clear-button:hover {
            background-color: #c82333;
        }
    `;
    document.head.appendChild(styleElement);


    // 2. Создание основных элементов DOM
    const container = document.createElement('div');
    container.classList.add('todo-container');

    const header = document.createElement('div');
    header.classList.add('todo-header');
    header.textContent = 'ToDo List';

    const inputContainer = document.createElement('div');
    inputContainer.classList.add('task-input-container');

    const taskInput = document.createElement('input');
    taskInput.classList.add('task-input');
    taskInput.type = 'text';
    taskInput.placeholder = 'Введите вашу задачу...';

    const taskList = document.createElement('ul');
    taskList.classList.add('task-list');

    const clearButtonContainer = document.createElement('div');
    clearButtonContainer.classList.add('clear-button-container');

    // Кнопка для удаления ВСЕХ выполненных задач (Новый функционал ЛР №16)
    const deleteCompletedButton = document.createElement('button');
    deleteCompletedButton.classList.add('clear-button');
    deleteCompletedButton.textContent = 'Удалить выполненные';
    deleteCompletedButton.style.backgroundColor = '#ffc107'; // Желтый цвет для отличия
    deleteCompletedButton.style.color = '#333';

    const clearButton = document.createElement('button');
    clearButton.classList.add('clear-button');
    clearButton.textContent = 'Очистить список (все)';

    // Сборка структуры
    inputContainer.appendChild(taskInput);
    clearButtonContainer.appendChild(deleteCompletedButton); // Добавляем новую кнопку
    clearButtonContainer.appendChild(clearButton);
    container.appendChild(header);
    container.appendChild(inputContainer);
    container.appendChild(taskList);
    container.appendChild(clearButtonContainer);
    document.body.appendChild(container);


    // 3. Функции логики

    function createTaskElement(taskText) {
        const listItem = document.createElement('li');
        listItem.setAttribute('data-completed', 'false');

        const checkbox = document.createElement('span');
        checkbox.classList.add('task-checkbox');

        const taskTextSpan = document.createElement('span');
        taskTextSpan.classList.add('task-text');
        taskTextSpan.textContent = taskText;

        const controls = document.createElement('div');
        controls.classList.add('task-controls');

        const editButton = document.createElement('button');
        editButton.textContent = 'Редактировать';
        editButton.setAttribute('data-action', 'edit');

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Удалить';
        deleteButton.setAttribute('data-action', 'delete');

        controls.appendChild(editButton);
        controls.appendChild(deleteButton);
        
        listItem.appendChild(checkbox);
        listItem.appendChild(taskTextSpan);
        listItem.appendChild(controls);

        return listItem;
    }
    
    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') return;

        const listItem = createTaskElement(taskText);
        taskList.appendChild(listItem);
        taskInput.value = '';
    }

    function toggleTask(listItem) {
        const isCompleted = listItem.getAttribute('data-completed') === 'true';
        listItem.setAttribute('data-completed', String(!isCompleted));
        listItem.classList.toggle('completed', !isCompleted); 
        listItem.querySelector('.task-checkbox').classList.toggle('checked', !isCompleted);
    }
    
    function editTask(listItem) {
        const taskTextSpan = listItem.querySelector('.task-text');
        const currentText = taskTextSpan.textContent;
        const newText = prompt('Редактировать задачу:', currentText); 

        if (newText !== null && newText.trim() !== '') {
            taskTextSpan.textContent = newText.trim();
        }
    }

    function deleteTask(listItem) {
        taskList.removeChild(listItem);
    }

    function clearList() {
        if (confirm('Вы уверены, что хотите очистить ВЕСЬ список задач?')) {
            taskList.innerHTML = '';
        }
    }

    // НОВАЯ ФУНКЦИЯ для ЛР №16
    function deleteCompletedTasks() {
        // Выбираем все элементы <li> с классом 'completed'
        const completedTasks = taskList.querySelectorAll('li.completed');
        
        if (completedTasks.length === 0) {
            alert('Нет выполненных задач для удаления.');
            return;
        }
        
        if (confirm(`Вы уверены, что хотите удалить ${completedTasks.length} выполненных задач?`)) {
            // Удаляем каждый найденный элемент
            completedTasks.forEach(task => {
                taskList.removeChild(task);
            });
        }
    }


    // 4. Обработчики событий

    // Обработка нажатия Enter в поле ввода
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    // Обработка нажатия на кнопку "Очистить список (все)"
    clearButton.addEventListener('click', clearList);

    // Обработка нажатия на кнопку "Удалить выполненные" (Новый обработчик ЛР №16)
    deleteCompletedButton.addEventListener('click', deleteCompletedTasks);

    // Обработка событий внутри списка (Event Delegation)
    taskList.addEventListener('click', function(event) {
        let target = event.target;
        const listItem = target.closest('li');

        if (!listItem) return;

        // Нажатие на текст или чекбокс
        if (target.classList.contains('task-checkbox') || target.classList.contains('task-text')) {
             toggleTask(listItem);
        }
        
        // Кнопка "Редактировать"
        if (target.getAttribute('data-action') === 'edit') {
            editTask(listItem);
        }

        // Кнопка "Удалить"
        if (target.getAttribute('data-action') === 'delete') {
            deleteTask(listItem); // Функция удаления конкретной задачи
        }
    });

    // Добавляем тестовые задачи для наглядности
    taskList.appendChild(createTaskElement("Сдать ЛР №15 и №16"));
    taskList.appendChild(createTaskElement("Проверить функционал 'Удалить выполненные'"));
}

// Запускаем приложение после загрузки DOM
document.addEventListener('DOMContentLoaded', createToDoListApp);
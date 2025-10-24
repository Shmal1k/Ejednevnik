document.addEventListener('DOMContentLoaded', function() {
    const taskForm = document.getElementById('task-form');
    const tasksContainer = document.getElementById('tasks-container');

    taskForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const taskTitle = document.getElementById('task-title').value;
        const taskDescription = document.getElementById('task-description').value;

        if (taskTitle.trim() === '') {
            alert('Название задачи обязательно!');
            return;
        }


        const taskCard = document.createElement('div');
        taskCard.classList.add('task-card');

        const titleElement = document.createElement('p');
        titleElement.innerHTML = `Название: ${taskTitle}`;

        const descriptionElement = document.createElement('p');
        descriptionElement.innerHTML = `Описание: ${taskDescription}`;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Удалить';
        deleteButton.addEventListener('click', function() {
            taskCard.remove();
        });

        taskCard.appendChild(titleElement);
        taskCard.appendChild(descriptionElement);
        taskCard.appendChild(deleteButton);

        tasksContainer.appendChild(taskCard);


        document.getElementById('task-title').value = '';
        document.getElementById('task-description').value = '';
    });
});
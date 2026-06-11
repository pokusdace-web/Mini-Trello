let tasks = [];

if (localStorage.getItem('trello_tasks')) {
    tasks = JSON.parse(localStorage.getItem('trello_trello'));
} 

function saveCard(){
    localStorage.setItem('trello_tasks', JSON.stringify(tasks));
    renderCard()
}

function handleCreate(status){
    const titleInput = document.getElementById('todo-title');
    const descInput = document.getElementById('todo-desc');
    const dateInput = document.getElementById('todo-datetime');

    let formattedDate = "No deadline set";
    if(dateInput.value) {
        const d = new Date(dateInput.value);
        formattedDate = d.toLocaleString();
    }

    createCard(titleInput.value, descInput.value, formattedDate, status);
    titleInput.value = "";
    descInput.value = "";
    dateInput.value = "";
}

function createCard(title, description, datetime, status) {
    const newTask = {
        id: "task-" + Date.now(),
        title:title,
        description: description,
        datetime:datetime,
        status:status
    }
    tasks.push(newTask);
    saveCard();
}

function deleteCard(id) {
    tasks = tasks.filter(function(taskk) {
        return taskk.id !==id;
    })
    saveCard();
}

function updateCardDateTime(id) {
    const newDateTime = prompt("Enter new Date & Time!");
    if(newDateTime !== null && newDateTime.trim() !=="") {
        for (let i = 0; i < tasks.length; i++){
            if(tasks[i].id === id) {
                tasks[i].datetime = newDateTime;
                break;
            }
        }
        saveCard();
    }
}

function renderCard(){
    const todoContainer = document.getElementById('container-todo');
    const doingContainer = document.getElementById('container-doing');
    const doneContainer = document.getElementById('container-done');

    todoContainer = innerHTML = "";
    doingContainer = innerHTML = "";
    doneContainer = innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        const task = tasks[i];

        const cardHtml = `
        <div class="card" id="${tasks.id}" draggable="true" ondragstart="drag(event)">
          <h3>${task.title}</h3>
          <p>${task.description || 'No description provided'}</p>
          <span class="meta" ${task.datetime}</span>
          <div class="card-action">
            <button onclick="updateCardDateTime('${task.id}')">Edit Date</button>
            <button class="delete-btn" onclick="deleteCard('${task.id}')">Delete</button>
          </div>
        </div>
        `;

        if(task.status === 'todo') {
            todoContainer.innerHTML += cardHtml;
        } else if(task.status === 'doing'){
            doingContainer.innerHTML += cardHtml;
        } else if(task.status === 'done'){
            doneContainer.innerHTML += cardHtml;
        }
    }
}

function drag(event){
    event.dataTransfer.setData("text", event.target.id);
}

function allowDrop(event){
    event.preventDefault();

    const container = event.currentTarget;
    container.classList.add('drag-over');
}

function dragLeave(event){
    event.currentTarget.classList.remove('drag-over');
}

function drop(event){
    event.preventDefault();
    const container = event.currentTarget;
    container.classList.remove('drag-over');
}

const taskId = event.dataTransfer.getData("text");
 let newStatus = "todo";
 if(container.id === "container-doing"){
    newStatus = "doing";
 } else if (container.id === "container-done"){
    newStatus = "done"
 }

for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === taskId) {
        tasks[i].status = newStatus;
        break;
    }
}
saveCard();
renderCard();
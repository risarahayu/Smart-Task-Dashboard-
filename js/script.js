// add task
// show task
// delete task
// statistic task summary


const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const priority = document.getElementById('priority');
const taskContainer = document.getElementById('taskContainer');

const totalTask = document.getElementById('totalTask');
const completedTask = document.getElementById('completedTask');
const pendingTask = document.getElementById('pendingTask');

const BASE_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=5';

let tasks = [];
let editId = null;

taskForm.addEventListener('submit', function(e){
    e.preventDefault();
    const title = taskInput.value; 
    const prio = priority.value;

    if(editId===null){
        addTask(title, prio);
    } else {
        updateTask(title, prio);
    }

    taskForm.reset();
});





function addTask(title, priority){
    title = title.trim();

    if(!title){
        alert('Please enter a task');
        return;
    }     

    tasks.push({
        id: Date.now(),
        title,
        priority,
        completed: false
    })

    renderTask();
}

function renderTask(){
    taskContainer.innerHTML = '';

    tasks.forEach(task=>{
        taskContainer.innerHTML += `
        <div class="task ${task.completed ? 'completed' : ''}">
            <h3>${task.title}</h3>
            <p>Priority: ${task.priority}</p>
            <button onclick="toggleComplete(${task.id})">${task.completed ? 'Mark as Incomplete' : 'Mark as Complete'}</button>
            <button onclick="editTask(${task.id})">Edit</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
        </div>
        `
    })
}


function editTask(id){
    const task = tasks.find(task=>task.id === id);

    const {title, priority} = task;

    taskInput.value = title;
    priority.value = priority;
    editId = id;
    
    submitBtn.textContent = 'Update Task';

}

function updateTask(title, priority){
    tasks = tasks.map(task=>{
        if(task.id === editId){
            return {...task, title, priority};
        }
        return task;
    });
     editId = null;
     submitBtn.textContent = 'Add Task';
     renderTask();
}

function deleteTask(id){
    tasks = tasks.filter(task=>task.id !==id);
    renderTask();
}


function toggleComplete(id){
    tasks =  tasks.map(task=>{
        if(task.id === id){
            return {...task, completed: !task.completed};
        }
        return task;
    });
    renderTask();
}


// async function fetchTasks() {
//     try {
//         const response = await fetch(BASE_URL);
//         const data = await response.json();

//         tasks = data.map(task => {
//             return {
//                 id: task.id,
//                 title: task.title,
//                 priority: 'Medium',
//                 completed: task.completed
//             };
//         });

//         renderTask();
//         updateSummary();

//     } catch (error) {
//         console.log('Failed fetch tasks:', error);
//     }
// }

function updateSummary() {
    totalTask.textContent = tasks.length;

    const completed = tasks.filter(task => task.completed).length;
    completedTask.textContent = completed;

    const pending = tasks.length - completed;
    pendingTask.textContent = pending;
}


// async function addTask(title) {
//     const response = await fetch(BASE_URL,{
//         method: 'POST',
//         headers:{
//             'Content-Type': 'application/json'
//         },
//         body:JSON.stringify({
//             title: title,
//             completed: false
//         })
//     });
//     return await response.json();

// }
// fetchTasks();
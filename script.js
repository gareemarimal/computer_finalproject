const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

const totalCount = document.getElementById('totalCount');
const progressPercentage = document.getElementById('progressPercentage');
const statusText = document.getElementById('statusText');

let tasksCompleted = 0;

const progressCircle = document.querySelector('.progress-circle');

function updateProgress() {
    const total = taskList.children.length;
    
    totalCount.innerText = `${total} / 10`;
    
    let percent = total === 0 ? 0 : Math.round((tasksCompleted / total) * 100);
    if (percent > 100) percent = 100;
    
    progressPercentage.innerText = `${percent}%`;

    let degrees = percent * 3.6;
    progressCircle.style.background = `conic-gradient(#27ae60 ${degrees}deg, #ecf0f1 ${degrees}deg)`;

    if (total === 0) {
        statusText.innerText = "No Tasks Yet";
    } else if (percent < 100) {
        statusText.innerText = "Keep going!";
    } else {
        statusText.innerText = "All Done! 🏆";
    }
}
function addTask() {
    const text = taskInput.value.trim();
    if (text === "" || taskList.children.length >= 10) return;

    const li = document.createElement('li');
    li.className = "task-item";
    li.innerHTML = `
        <span>${text}</span>
        <button class="done-btn">Done</button>
    `;

    li.querySelector('.done-btn').addEventListener('click', function() {
        tasksCompleted++;
        li.style.opacity = "0.5";
        li.style.textDecoration = "line-through";
        this.remove(); 
        updateProgress();
    });

    taskList.appendChild(li);
    taskInput.value = "";
    updateProgress();
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') addTask(); });
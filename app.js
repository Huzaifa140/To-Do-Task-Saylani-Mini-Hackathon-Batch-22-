var newTask = document.getElementById("new-task");
var enterTask = document.getElementById("entertask");

var tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function addTask() {
    var userTask = newTask.value;

    if (userTask === "") {
        alert("Add Some Task");
    } else {
        tasks.push(userTask);

        saveTasks();
    }

    newTask.value = "";
    displayTask();
}


function displayTask() {
    enterTask.innerHTML = "";

    for (var i = 0; i < tasks.length; i++) {
        enterTask.innerHTML += `
        <li class="todo">
            <span class="todo__text">${tasks[i]}</span>

            <div class="todo__actions">
                <button type="button" class="icon-btn" 
                aria-label="Edit task" onclick="editTask(${i})">

                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                    </svg>

                </button>


                <button type="button" class="icon-btn icon-btn--danger" 
                aria-label="Delete task" onclick="deleteTask(${i})">

                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6" />
                    </svg>

                </button>

            </div>
        </li>`;
    }
}


function resetTask() {
    newTask.value = "";
}


function clearTask() {
    tasks = [];

    saveTasks();

    displayTask();
}


function editTask(index) {

    var userValue = prompt("Enter your Updated Task", tasks[index]);

    if (userValue !== null && userValue !== "") {

        tasks.splice(index, 1, userValue);


        saveTasks();
    }

    displayTask();
}


function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    displayTask();
}



function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


displayTask();
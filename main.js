import fs from "node:fs";

const STATUSES = ["todo", "in-progress", "done"];
const IMPORTANCES = ["low", "normal", "high"]; 


function validate(value, allowed, label) {
    if (!allowed.includes(value)) {
        throw new Error(`${label} must be one of: ${allowed.join(", ")}`);
    }
}

function loadTasks() {
    const data = fs.readFileSync("./task.json", "utf8");
    if (!data) {
        return [];
    }
    return JSON.parse(data);
}

function save(finalArray) {
    fs.writeFileSync("./task.json", JSON.stringify(finalArray, null, 2));
}

function addTask(task, status = "todo", importance = "normal") {
    if (!task) {
        console.log("enter a valid task");
        return;
    }
    validate(status, STATUSES, "status");           
    validate(importance, IMPORTANCES, "importance");

    let max = 0;
    const allTasks = loadTasks();
    for (const t of allTasks) {                     
        if (t.id > max) max = t.id;
    }
    allTasks.push({
        id: max + 1,
        task: task,
        status: status,
        importance: importance,
        createdAt: new Date().toLocaleDateString(), /
        updatedAt: null,
    });
    save(allTasks);
}

function deleteTaskbyName(taskName) {
    const allTasks = loadTasks();
    const newTasks = allTasks.filter(t => t.task !== taskName);
    save(newTasks);
}

function deleteTaskbyId(id) {
    const allTasks = loadTasks();
    const newTasks = allTasks.filter(t => t.id != id);
    save(newTasks);
}

function updateTask(id, thetask, status, importance) {
    if (status) validate(status, STATUSES, "status");
    if (importance) validate(importance, IMPORTANCES, "importance");

    const alltasks = loadTasks();
    for (const task of alltasks) {
        if (task.id == id) {
            if (thetask) task.task = thetask;
            if (status) task.status = status;
            if (importance) task.importance = importance;
            task.updatedAt = new Date().toLocaleDateString();
        }
    }
    save(alltasks);
}

function markaTask(id, status) {
    validate(status, STATUSES, "status");           

    const alltasks = loadTasks();
    for (const task of alltasks) {
        if (task.id == id) {
            task.status = status;
            task.updatedAt = new Date().toLocaleDateString();
        }
    }
    save(alltasks);
}

function listTasks(type = null) {
    if (type) validate(type, STATUSES, "status");   

    const allTasks = loadTasks();
    const shown = allTasks.filter(task => !type || task.status === type);

    if (shown.length === 0) {
        console.log("No tasks");
        return;
    }
    for (const task of shown) console.log(task);
}
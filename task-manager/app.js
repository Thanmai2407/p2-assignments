const fs=require("fs");
const path=require("path");

const filePath=path.join(__dirname,"tasks.json");

function readTasks(){
    const data=fs.readFileSync(filePath,"utf-8");
    return JSON.parse(data);
}

function writeTasks(tasks){
    fs.writeFileSync(filePath,JSON.stringify(tasks,null,2));
}

function listTasks(){
    const tasks=readTasks();
    if(tasks.length===0){
        console.log("No tasks found");
        return;
    }
    tasks.forEach(task=>{
        console.log(`${task.id} | ${task.label} | ${task.status}`);
    });
}

function addTask(label){
    if(!label){
        console.log("Please provide a task label")
        return;
    }
    const tasks=readTasks();
    const newTask={
        id:Date.now(),
        label:label,
        status:"pending",
    }
    tasks.push(newTask);
    writeTasks(tasks);

    console.log("Task added successfully");
}

function markTaskDone(id){
    if(!id){
        console.log("Please provide a task id");
        return;
    }
    const tasks=readTasks();
    let found=false;
    tasks.forEach(task=>{
        if(task.id===Number(id)){
            task.status="done";
            found=true;
        }
    });
    if(!found){
        console.log("Task not found");
        return;
    }
    writeTasks(tasks);
    console.log("Task marked as done");
}

function updateTask(id,newLabel){
    if(!id||!newLabel){
        console.log("Please provide the rquired things to update a task");
        return;
    }
    const tasks=readTasks();
    let found=false;
    tasks.forEach(task=>{
        if(task.id===Number(id)){
            task.label=newLabel;
            found=true;
        }
    });
    if(!found){
        console.log("Task not found")
        return;
    }
    writeTasks(tasks);
    console.log("Task updated successfully");
}

function removeTask(id){
    if(!id){
        console.log("Please provide a task id to remove");
        return;
    }
    const tasks=readTasks();
    const filteredTasks=tasks.filter(task=>task.id!==Number(id));
    if(filteredTasks.lenght===tasks.length){
        console.log("Task not found");
        return;
    }
    writeTasks(filteredTasks);
    console.log("Task removed successfully");
}

const command=process.argv[2];

if(command==="list") listTasks();
else if(command==="add"){
    const label=process.argv[3];
    addTask(label);
}
else if(command==="done"){
    const id=process.argv[3];
    markTaskDone(id);
}
else if(command==="update"){
    const id=process.argv[3];
    const newLabel=process.argv[4];
    updateTask(id,newLabel);
}
else if(command==="remove"){
    const id=process.argv[3];
    removeTask(id);
}
else{
    console.log("Unknown command");
}
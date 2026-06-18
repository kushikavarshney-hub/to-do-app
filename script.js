alert("JavaScript is loading.");
const taskInput=document.getElementById("taskInput");
const addTaskBtn=document.getElementById("addTaskBtn");
const taskList=document.getElementById("taskList");
addTaskBtn.addEventListener("click",addTask);
function addTask(){
const taskText=taskInput.value.trim();
if(taskText===""){
    alert("Please enter a task");
    return;
}
const li=document.createElement("li");
li.classList.add("task-item");
const taskSpan=document.createElement("span");
taskSpan.textContent=taskText;
taskSpan.addEventListener("click",()=>{
    taskSpan.classList.toogle("completed");
});
const buttonContainer=document.createElement("div");
buttonContainer.classList.add("task-buttons");
const editBtn=document.createElement("button");
editBtn.textContent="Edit";
editBtn.addEventListener("click",()=>{
    const newTask=prompt("Edit Task:",taskSpan.textContent);
    if(newTask!==null && newTask.trim()!==""){
        taskSpan.textContent=newTask;

    }
});
const deleteBtn=document.createElement("button");
deleteBtn.textContent="Delete";
deleteBtn.addEventListener("click",()=>{
    li.remove();
});
buttonContainer.appendChild(editBtn);
buttonContainer.appendChild(deleteBtn);
li.appendChild(taskSpan);
li.appendChild(buttonContainer);
taskList.appendChild(li);
taskInput.value="";
}
let task={
    title:"Study JS",
    completed:false
};
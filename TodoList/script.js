function addTask(){
    const newTask=document.createElement('li')
    const taskList=document.getElementById('taskList')
    const input=document.getElementById('inputTask');
    if(input.value.trim()=="") return;
    taskList.appendChild(newTask)
    newTask.textContent=document.getElementById('inputTask').value
    document.getElementById('inputTask').value=""
    deleteTask(newTask)
}

function deleteTask(newTask){
    const deletebtn=document.createElement('button')
    deletebtn.textContent="Delete"
    newTask.appendChild(deletebtn)
    deletebtn.onclick=function(){
        newTask.remove();
    }
}
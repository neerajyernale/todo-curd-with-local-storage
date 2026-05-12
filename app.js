const cl = console.log;
let  todoForm = document.getElementById('todoForm');
let todoInputControl= document.getElementById('todoInput'); 
let addStdBtnControl = document.getElementById('addStuBtn');
let updateStuBtnControl= document.getElementById('updateStuBtn');
let  todoList = document.getElementById('todoList');


let todoArr=[];

if(localStorage.getItem('todoArr')){
    todoArr = JSON.parse(localStorage.getItem('todoArr'))
}

// read functionality
function templating(arr) {
  let result = '';
  arr.forEach(obj => {
    result += `
      <li class="list-group-item d-flex justify-content-between align-items-center" id="${obj.id}">
        <strong>${obj.fText}</strong>
        <div>
          <i class="fa-solid fa-pen-to-square fa-2x text-primary" role="button" onClick="onEdit(this)"></i>
          <i class="fa-solid fa-trash fa-2x text-danger" role="button" onClick="onRemove(this)"></i>
        </div>
      </li>`;
  });
  todoList.innerHTML = result;
}

 templating(todoArr);

   function onTodoSubmmit(eve){}
   function onTodoUpdate(e){}



    
   function onRemove(e){

    let ld = e.closest('li').id;

    let index = todoArr.findIndex(todo => {
        return todo.id === ld;
    });

    todoArr.splice(index,1);

    e.closest('li').remove();
}









    todoForm.addEventListener('submit',onTodoSubmmit)
    updateStuBt.addEventListener('clcik',onTodoUpdate)
const cl = console.log;

let todoForm = document.getElementById('todoForm');

let todoInputControl = document.getElementById('todoInput'); 

let addStdBtnControl = document.getElementById('addStuBtn');

let updateStuBtnControl = document.getElementById('updateStuBtn');

let todoList = document.getElementById('todoList');


// ======================================
// GET DATA FROM LOCAL STORAGE
// ======================================

let todoArr = [];

if(localStorage.getItem("todoArr")){

    todoArr = JSON.parse(localStorage.getItem("todoArr"));

}else{

    todoArr = [
        { id: "1", todoItem: "Learn JavaScript" },
        { id: "2", todoItem: "Build ToDo App" },
        { id: "3", todoItem: "Practice Bootstrap" }
    ];

localStorage.setItem("todoArr",JSON.stringify(todoArr))
}


// ======================================
// READ FUNCTIONALITY
// ======================================

function templating(arr) {

  let result = '';

  arr.forEach(obj => {

    result += `
      <li 
        class="list-group-item d-flex justify-content-between align-items-center" 
        id="${obj.id}">

        <strong>${obj.todoItem}</strong>

        <div>

          <i 
            class="fa-solid fa-pen-to-square fa-2x text-primary" 
            role="button" 
            onClick="onEdit(this)">
          </i>

          <i 
            class="fa-solid fa-trash fa-2x text-danger" 
            role="button" 
            onClick="onRemove(this)">
          </i>

        </div>

      </li>`;
  });

  todoList.innerHTML = result;
}

templating(todoArr);


// ======================================
// CREATE FUNCTIONALITY
// ======================================

function onTodoSubmmit(eve){

    eve.preventDefault();

    let new_TODO = {

        id: Date.now().toString(),

        todoItem: todoInputControl.value
    };

    todoArr.push(new_TODO);

    localStorage.setItem("todoArr", JSON.stringify(todoArr));

    let li = document.createElement('li');

    li.id = new_TODO.id;

    li.className = "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `
        <strong>${new_TODO.todoItem}</strong>

        <div>

          <i 
            class="fa-solid fa-pen-to-square fa-2x text-primary" 
            role="button" 
            onClick="onEdit(this)">
          </i>

          <i 
            class="fa-solid fa-trash fa-2x text-danger" 
            role="button" 
            onClick="onRemove(this)">
          </i>

        </div>
    `;

    todoList.append(li);

    todoForm.reset();
}


// ======================================
// REMOVE FUNCTIONALITY
// ======================================

function onRemove(e){

    let ld = e.closest('li').id;

    let index = todoArr.findIndex(todo => {

        return todo.id === ld;
    });

    todoArr.splice(index,1);

    localStorage.setItem("todoArr", JSON.stringify(todoArr));

    e.closest('li').remove();
}


// ======================================
// EDIT FUNCTIONALITY
// ======================================

let EDIT_ID;

function onEdit(e){

    EDIT_ID = e.closest('li').id;

    let EDIT_OBJ = todoArr.find(todo => {

        return todo.id === EDIT_ID;
    });

    todoInputControl.value = EDIT_OBJ.todoItem;

    addStdBtnControl.classList.add('d-none');

    updateStuBtnControl.classList.remove('d-none');
}


// ======================================
// UPDATE FUNCTIONALITY
// ======================================


// ======================================
// EVENT LISTENERS
// ======================================

todoForm.addEventListener('submit', onTodoSubmmit);

updateStuBtnControl.addEventListener('click', onTodoUpdate);
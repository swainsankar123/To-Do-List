// access dom elements
const todoInput = document.querySelector('#todo-input');
const addTodoButton = document.querySelector('#add-todo');
const todoList = document.querySelector('#todo-list');

//  access local storage
let save=localStorage.getItem('todos');
let todos = save ? JSON.parse(save) : [];

// save todos to local storage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// create a new todo item
function createTodoItem(todo,index) {
    const li = document.createElement('li');

// create a checkbox for the todo item
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener('change', () => {
        todo.completed= checkbox.checked;

        todospan.style.textDecoration = todo.completed ? "line-through" : "none";
        saveTodos();
    });

// create a span for the todo text
    const  todospan = document.createElement('span');
    todospan.textContent = todo.text;
    todospan.style.textDecoration = '0 8px ';
if(todo.completed){
    todospan.style.textDecoration = todo.completed ? "line-through" : "none";
}

    todospan.addEventListener("dblclick" , ()=> {
        const newtodo = prompt("Edit your todo", todo.text);
        if (newtodo !== null) {
            todo.text = newtodo.trim();
            todospan.textContent = todo.text;
            saveTodos();
        }
    });


// create a delete button for the todo item
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => {
        todos.splice(index, 1);
        render();
         saveTodos();
    })

// append the checkbox, span, and delete button to the list item
    li.appendChild(checkbox);
    li.appendChild(todospan);
    li.appendChild(deleteButton);
    return li
}


// render the todo list
function render() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const todoItem = createTodoItem(todo, index);
        todoList.appendChild(todoItem);
    });
}

// add a new todo item
const addTodo = () => {
    const todoText = todoInput.value.trim();
    if (todoText !== '') {
        todos.push({text : todoText, completed:false});
        todoInput.value= '';
        saveTodos();
        render();
    }
};

addTodoButton.addEventListener('click', addTodo);
// todoInput.addEventListener('keypress', (event) => {
//     if (event.key === 'Enter') {
//         addTodo();
//     }
// });

// initial render
render();
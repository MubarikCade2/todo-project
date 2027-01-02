
// Model 


const todoList = JSON.parse(localStorage.getItem('Todo')) || [];

function saveTodoStorage(){
localStorage.setItem('Todo', JSON.stringify(todoList));
}


function validateTodo(name, date ){

      // validation code 
    if(name === '' || date === ''){

      return 'Please fill both Todo name and Todo Date!'; 
   
    }

    const isDuplicate = todoList.some((todo) => {
    return todo.name === name  &&  todo.date === date;
    });


    if (isDuplicate) {
    return 'This Todo already exists!'; 
    }

    const currentDate = new Date();
    const newDate = currentDate.toISOString().split('T')[0];

    if(date < newDate){
    return 'Past date is not allowed!';
    
 }
return true;
}


function addTodo(name, date){
  todoList.push({name, date});
}

function deleteTodo(index){
  todoList.splice(index, 1);
}
let editingIndex = null;
function updateTodo(name, date){
  todoList[editingIndex].name = name;
  todoList[editingIndex].date = date;
  saveTodoStorage();
  todoName.value = '';
  todoDate.value = '';
  renderTodoHtml();
}


// View Part
const todoName = document.querySelector('.js-add-name');
const todoDate = document.querySelector('.js-add-date');
const addButton = document.querySelector('.js-add-button');
const displayTodo = document.querySelector('.displayTodo'); 
const messageEle = document.querySelector('.js-error-handle');


function renderTodoHtml(){

 const result = todoList.map((todo, index) => {
return `
   <div class="todo-container">
    <span class="todo-name-text">${todo.name}</span>
    <span class="todo-date-num">  ${todo.date}</span>
    <button data-index="${index}" class="edit-button"> Edit </button> 
    <button data-index="${index}" class="js-delete-button delete-button"> Delete </button>
    </div>
  `
}).join('');
displayTodo.innerHTML = result; 
}

renderTodoHtml();

let time;

function showErrors(message){

    messageEle.textContent = message;

      clearTimeout(time);

      time = setTimeout(() => {

    messageEle.textContent = ''; // we can also display none
    }, 3000)
  return ;
}



// Controller 


// Add New todo code is here... 
addButton.addEventListener('click', () => {
const name = todoName.value.trim().toLowerCase(); 
const date = todoDate.value; 

 let message = validateTodo(name, date);

if (message !== true){
  showErrors(message);
  return;
}

if(editingIndex === null){
addTodo(name, date)
saveTodoStorage();
todoName.value = '';
todoDate.value = '';
renderTodoHtml();
}

else{

updateTodo(name, date)
addButton.textContent = 'Add';
}


}); 


// Todo Delete 


displayTodo.addEventListener('click', (event) => {
  // catch clicked button 
 const button = event.target.closest('.delete-button'); 
if(!button) return;
const index =  Number(button.dataset.index);
deleteTodo(index); // rund todo delete funcionn inside model 
saveTodoStorage(); 
renderTodoHtml(); // tell the view to render html 
});


// my button is like this 
// Todo Edit 

displayTodo.addEventListener('click', (event) => {
  const editButton = event.target.closest('.edit-button');
  if(!editButton) return;
  const index = Number(editButton.dataset.index); 
   editingIndex = index;

const selectedTodo = todoList[index];
todoName.value = selectedTodo.name;
todoDate.value = selectedTodo.date;

addButton.textContent = 'Update'; 
}); 
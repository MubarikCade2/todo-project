
// Model 


const todoList = [{
  name: 'Start Quran',
  date: '2026-11-03'
}, 

{
  name: 'Read Quran',
  date: '2026-11-05'
},

{
  name: 'Start Exercise',
  date: '2026-12-01'
},

{
  name: 'Compelete Exercise',
  date: '2026-12-06'
},
{
  name: 'Start Reading',
  date: '2026-12-16'
}, 
{
  name: 'Compelete Reading',
  date: '2026-12-29'
},
{
  name: 'Go Vacation',
  date: '2026-12-30'
},
{
  name: 'Start Quran',
  date: '2026-11-03'
}, 

{
  name: 'Start Exercise',
  date: '2026-12-01'
}

];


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
    <button data-index="${index}" class="delete-button"> Delete </button>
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

addTodo(name, date);

todoName.value = '';
todoDate.value = '';
renderTodoHtml();

}); 


// Todo Delete 
 
displayTodo.addEventListener('click', (event) => {
  // catch clicked button 
 const button = event.target.closest('button'); 
if(!button) return;
const index =  Number(button.dataset.index);
deleteTodo(index); // rund todo delete funcionn inside model 
renderTodoHtml(); // tell the view to render html 
});

// 


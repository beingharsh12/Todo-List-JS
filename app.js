const input = document.getElementById('todo-input');
const addButton = document.getElementById('add-button'); 
const container = document.querySelector('.todo');

const items = [];

function addItem() {
    if(input.value == '') {
        alert('Please enter a todo item');
    } else{

       const newElement = document.createElement('ul');
       newElement.innerHTML = `<li>${input.value} <i class="fa-solid fa-trash"></i></li>`;
       container.appendChild(newElement);
       input.value = ''; 
       newElement.querySelector('i').addEventListener('click', remove);
       function remove() {
        newElement.remove();
    }
    }
}
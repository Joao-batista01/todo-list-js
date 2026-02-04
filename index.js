const input = document.querySelector('#taskInput')
const button = document.querySelector('#addBtn')
const counter = document.querySelector('#counter')
const list = document.querySelector('#taskList')

button.addEventListener('click', function(){
    const texto = input.value 
    if (texto ===''){return}

    const li = document.createElement('li')
    li.textContent = texto
  
    li.addEventListener('click', function(){
        li.classList.toggle('done')
    })

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '❌';

    deleteBtn.addEventListener('click', function(){
        li.remove()
        atualizarContador()
    })

    li.append(deleteBtn)



    list.append(li)
    atualizarContador()
    input.value = ''
})

    function atualizarContador(){
        const total = list.children.length
        counter.textContent = `${total} tarefa(s)`;
    
}


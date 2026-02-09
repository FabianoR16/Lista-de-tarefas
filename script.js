let listElement = document.querySelector("#app ul");
let inputElement = document.querySelector("#app input");
let buttonElement = document.querySelector("#app button");

let task = JSON.parse(localStorage.getItem("@listaTarefas")) || []; 

function renderTask() {
  listElement.innerHTML = ""; // LIMPA O CONTEUDO DA listElement

  task.map((todo) => {
    // PERCORRE CADA TAREFA DO TO-DO
    let liElement = document.createElement("li"); // CRIA O <LI> </LI>
    let taskText = document.createTextNode(todo); // CRIA UM TEXTO DIGITADO PELO USUARIO

    let linkElement = document.createElement("img"); // CRIA O ELEMENTO <A></A>
    linkElement.setAttribute("src", "img/lixeira.png"); // SETA AS ATRIBUIÇOES DA TAG <A></A> COMO O HREF QUE É O DIRECIONAMENTO

    let linkText = document.createTextNode("Excluir"); // Cria o texto "Excluir"
    linkElement.appendChild(linkText); // Coloca esse texto dentro do linkElement

    let position = task.indexOf(todo);

    linkElement.classList.add("delete-icon");
    
    linkElement.setAttribute("onclick", `deleteTask(${position})`);

    liElement.appendChild(taskText); // COLOCA O TEXTO DENTRO DA LI
    liElement.appendChild(linkElement); // Link element entra dentro da li e fazendo a tag <A></A>
    listElement.appendChild(liElement); // COLOCA A LI DENTRO DA UL
  });
}

renderTask()

function addTask() {
  if (inputElement === "") {
    // verifica se o usuario deixar o campo em branco
    alert("Adicione uma tarefa!");
  } else {
    // senao
    let newTask = inputElement.value; // cria uma tarefa

    task.push(newTask); // adiciona uma tarefa com .push
    inputElement.value = ""; // deixa o elemento vazio

    renderTask(); // invoca a função que percorre a tarefe e cria a li e aparece o texto do usuario na tela
    save();
  }
}



buttonElement.onclick = addTask; // quando clica no button ele adiciona uma nova tarefa

function deleteTask(position) { // (position) é um arg/variavel que pega a posição do item da array, ex: 0,1,2,3,4,5...
  task.splice(position, 1); // acessa a variavel task o .splice RETIRA um item da lista junto com o position para pegar o ID do item
  renderTask(); // chama a função para aparecer na tela que saiu a tarefa
  save(); // chama a funcão para salvar no dispositivo do usuario 
}


function save(){
    localStorage.setItem("@listaTarefas", JSON.stringify(task)) // é um save no dispositivo do usuario. o JSON.STRINGFY converte a task para uma string
}
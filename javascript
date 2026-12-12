const formulario = document.getElementById("formTarefa");
const input = document.getElementById("inputTarefa");
const lista = document.getElementById("listaTarefas");

const chave = "minhasTarefas";

let tarefas = JSON.parse(localStorage.getItem(chave)) || [];

function salvarTarefas() {
    localStorage.setItem(chave, JSON.stringify(tarefas));
}

function adicionarTarefa(texto) {
    const tarefa = {
        id: Date.now(),
        texto: texto.trim(),
        concluida: false
    };

    tarefas.push(tarefa);
    salvarTarefas();
    renderizarTarefas();
}

function alternarTarefa(id) {
    tarefas = tarefas.map(tarefa => {
        if (tarefa.id === id) {
            return { ...tarefa, concluida: !tarefa.concluida };
        }
        return tarefa;
    });

    salvarTarefas();
    renderizarTarefas();
}

function removerTarefa(id) {
    tarefas = tarefas.filter(tarefa => tarefa.id !== id);

    salvarTarefas();
    renderizarTarefas();
}

function renderizarTarefas() {
    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<li>Não há tarefas cadastradas.</li>";
        return;
    }

    tarefas.forEach(tarefa => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tarefa.concluida;

        const span = document.createElement("span");
        span.textContent = tarefa.texto;

        if (tarefa.concluida) {
            span.classList.add("concluida");
        }

        const botao = document.createElement("button");
        botao.textContent = "Excluir";

        checkbox.addEventListener("change", () => {
            alternarTarefa(tarefa.id);
        });

        botao.addEventListener("click", () => {
            removerTarefa(tarefa.id);
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(botao);

        lista.appendChild(li);
    });
}

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    if (input.value.trim() === "") {
        return;
    }

    adicionarTarefa(input.value);

    input.value = "";
    input.focus();
});

renderizarTarefas();


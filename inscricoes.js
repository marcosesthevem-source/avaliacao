const usuarios = getData("usuarios");
const eventos = getData("evento");

const selectUsuarios = document.getElementById("usuarios");
const selectEvento = document.getElementById("evento");


usuarios.forEach(user => {
    const option = document.createElement("option");
    option.value = user.nome;
    option.textContent = user.nome;
    selectUsuarios.appendChild(option);
});

eventos.forEach(ev => {
    const option = document.createElement("option");
    option.value = ev.titulo;
    option.textContent = ev.titulo;
    selectEvento.appendChild(option);
});


let evento = getData("evento");

function render() {
  const listEvent = document.getElementById("listEvent");
  listEvent.innerHTML = "";

  evento.forEach((u, i) => {
    listEvent.innerHTML += `
      <div>
        ${u.titulo} - ${u.data}
        <button onclick="remover(${i})">X</button>
      </div>
    `;
  });
}

function remover(i) {
  evento.splice(i, 1);
  saveData("evento", evento);
  //
  render();
}

document.getElementById("title").addEventListener("submit", e => {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const data = document.getElementById("data").value;

  evento.push({ titulo, data });
  saveData("evento", evento);

  e.target.reset();
  render();
});

function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}



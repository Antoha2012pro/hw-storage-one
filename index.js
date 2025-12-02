const btnAddEl = document.getElementById('btn');

const notes = JSON.parse(localStorage.getItem("notesIvana")) || [];

btnAddEl.addEventListener('click', () => {
    const text = prompt("Введіть назву нотатки: ");
    if (!text) return;
    notes.push(
        {
            id: Date.now(),
            text,
            column: 'to-do'
        }
    );
    console.log(notes);
    

    localStorage.setItem("notesIvana", JSON.stringify(notes));
    render();
});

function render() {
    document.querySelectorAll('.column').forEach(item => {
        item.innerHTML = `<h2>${item.querySelector('h2').innerText}</h2>`;
    });
    notes.forEach(item => {
        const newDivEl = document.createElement('div');
        newDivEl.classList.add('note');
        newDivEl.draggable = true;
        newDivEl.innerText = item.text;
        newDivEl.dataset.id = item.id;

        // Запам'ятає id обранного елемента під час початку перенесення
        newDivEl.ondragstart = () => event.dataTransfer.setData("id", item.id);
    
        document.querySelector(`[data-col="${item.column}"]`).appendChild(newDivEl);
    });
};

render();
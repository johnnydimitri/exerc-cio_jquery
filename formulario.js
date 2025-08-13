document.getElementById('form').addEventListener('submit', function(e) {
    e.preventDefault();

    const valor = document.getElementById('tarefa').value;

    if (valor.trim() !== '') {
        const novoTexto = document.createElement('p');
        novoTexto.textContent = valor;

        novoTexto.addEventListener('click', function() {
            this.style.textDecoration = 'line-through';
        });

        document.getElementById('novo').appendChild(novoTexto);
        document.getElementById('tarefa').value = '';
    }
});

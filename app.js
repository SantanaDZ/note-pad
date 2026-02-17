// Referências dos elementos
const inputTitulo = document.getElementById('tituloNota');
const inputCorpo = document.getElementById('corpoNota');
const listaUl = document.getElementById('listaNotas');

// Inicialização: Busca dados ou cria array vazio
let notas = JSON.parse(localStorage.getItem('minhas_notas_v2')) || [];
renderizarNotas();

function adicionarNota() {
    const titulo = inputTitulo.value.trim();
    const texto = inputCorpo.value.trim();

    // Validação básica
    if (titulo === "" || texto === "") {
        alert("Preencha o título e o corpo da nota!");
        return;
    }

    // Verifica se o título já existe
    if (notas.some(n => n.titulo.toLowerCase() === titulo.toLowerCase())) {
        alert("Já existe uma nota com este título!");
        return;
    }

    // Criação do objeto unificado (Requisito b e e)
    const novaNota = {
        id: Date.now(),
        titulo: titulo,
        texto: texto
    };

    // Adiciona ao array e persiste
    notas.push(novaNota);
    salvarDados();
    
    // Limpa os campos e atualiza a tela
    inputTitulo.value = "";
    inputCorpo.value = "";
    renderizarNotas();
}

function renderizarNotas() {
    listaUl.innerHTML = "";

    notas.forEach(nota => {
        const li = document.createElement('li');
        li.className = "nota-item";
        
        // Exibição unificada do Título + Texto
        li.innerHTML = `
            <h3>${nota.titulo}</h3>
            <p>${nota.texto}</p>
            <button class="remove-btn" onclick="removerNota(${nota.id})">Excluir Nota</button>
        `;
        listaUl.appendChild(li);
    });
}

function removerNota(id) {
    if (confirm("Deseja realmente excluir esta nota?")) {
        notas = notas.filter(n => n.id !== id);
        salvarDados();
        renderizarNotas();
    }
}

function salvarDados() {
    // Transforma o objeto em string para o Local Storage
    localStorage.setItem('minhas_notas_v2', JSON.stringify(notas));
}
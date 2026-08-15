let idEmEdicao = null;
let produtosAtuais = []; // Guarda a lista vinda do banco para permitir ordenação em memória
let ordemAscendente = true; // Controla a direção da ordenação
let filtroEstoqueAtivo = false

// 1. CARREGAR PRODUTOS DO BANCO (GET)
async function carregarProdutos() {
    const resposta = await fetch('/api/produtos');
    produtosAtuais = await resposta.json();
    
    renderizarTabela(produtosAtuais);
    atualizarDashboard(produtosAtuais);
}

// 2. RENDERIZAR A TABELA NA TELA
function renderizarTabela(listaProdutos) {
    const tbody = document.getElementById('tabelaProdutos');
    tbody.innerHTML = ''; 

    listaProdutos.forEach(produto => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${produto.id}</td>
            <td>${produto.nome}</td>
            <td>${produto.qtd}</td>
            <td>R$ ${produto.preco.toFixed(2)}</td>
            <td>
                <button class="btn-editar" onclick="prepararEdicao(${produto.id}, '${produto.nome}', ${produto.qtd}, ${produto.preco})">Editar</button>
                <button class="btn-deletar" onclick="deletarProduto(${produto.id})">Excluir</button>
            </td>
        `;
        tbody.appendChild(linha);
    });
}

// 3. DASHBOARD DE RESUMO
function atualizarDashboard(produtos) {
    const totalTipos = produtos.length;
    
    // Soma a quantidade total de itens físicos no estoque
    const totalItens = produtos.reduce((soma, prod) => soma + prod.qtd, 0);
    
    // Calcula o valor total financeiro acumulado em estoque (qtd * preco)
    const valorTotal = produtos.reduce((soma, prod) => soma + (prod.qtd * prod.preco), 0);
    
    // Conta quantos produtos têm menos de 5 unidades em estoque
    const estoqueBaixo = produtos.filter(prod => prod.qtd < 5).length;

    document.getElementById('cardTotalTipos').innerText = totalTipos;
    document.getElementById('cardTotalItens').innerText = totalItens;
    document.getElementById('cardValorTotal').innerText = `R$ ${valorTotal.toFixed(2)}`;
    document.getElementById('cardEstoqueBaixo').innerText = estoqueBaixo;
}

// 3.1 FUNÇÃO DE FILTRO DO CARD DE ESTOQUE BAIXO
function filtrarEstoqueBaixo() {
    const card = document.getElementById('cardAlerta');
    
    filtroEstoqueAtivo = !filtroEstoqueAtivo; 

    if (filtroEstoqueAtivo) {
        const produtosBaixoEstoque = produtosAtuais.filter(prod => prod.qtd < 5);
        renderizarTabela(produtosBaixoEstoque);
        
        card.style.backgroundColor = '#fadbd8';
    } else {
        renderizarTabela(produtosAtuais);
        
        card.style.backgroundColor = '#eef2f5';
    }
}

// 4. ORDENAÇÃO DA TABELA
function ordenarTabela(campo) {
    ordemAscendente = !ordemAscendente; // Inverte a ordem a cada clique

    produtosAtuais.sort((a, b) => {
        if (ordemAscendente) {
            return a[campo] - b[campo]; // Do menor para o maior
        } else {
            return b[campo] - a[campo]; // Do maior para o menor
        }
    });

    renderizarTabela(produtosAtuais);
}

// 5. FILTRO DE PESQUISA POR NOME
function filtrarProdutos() {
    const termoBusca = document.getElementById('campoBusca').value.toLowerCase();
        
    let listaParaFiltrar = produtosAtuais;
    if (filtroEstoqueAtivo) {
        listaParaFiltrar = produtosAtuais.filter(prod => prod.qtd < 5);
    }

    const produtosFiltrados = listaParaFiltrar.filter(produto => 
        produto.nome.toLowerCase().includes(termoBusca)
    );

    renderizarTabela(produtosFiltrados);
}

// 6. CONTROLE DE EDIÇÃO E FORMULÁRIO (POST / PUT)
function prepararEdicao(id, nome, qtd, preco) {
    idEmEdicao = id;
    document.getElementById('nome').value = nome;
    document.getElementById('qtd').value = qtd;
    document.getElementById('preco').value = preco;

    document.getElementById('btnSubmit').innerText = 'Salvar Alterações';
    document.getElementById('btnCancelar').style.display = 'inline-block';
}

function limparModoEdicao() {
    idEmEdicao = null;
    document.getElementById('formProduto').reset();
    document.getElementById('btnSubmit').innerText = 'Adicionar Produto';
    document.getElementById('btnCancelar').style.display = 'none';
}

document.getElementById('formProduto').addEventListener('submit', async (evento) => {
    evento.preventDefault(); 

    const nome = document.getElementById('nome').value;
    const qtd = parseInt(document.getElementById('qtd').value);
    const preco = parseFloat(document.getElementById('preco').value);

    if (idEmEdicao !== null) {
        await fetch(`/api/produtos/${idEmEdicao}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, qtd, preco })
        });
    } else {
        await fetch('/api/produtos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, qtd, preco })
        });
    }

    limparModoEdicao();
    carregarProdutos(); 
});

// 7. EXCLUSÃO (DELETE)
async function deletarProduto(id_do_produto) {
    if(confirm('Tem certeza que deseja apagar este produto?')) {
        await fetch(`/api/produtos/${id_do_produto}`, { method: 'DELETE' });
        carregarProdutos(); 
    }
}

carregarProdutos();
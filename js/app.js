// variáveis 


// Principal função 
function comprar() {
    let quantidade = document.getElementById('qtd').value; // coletando quantidade a comprar
    let tipoIngresso = document.getElementById('tipo-ingresso').value; // coletando o tipo de ingresso
    let tipoIngressoLista = document.getElementById('tipo-ingresso').textContent; // coletando a lista de ingresso

    // validando se quantiade não está vazio
    if (isNaN(quantidade) || quantidade <= 0) {
        alert("Por favor, insira uma quantidade válida.");
        return;
    }

    comprarIngresso(tipoIngresso, quantidade);

    document.getElementById('qtd').value = ''; // zerando a quantidade
}

function comprarIngresso(tipoIngresso, quantidade) {
    let qtdIngresso = parseInt(document.getElementById(`qtd-${tipoIngresso}`).textContent);
    if (qtdIngresso < quantidade) {
        alert('Quantiade superiror ao disponível');
        return
    } else {
        let qtdIngresso = parseInt(document.getElementById(`qtd-${tipoIngresso}`).textContent);
        qtdIngresso = qtdIngresso - quantidade;
        document.getElementById(`qtd-${tipoIngresso}`).textContent = qtdIngresso;
        alert('Compra realizada com sucesso!');
    }
}

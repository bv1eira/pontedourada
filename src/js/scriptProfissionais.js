
document.getElementById('cpf').addEventListener('input', function (e) {
    let valor = e.target.value;
    // Remove tudo que não é número
    valor = valor.replace(/\D/g, '');
    // Aplica a máscara de CPF
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    e.target.value = valor;
});


function cadastrar() {
    alert("Funcionário Cadastrado com sucesso!!!")

    window.location.href = "paginaPrincipal.html";
}


let saldo = 1000;  
let nomeUser = "";
const senhaCorreta = 3589;

let extrato = [
    "Depósito: R$ 500",
    "Compra: Padaria - R$ 20",
    "Compra: Uber - R$ 15",
    "Depósito: R$ 200",
];

function validarSenha() {
    let senha = Number(prompt("Digite sua senha:"));
    if (senha !== senhaCorreta) {
        alert("Senha incorreta! Tente novamente.");
        return false;
    }
    return true;
}

function inicio() {
    let opcao = Number(prompt(
        `Escolha uma opção:
1 - Saldo
2 - Extrato
3 - Saque
4 - Depósito
5 - Transferência
6 - Sair`
    ));

    switch (opcao) {
        case 1:
            verSaldo();
            break;
        case 2:
            verExtrato();
            break;
        case 3:
            saque();
            break;
        case 4:
            deposito();
            break;
        case 5:
            transferencia();
            break;
        case 6:
            sair();
            break;
        default:
            erro();
            break;
    }
}

function verSaldo() {
    if (!validarSenha()) return verSaldo();

    alert(`Seu saldo atual é: R$ ${saldo}`);
    inicio();
}

function verExtrato() {
    if (!validarSenha()) return verExtrato();

    let lista = extrato.join("\n");
    alert("📄 EXTRATO:\n\n" + lista);
    inicio();
}

function saque() {
    if (!validarSenha()) return saque();

    let valor = Number(prompt("Quanto deseja sacar?"));

    if (valor <= 0) {
        alert("Operação não autorizada.");
        return inicio();
    }

    if (valor > saldo) {
        alert("Operação não autorizada. Saldo insuficiente.");
        return inicio();
    }

    saldo -= valor;
    extrato.push(`Saque: - R$ ${valor}`);
    alert(`Saque realizado! Novo saldo: R$ ${saldo}`);

    inicio();
}

function deposito() {
    let valor = Number(prompt("Digite o valor do depósito:"));

    if (valor <= 0) {
        alert("Operação não autorizada.");
        return inicio();
    }

    saldo += valor;
    extrato.push(`Depósito: + R$ ${valor}`);

    alert(`Depósito realizado! Novo saldo: R$ ${saldo}`);
    inicio();
}

function transferencia() {
    if (!validarSenha()) return transferencia();

    let conta = prompt("Digite o número da conta de destino:");

    if (!/^[0-9]+$/.test(conta)) {
        alert("Número de conta inválido!");
        return inicio();
    }

    let valor = Number(prompt("Valor da transferência:"));

    if (valor <= 0) {
        alert("Operação não autorizada.");
        return inicio();
    }

    if (valor > saldo) {
        alert("Operação não autorizada. Saldo insuficiente.");
        return inicio();
    }

    saldo -= valor;
    extrato.push(`Transferência p/ conta ${conta}: - R$ ${valor}`);

    alert(`Transferência concluída! Novo saldo: R$ ${saldo}`);
    inicio();
}

function sair() {
    alert(`${nomeUser}, foi um prazer ter você por aqui!`);
}

function erro() {
    alert("Opção inválida! Escolha uma das opções:\n1-Saldo\n2-Extrato\n3-Saque\n4-Depósito\n5-Transferência\n6-Sair");
    inicio();
}

// Saudação inicial
window.onload = function () {
    nomeUser = prompt("Olá! Qual seu nome?");
    alert(`Olá ${nomeUser}, é um prazer ter você por aqui!`);
};

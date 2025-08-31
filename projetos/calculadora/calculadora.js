
// Função para inserir números ou operadores no visor
function insert(num) {
    document.getElementById('calc-display').value += num;
}

// Função para limpar o visor
function clean() {
    document.getElementById('calc-display').value = "";
}

// Função para calcular a expressão do visor
function calculate() {
    try {
        // Avalia a expressão digitada (ex: "2+3*4")
        let result = eval(document.getElementById('calc-display').value);
        document.getElementById('calc-display').value = result;
    } catch {
        // Caso a expressão seja inválida, exibe alerta
        alert("Erro na expressão");
    }
}

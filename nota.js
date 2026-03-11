// Aluno
let nome = "Otavio";
let nota1 = 10;
let nota2 = 7;

// Media
let media = (nota1 + nota2) / 2;

// Variavel Resultado
let resultado;

// Aprovaçao
if (media >= 5) {
    let status = "Aprovado"; // variável escopo
    resultado = status;
} else {
    let status = "Reprovado";
    resultado = status;
}

// Resultados
console.log("Aluno:", nome);
console.log("Nota 1:", nota1);
console.log("Nota 2:", nota2);
console.log("Média:", media);
console.log("Resultado:", resultado);
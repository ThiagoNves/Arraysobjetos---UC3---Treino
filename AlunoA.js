const alunos = [];

let quantidade = Number(prompt("Quantos alunos deseja cadastrar hoje?"));

for (let i = 0; i < quantidade; i++) {

    const aluno = {
        nome: prompt("Digite o nome do aluno:"),
        disciplina: prompt("Digite a disciplina do aluno:"),
        qtdFaltas: Number(prompt("Digite a quantidade de faltas:")),
        notaFinal: Number(prompt("Digite a nota final:"))
    };

    alunos.push(aluno);
}

console.log("ALUNOS COM 0 FALTAS");

alunos.forEach(aluno => {

    if (aluno.qtdFaltas === 0) {
        let mensagem =
            "=== ALUNO SEM FALTAS ===\n\n" +
            "Nome: " + aluno.nome + "\n" +
            "Disciplina: " + aluno.disciplina + "\n" +
            "Faltas: " + aluno.qtdFaltas + "\n" +
            "Nota Final: " + aluno.notaFinal;

       
        console.log(mensagem);

        alert(mensagem);
    }
});
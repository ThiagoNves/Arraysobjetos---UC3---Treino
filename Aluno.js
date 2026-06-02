const alunos=[];

let quantidade = Number(prompt("Quantos alunos deseja cadastrar hoje?"));
 
for (let i = 0; i < quantidade; i++) {
 
    const aluno = {
        nome: prompt("Digite o nome do aluno?"),
        disciplina: prompt("Digite a disciplina do aluno?"),
        qtdFaltas: Number (prompt("Digite a quantidade de faltas")),
        notaFinal: Number (prompt("Digite a nota final"))
    };
 
    alunos.push(aluno);
}
 
console.log("ALUNOS COM NOTA SUPERIOR A 8");

alunos.forEach(function(aluno) {

    if (aluno.notaFinal > 8) {

        console.log(
            "====================\n" +
            "Você passou!! Parabens!! \n"+
            "Nome: " + aluno.nome + "\n" +
            "Disciplina: " + aluno.disciplina + "\n" +
            "Faltas: " + aluno.qtdFaltas + "\n" +
            "Nota: " + aluno.notaFinal + "\n" +
            "===================="
        );
  } else {

        console.log(
            "====================\n" +
            "Parabens!! Você FRACASSOU!! TENTE DE NOVO ANO QUE VEM!!\n" +
            "Nome: " + aluno.nome +
            "\nDisciplina: " + aluno.disciplina +
            "\nFaltas: " + aluno.qtdFaltas +
            "\nNota: " + aluno.notaFinal +
            "\n===================="
        );

    }

});
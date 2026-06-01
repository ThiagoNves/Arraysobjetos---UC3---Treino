const computadores=[];
const computador=[];
let contador=0 

alert("Você preencherá uma lista de computadores. Está pronto?");

do {
    computador.placamae=prompt("Qual a placa mãe?");
    computador.processador=prompt("Qual o processador?");
    computador.memoria=prompt("Qual a memória?");
    computador.gpu=prompt("Qual a placa de video?");
    computador.armazenamento=prompt("Qual o dispositivo de armazenamento?");

    computadores.push(computador);

    resposta=confirm("Deseja continuar inserindo computadores?");
} while (resposta==true);

computadores.forEach(computador => {
    alert(`COMPUTADOR
        Placa-Mãe: ${computador.placamae}
        Processador: ${computador.processador}
        Memória: ${computador.memoria}
        Placa de video: ${computador.gpu}
        Armazenamento: ${computador.armazenamento}
        `);
});

alert(`Quantidade de computadores: ${computadores.length}`);
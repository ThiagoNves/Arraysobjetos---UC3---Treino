const pokemon=[];
const atributos=[];
let contador=0 

alert("Você preencherá uma lista de atributos de seu Pokemon. Está pronto?");

do {
    atributos.vida=prompt("Quanto de vida seu Pokemon possui?");
    atributos.ataque=prompt("Quanto de ataque seu Pokemon possui?");
    atributos.defesa=prompt("Quanto de defesa seu Pokemon possui?");
    atributos.defesasp=prompt("Quanto de defesa especial seu Pokemon possui?");
    atributos.velocidade=prompt("Quanto de velocidade seu Pokemon possui?");

    pokemon.push(atributos);

    resposta=confirm("Deseja avança ou continuar?");
} while (resposta==true);

pokemon.forEach(atributos => {
    alert(`ATRIBUTOS
        vida: ${atributos.vida}
        ataque: ${atributos.ataque}
        defesa: ${atributos.defesa}
        defesa-especial: ${atributos.defesasp}
        velocidade: ${atributos.velocidade}
        `);
});

alert(`Quantidade de Pokemon: ${pokemon.length}`);
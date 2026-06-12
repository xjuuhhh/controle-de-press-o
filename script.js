let pressao = 0;

function atualizarTela(){

    const visor = document.getElementById("visor");
    const painel = document.getElementById("painel");
    const alerta = document.getElementById("alerta");

    visor.textContent = pressao;

    if(pressao >= 30){

        document.getElementById("painel").classList.add("perigo");

        document.getElementById("painel").innerHTML = `
            <h1>PRESSÃO CRÍTICA!</h1>
            <p>Limite de 30 PSI atingido.</p>
            <p>Válvulas bloqueadas.</p>
            `;
    

    } else {

        painel.classList.remove("perigo");

        alerta.innerHTML = "";
    }
}

function injetarVapor(){

    if(pressao < 30){
        pressao += 5;
    }

    atualizarTela();
}

function resetarPressao(){

    pressao = 0;

    atualizarTela();
}
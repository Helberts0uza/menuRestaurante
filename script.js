const primeiros = ["Arroz com carne",
    "Bacalhau com natas",
    "massa com natas"
    , "Ovo estrelado"
    , "Francezinha"]

const segundos = [
    "salada",
    "tosta mista"
    ,"frango grelhado"
    ,"sopa de legumes"
    ,"Bife com batatas"

];


function escolherPrato() {
    let numPrimeiro = parseInt (prompt("Escolha o primeito prato (1-5)"),10)
    let numSegundo = parseInt (prompt("Escolha o segundo  prato (1-5)"),10)

    let primeiroEscolhido = primeiros[numPrimeiro - 1]
    let segundoEscolhido = segundos[numSegundo - 1]


    if (primeiroEscolhido && segundoEscolhido) {
        alert("O primeiro prato escolhido: " + primeiroEscolhido +
            " e o segundo prato escolhido foi: " + segundoEscolhido
        )
    }
    else {
        alert("escolha invalida escolha umnumero de 1 a 5")
    }



}
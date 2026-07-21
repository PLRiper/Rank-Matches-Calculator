let rank = rankMatch(wins, losses);
let wins = 151;
let losses = 50;

if (rank <= 10){
    rankLevel = "Ferro";
}
    else if (rank <= 20){
    rankLevel = "Bronze";
}

    else if (rank <= 50){
    rankLevel = "Prata";
}

    else if (rank <= 80){
    rankLevel = "Ouro";
}

    else if (rank <= 90){
    rankLevel = "Diamante";
}

    else if (rank <= 100){
    rankLevel = "Lendário";
}

    else{
    rankLevel = "Imortal";
}

console.log("O Herói tem o saldo de " + rank + " e está no rank " + rankLevel);

function rankMatch(wons, loses) {
    let balance = wons - loses;
    return balance;
}
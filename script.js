let p = ["P1", "P2", "P3"];
let at = [3, 2, 5];
let bt = [2, 4, 2];
let rbt = [];
let wt = [];
let op = [];
let idfirst;
let tottime;

let t = 0;


function reset(){
    t = 0;
    document.getElementById("idTime").innerHTML = "Tempo: " + t;
}

function start(){
    t = 0;
    document.getElementById("idTime").innerHTML = "Tempo iniziale: " + t;

    let tableEl = document.getElementById("idTable");

    let oldTBodyEl = tableEl.getElementsByTagName('tbody')[0];

    let newTBodyEl = document.createElement('tbody');

    for(i = 0; i < p.length; i++){//ciclo per scorrere l'array;
        const trEl = newTBodyEl.insertRow();
        //inserisce una riga dentro la tabella;
        let tdEl = trEl.insertCell();
        tdEl.appendChild(document.createTextNode(p[i]));
        tdEl = trEl.insertCell();
        tdEl.appendChild(document.createElement(at[i]));
        tdEl = trEl.insertCell();
        tdEl.appendChild(document.createElement(bt[i]));
    }
}

function step(){
    t++;
    document.getElementById("idTime").innerHTML = "Tempo: " + t;
}
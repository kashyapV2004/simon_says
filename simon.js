let gameSeq = [];
let userSeq = [];

let btns = ["red", "yellow", "green", "blue"];

let started = false;
let level = 0;

h2 = document.querySelector("h2");

document.addEventListener("keypress", function (){
    if (started == false) {
        console.log("Game started");
        started = true;

        levelUp();
    }
});

function btnFlash(Btn) {
    Btn.classList.add("flash");
    setTimeout(function(){
        Btn.classList.remove("flash");
    },250);
}

function userFlash(Btn) {
    Btn.classList.add("userFlash");
    setTimeout(function(){
        Btn.classList.remove("userFlash");
    },250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;
    
    let rdmIdx = Math.floor(Math.random()*4);
    let rdmClr = btns[rdmIdx];
    let rdmBtn = document.querySelector(`.${rdmClr}`);

    gameSeq.push(rdmClr);
    console.log(gameSeq);
    
    btnFlash(rdmBtn);
}

function checkSeq(idx) {
    if (userSeq[idx] === gameSeq[idx]){
        if (userSeq.length == gameSeq.length){
            setTimeout(levelUp,800);
        }
    }
    else {
        h2.innerHTML = `Game Over! Your score was <b>${level}</b><br>Press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function (){
        document.querySelector("body").style.backgroundColor = "#20aaa1";
        },150)
        reset();
    }
}

function btnPress() {
    let btn = this;
    userFlash(btn);

    let userClr = btn.getAttribute("id");
    userSeq.push(userClr);

    checkSeq(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    gameSeq = [];
    userSeq = [];
    started = false;
    level = 0;
}
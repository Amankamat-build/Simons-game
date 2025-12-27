let gameSeq=[];
let userSeq=[];

let btns=["yellow","sky","pink","purple"];

let start=false;
let level=0;
let h2=document.querySelector("h2");


document.addEventListener("keydown",startGame);
function startGame(){
    if(start==false){
        console.log("game started");
        start=true;
        levelUp();
    }
}
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250); 
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length===gameSeq.length){
            setTimeout(levelUp,1000);
    }
}  else {
            h2.innerHTML =`game is over ur score is<b>${level}</b><br>press anykey to start`;
            document.querySelector("body").style.backgroundColor="red";
            setTimeout(function(){
                document.querySelector("body").style.backgroundColor="white"; },150);
                console.log("Wrong sequnce");
            reset();
        }
    }


function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;

    let randIdx=Math.floor(Math.random()*btns.length);
    let randClr=btns[randIdx];
    let randBtn=document.querySelector(`.${randClr}`);
    // console.log(randIdx);
    // console.log(randClr);
    // console.log(randBtn);
    gameSeq.push(randClr);
    console.log(gameSeq);
    
    //random button flash.
    gameFlash(randBtn);
}
function btnPress(){
    let btn=this;
    userFlash(btn);
   // console.log("button pressed:",btn);
    let userClr=btn.getAttribute("id");
    userSeq.push(userClr);

    checkAns(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns ){
    btn.addEventListener("click",btnPress);
}
function reset(){
    start=false;
    userSeq=[];
    gameSeq=[];
    level=0;
}
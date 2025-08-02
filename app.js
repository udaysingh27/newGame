let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector('#new-btn');
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerO , playerX

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const enableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
    

}


const resetGame = ()=>{
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
}



const disableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const showWinner = (winner)=>{
    msg.innerText = `congratulation, winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}


const checkDraw = ()=>{
    let disableCheck = 0;
    for(box of boxes){
        if(box.disabled){
            disableCheck++;
        }
    if(disableCheck==9){
        msg.innerText = `draw`;
        msgContainer.classList.remove("hide");
        disableBoxes();

    }
    }

}





const checkWinner = ()=>{
    for (let pattern of winPatterns){

        let pos1Value = boxes[pattern[0]].innerText;
        let pos2Value = boxes[pattern[1]].innerText;
        let pos3Value = boxes[pattern[2]].innerText;

        if(pos1Value!=='' && pos2Value!=='' && pos3Value!==''){
            if(pos1Value===pos2Value && pos1Value===pos3Value){
                showWinner(pos1Value);
            }
        }
        
        
    }
}

//1
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText = "O";
            turnO = false;
        }else{
            box.innerText = "X";
            turnO=true;
        }
        box.disabled = true;
        checkDraw();
        checkWinner();

        
        
    });
});


newBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
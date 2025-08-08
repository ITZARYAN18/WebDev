let boxs = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let newgame = document.querySelector(".new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");

let turn = true;
const win = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [3,4,5],
    [6,7,8],
];

const resetgame = () => {
  turn = true;
  enaableboxes();
  msgcontainer.classList.add("hide");
}



boxs.forEach((box)=> {
    box.addEventListener("click",() =>{
      if (turn) {
        box.innerText = "O";
        turn = false;
      } else {
        box.innerText = "X";
        turn = true;
      }
      box.disabled = true;
     checkwinner();

    });
});

const disableboxes = () =>{
  for (let box of boxs) {
    box.disabled = true;
    
  }
}

const enaableboxes = () =>{
  for (let box of boxs) {
    box.disabled = false;
    box.innerText = "";
    
  }
}

const showwinner = (winner) =>{
  msg.innerText = `Congartulatons, Winner is ${winner}`;
  msgcontainer.classList.remove("hide");
  disableboxes();

}

const checkwinner = () =>{
    for (let pattern of win) {
        let pos1val = boxs[pattern[0]].innerText;
        let pos2val = boxs[pattern[1]].innerText;
        let pos3val = boxs[pattern[2]].innerText;
        if (pos1val != "" && pos2val != "" && pos3val != "") {
          if (pos1val === pos2val && pos2val === pos3val) {
            
            showwinner(pos1val);
          
          }
        }
       

    }

 };

newgame.addEventListener("click",resetgame);
reset.addEventListener("click",resetgame);























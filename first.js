let boxes = document.querySelectorAll(".box");
let reset=document.querySelector("#button");
let newgame=document.querySelector(".newgame");
let msgcontaniner=document.querySelector(".box3");
let msg =document.querySelector("#msg")


let turnO=true;

const winPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const resetgame =() =>{
    turnO =true;
    enabledboxes();
    msgcontaniner.classList.add("hide");
}

const disabledboxes =()=>{
    for(let box of boxes ){
        box.disabled=true;
    }
}

const enabledboxes =()=>{
    for(let box of boxes ){
        box.disabled=false;
        box.innerHTML ="";
    }
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked")
        if (turnO){
            box.innerHTML="<h3>O</h3>";
            turnO=false;
        }else{
            box.innerHTML="<h3>X</h3>";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
    });
});


const showwinner=(winner)=>{
msg.innerHTML = `Congratulations! Winner is ${winner}</strong>`;
 msgcontaniner.classList.remove("hide");
 disabledboxes();

};

 
const checkwinner=()=>{
    for ( let pattern of winPatterns){
        let pos1val=boxes[pattern[0]].innerHTML;
         let pos2val=boxes[pattern[1]].innerHTML;
          let pos3val=boxes[pattern[2]].innerHTML;
         

          if ( pos1val!="" && pos2val!=""&& pos3val!=""){
            if ( pos1val===pos2val && pos2val=== pos3val){
                console.log("winner",pos1val);
                showwinner(pos1val);
            }
          }
    }
};
newgame.addEventListener("click",resetgame);
reset.addEventListener("click", resetgame);
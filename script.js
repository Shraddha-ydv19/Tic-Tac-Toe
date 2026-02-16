let boxes= document.querySelector(".box");
let  rst=document.querySelector("#rstbtn");
let newgame=document.querySelector("#newGame");
let msg=document.querySelector("#msg");
let mstContainer=document.querySelector(".msg-container")
let turn0=true;

let winpattern=[
[1,2,3],
[4,5,6],
[7,8,9],
[1,4,7],
[2,5,8],
[3,6,9],
[1,5,9],
[3,5,7],

];
boxes.forEach((box) => {
    box.addEventListner("click", ()=>{
        if (turn0=== true){
            box.innerText="0";
            turn0= false;
        }
        else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        checkWinner();
    })
    
});

const checkWinner = ()=>{
    for(let pattern of winpattern){
        let pos1= boxes[pattern[0]].innerText;
        let pos2= boxes[pattern[1]].innerText;
        let pos3= boxes[pattern[2]].innerText;
        if(pos1!="" && pos2!="" && pos3!=""){
            if(pos1===pos2 && pos2===pos3){
                console.log("Winner is "+pos1);
                showWinner(pos1);
            }
        }
    }
}
s
const choices=["rock","paper","Scissor"];

const playerdisplay=document.getElementById("playerdisplay")
const computerdisplay=document.getElementById("computerdisplay")
const resdisplay=document.getElementById("resdisplay")

function playgame(playerchoice){

    const computerchoice = choices[Math.floor(Math.random() *3)];

    let result ="";
    
    if(playerchoice==computerchoice){
        result="Its a tie!";
    }
    else{
        switch(playerchoice){
            case "rock":
                result=(computerchoice=="Scissor")? "You win":"You losse!"
                break;
            case "paper":
                result=(computerchoice=="rock")? "You win":"You lose!"
                break;
            case "Scissor":
                result=(computerchoice=="paper")? "You win!":"You lose!"
                break;
        }
    }

    playerdisplay.textContent=`Player:${playerchoice}`
    computerdisplay.textContent=`computer:${computerchoice}`
    resdisplay.textContent=result;

    resdisplay.classList.remove("greenText", "redText");

    switch(result){
        case "You win!":
            resdisplay.classList.add("greenText")
            break;
        case "You lose!":
            resdisplay.classList.add("redText")
            break;


            
    }
}

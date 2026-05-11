let choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg")
let You_Count=document.querySelector("#You_Count");
let Comp_Count=document.querySelector("#Comp_Count");
let msg_container=document.querySelector("#msg_container")
let user_scorce=0;
let comp_scorce=0;

const genComChoice=()=>{
    const options=["rock","paper","scissors"]
    const idx=Math.floor(Math.random() * 3);
    // console.log(options[idx])
    return options[idx];
}
const YouWon=(userChoice,CompChoice)=>{
    msg.style.backgroundColor = "green";  
    msg.innerText=`Your ${userChoice} beats ${CompChoice} `;
    user_scorce++;
    You_Count.innerText=`${user_scorce}`;
    // console.log(`Your Scorce=${user_scorce}`);
}

const ComputerWon=(userChoice,CompChoice)=>{
    msg.style.backgroundColor = "red";  
    msg.innerText=`${CompChoice} beats Your ${userChoice}`;
    comp_scorce++;
    Comp_Count.innerText=`${comp_scorce}`;
    // console.log(`Computer Scorce=${comp_scorce}`)
}
const playgame = (userChoice)=>{
    console.log("User Choice",userChoice);
    const CompChoice=genComChoice();
    console.log("Computer Choice",CompChoice);
    if (userChoice===CompChoice){
        msg.innerText="Game is Draw,Play again";
        msg.style.backgroundColor="black";
    }else{
        if(userChoice==="rock"){
            winner=CompChoice==="paper"?false:true;
            if (winner===true){
                YouWon(userChoice,CompChoice);
            }
            else{
                ComputerWon(userChoice,CompChoice);
            }
        }
        else if(userChoice==="paper")
        {
            winner=CompChoice==="scissors"?false:true;
            if (winner===true){
                YouWon(userChoice,CompChoice);
            }
            else{
                ComputerWon(userChoice,CompChoice);
            }
        }
        else{
            winner=CompChoice==="rock"?false:true;
            if (winner===true){
                YouWon(userChoice,CompChoice);
            }
            else{
                ComputerWon(userChoice,CompChoice);
            }
        }
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        let userChoice=choice.getAttribute("id");
        playgame(userChoice);
    });
});
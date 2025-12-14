let timerE1 = document.getElementById("timer");
let defuserE1 = document.getElementById("defuser");
let countdown = 10;

let intervalid = setInterval(function(){
    countdown = countdown-1;
    timerE1.textContent = countdown;
    if(countdown===0){
        timerE1.textContent = "BOOM";
        clearInterval(intervalid);
    }
},1000);

defuserE1.addEventListener("keydown", function(event) {
    let bombDefuserText = defuserE1.value;
    if(event.key === "Enter" && bombDefuserText === "defuse" && countdown !== 0){
        timerE1.textContent = "You did it!";
        clearInterval(intervalid);
    }
});
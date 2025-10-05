var move = document.getElementById("box");
var btn = document.getElementById("btn");
var position = "center";
var GameRunning = true;

function Move(){
    if(!GameRunning) return;

    if (position === "center") {
        move.style.left = "72em";
        position = "left";
    }else if(position === "left"){
        move.style.left = "2em";
        position = "right";
    }else if(position === "right"){
        move.style.left = "37em";
        position = "center";
    }
}

function Stop(){
    if (GameRunning) {
        btn.textContent = "Start Button";
        GameRunning = false;
        move.style.left = "37em";
        move.style.transform = "translate(0%, 0%)";
        position = "center";
    } else if(!GameRunning){
            btn.textContent = "Stop Button";
            GameRunning = true;
    
        }
}


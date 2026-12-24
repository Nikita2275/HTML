const Speed = document.getElementById("Speed");
const Reset = document.getElementById("Reset");
const square = document.getElementById("square");
const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false
};

let posX = 100;
let posY = 100;

document.addEventListener("keydown", function(e){
    if (keys.hasOwnProperty(e.key)){
        keys[e.key] = true;
    }
});

document.addEventListener("keyup", function(e){
    if (keys.hasOwnProperty(e.key)){
        keys[e.key] = false;
    }
});

setInterval(function(){
    let speed = Number(Speed.value);

    if (keys.ArrowUp && posY > 0) posY -= speed;
    if (keys.ArrowDown && posY < 450) posY += speed;
    if (keys.ArrowRight && posX < 450) posX += speed;
    if (keys.ArrowLeft && posX > 0) posX -= speed;

    square.style.left = posX + "px";
    square.style.top = posY + "px";
});

Reset.addEventListener("click", function(){
    posX = 100;
    posY = 100;
});
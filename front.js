let btn = document.getElementById("btn");
let turnpg = document.getElementById("page");
let msg = document.getElementById("message");
let pic = document.getElementById("pic");
let word = document.getElementById("word")

btn.addEventListener("click",() => {
    turnpg.style.transform = "rotateY(180deg)";
    word.style.transform = "rotateY(180deg)";
    
    setTimeout (() => {
        msg.style.opacity = 1;
        msg.style.zIndex = 2;
        pic.style.zIndex = -1;
    },50)
});



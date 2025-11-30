const player = document.getElementById("player");
const creeper = document.getElementById("creeper");
const boom = document.getElementById("boom");
const game = document.getElementById("game");

let jogoIniciado = false;


game.style.animationPlayState = "paused";
creeper.style.animationPlayState = "paused"; 
creeper.style.display = "none"; 

// 
document.addEventListener("keydown", (e)=>{
    if(e.code === "Enter" && !jogoIniciado){
        jogoIniciado = true;

        creeper.style.display = "block"; 
        game.style.animationPlayState = "running";
        creeper.style.animationPlayState = "running";
    }

  
    if(e.code === "Space" && jogoIniciado && !player.classList.contains("jump")){
        player.classList.add("jump");
        setTimeout(()=> player.classList.remove("jump"), 500);
    }
});


setInterval(()=>{
    if(!jogoIniciado) return;

    let playerBottom = parseInt(window.getComputedStyle(player).bottom);
    let creeperLeft = creeper.getBoundingClientRect().left;
    let playerLeft = player.getBoundingClientRect().left;

    if(creeperLeft < playerLeft + 60 && creeperLeft > playerLeft - 60 && playerBottom < 260){
        
        boom.style.left = playerLeft+"px";
        boom.style.display = "block";
        
        setTimeout(()=> location.reload(), 900);
    }

},10);
let play = document.getElementById("btn")

function playmusic(){
    let audio = new Audio("bday.mp3");

    audio.play()
}

play.addEventListener("click", playmusic)


function change(){
    const click = document.getElementById("btn")
    click.addEventListener("click")
    if(click){
    document.body.style.backgroundColor = "purple";
    }
}

change();
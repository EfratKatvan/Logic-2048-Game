function load(){
    let user=JSON.parse(localStorage.getItem("currentUser"));   
    let divName = document.querySelector(".name");
    divName.textContent+=user.uname;
}
load();

document.getElementById("startGame2048").addEventListener("click", function() {
    window.location.href = window.location.origin +"/game/game.html" 
});




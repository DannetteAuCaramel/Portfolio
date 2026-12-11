const bouton = document.getElementById("bouton-menu")
const menu = document.getElementById("menu")
const liens = menu.getElementsByTagName("a")
bouton.addEventListener("click", function() { menu.classList.toggle("ouvert") })
for (let i = 0; i < liens.length; i++) {
    liens[i].addEventListener("click", function() { menu.classList.remove("ouvert") })
}

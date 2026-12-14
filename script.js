const bouton = document.getElementById("bouton-menu");
const menu = document.getElementById("menu");

const projet1 = document.getElementById("projet1");
const projet2 = document.getElementById("projet2");

let menuOuvert = false;
let projet1Ouvert = false;
let projet2Ouvert = false;

function fermerMenu() {

    menu.innerHTML = "";
    menu.style.padding = "0px";
    menuOuvert = false;

}

function modifierMenu() {

    if (menuOuvert === false) {

        menu.innerHTML =
            '<a href="#presentation">Présentation</a>' +
            '<a href="#competences">Compétences</a>' +
            '<a href="#diplomes">Diplômes</a>' +
            '<a href="#projets">Projets universitaires</a>' +
            '<a href="#cv">Consulter mon CV</a>' +
            '<a href="#contact">Me contacter</a>';

        menu.style.padding = "15px";

        menuOuvert = true;

        const liens = menu.getElementsByTagName("a");

        for (let i = 0; i < liens.length; i++) {

            liens[i].addEventListener("click", fermerMenu);

        }

    } else {

        fermerMenu();

    }

}

function modifierProjet1() {

    if (projet1Ouvert === false) {

        projet1.innerHTML =
            "Création d’un Portfolio contenant les informations de notre CV." +
            "<br><br>" +
            "Langages utilisés : HTML, CSS et JavaScript";

        projet1.style.fontSize = "16px";
        projet1.style.fontWeight = "normal";

        projet1Ouvert = true;

    } else {

        projet1.innerHTML = "Création d’un site web";

        projet1.style.fontSize = "19px";
        projet1.style.fontWeight = "bold";

        projet1Ouvert = false;

    }

}

function modifierProjet2() {

    if (projet2Ouvert === false) {

        projet2.innerHTML =
            "Création d’une application/jeu en rapport aux choses apprises en TD." +
            "<br><br>" +
            "Langage utilisé : Java";

        projet2.style.fontSize = "16px";
        projet2.style.fontWeight = "normal";

        projet2Ouvert = true;

    } else {

        projet2.innerHTML = "Programmation Java";

        projet2.style.fontSize = "19px";
        projet2.style.fontWeight = "bold";

        projet2Ouvert = false;

    }

}


bouton.addEventListener("click", modifierMenu);

projet1.addEventListener("click", modifierProjet1);

projet2.addEventListener("click", modifierProjet2);

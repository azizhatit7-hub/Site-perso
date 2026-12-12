const adresseApi = "https://fr.wikipedia.org/api/rest_v1/page/summary/";

function creerFiche(pays) {
    let code = "<div class=\"fiche\">";
    if (pays.thumbnail) {
        code = code + "<img src=\"" + pays.thumbnail.source + "\" alt=\""
            + pays.title + "\">";
    }
    code = code + "<h3>" + pays.title + "</h3>";
    code = code + "<p><strong>" + pays.description + "</strong></p>";
    code = code + "<p>" + pays.extract + "</p>";
    code = code + "<p><a href=\"" + pays.content_urls.desktop.page
        + "\">Lire la suite sur Wikipédia</a></p>";
    code = code + "</div>";
    return code;
}

async function chercherPays() {
    const nom = document.querySelector("#nomPays").value;
    const zone = document.querySelector("#fichePays");
    zone.innerHTML = "<p>Chargement...</p>";
    try {
        const reponse = await fetch(adresseApi + nom);
        const donnees = await reponse.json();
        if (reponse.ok && donnees.type === "standard") {
            zone.innerHTML = creerFiche(donnees);
        }
        else {
            zone.innerHTML = "<p>Pays introuvable, vérifie le nom.</p>";
        }
    }
    catch (erreur) {
        zone.innerHTML = "<p>Erreur de connexion à l'API.</p>";
    }
}

document.querySelector("#boutonPays").addEventListener("click", chercherPays);

const adresseApi = "https://restcountries.com/v3.1/translation/";
const champs = "?fields=name,translations,capital,population,region,"
    + "languages,flags";

function creerFiche(pays) {
    const langues = Object.values(pays.languages).join(", ");
    let code = "<div class=\"fiche\">";
    code = code + "<img src=\"" + pays.flags.png + "\" alt=\""
        + pays.flags.alt + "\">";
    code = code + "<h3>" + pays.translations.fra.common + "</h3>";
    code = code + "<p>Capitale : " + pays.capital[0] + "</p>";
    code = code + "<p>Population : "
        + pays.population.toLocaleString("fr-FR") + " habitants</p>";
    code = code + "<p>Région : " + pays.region + "</p>";
    code = code + "<p>Langues : " + langues + "</p>";
    code = code + "</div>";
    return code;
}

async function chercherPays() {
    const nom = document.querySelector("#nomPays").value;
    const zone = document.querySelector("#fichePays");
    zone.innerHTML = "<p>Chargement...</p>";
    const reponse = await fetch(adresseApi + nom + champs);
    if (reponse.ok) {
        const donnees = await reponse.json();
        zone.innerHTML = creerFiche(donnees[0]);
    }
    else {
        zone.innerHTML = "<p>Pays introuvable, vérifie le nom.</p>";
    }
}

document.querySelector("#boutonPays").addEventListener("click", chercherPays);

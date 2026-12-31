const btn_chiffrer   = document.querySelector("#chiffrer");
const btn_dechiffrer = document.querySelector("#dechiffrer");
const champ_phrase   = document.querySelector("#phrase");
const champ_rotation = document.querySelector("#rotation");
const champ_resultat = document.querySelector("#message-chiffre");
const champ_recu     = document.querySelector("#message-recu");
const liste_lectures = document.querySelector("#lectures");

const alphabetMin = "abcdefghijklmnopqrstuvwxyz";
const alphabetMaj = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

btn_chiffrer.onclick   = chiffrer;
btn_dechiffrer.onclick = dechiffrer;

function canRotate(character) {
    return alphabetMin.indexOf(character) >= 0
        || alphabetMaj.indexOf(character) >= 0;
}

function shiftOne(letter) {
    if (alphabetMin.indexOf(letter) >= 0) {
        const position = alphabetMin.indexOf(letter);
        return alphabetMin.charAt(position + 1);
    }
    if (alphabetMaj.indexOf(letter) >= 0) {
        const position = alphabetMaj.indexOf(letter);
        return alphabetMaj.charAt(position + 1);
    }
    return letter;
}

function rotateOne(letter) {
    const suivante = shiftOne(letter);
    if (suivante === "") {
        if (alphabetMin.indexOf(letter) >= 0) return "a";
        if (alphabetMaj.indexOf(letter) >= 0) return "A";
    }
    return suivante;
}

function rotate(letter, rot) {
    let resultat = letter;
    let compteur = 0;
    while (compteur < rot) {
        resultat = rotateOne(resultat);
        compteur = compteur + 1;
    }
    return resultat;
}

function chiffrer() {
    const phrase   = champ_phrase.value;
    const rotation = champ_rotation.valueAsNumber;

    let resultat = "";
    let compteur = 0;

    while (compteur < phrase.length) {
        const caractere = phrase.charAt(compteur);

        if (canRotate(caractere)) {
            resultat = resultat + rotate(caractere, rotation);
        } else {
            resultat = resultat + caractere;
        }

        compteur = compteur + 1;
    }

    champ_resultat.value = resultat;
}

function dechiffrer() {
    const texte = champ_recu.value;

    liste_lectures.innerHTML = "";

    let rot = 0;
    while (rot <= 25) {
        let lecture = "";
        let i = 0;

        while (i < texte.length) {
            const caractere = texte.charAt(i);

            if (canRotate(caractere)) {
                lecture = lecture + rotate(caractere, rot);
            } else {
                lecture = lecture + caractere;
            }

            i = i + 1;
        }

        const li = document.createElement("li");
        li.textContent = lecture;
        liste_lectures.appendChild(li);

        rot = rot + 1;
    }
}
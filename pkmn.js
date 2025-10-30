const prompt = require("prompt-sync")()
const { Attack } = require("./Class")
const { Monster } = require("./Class")
const { Type } = require("./Class")

// Création des objets de classe Type

let normal = new Type("Normal", "Normal", [], ["Roche", "Acier"], ["Spectre"])
let fire = new Type("\x1b[31mFeu\x1b[0m", "Feu", ["Plante", "Glace", "Insecte", "Acier"], ["Feu", "Eau", "Roche", "Dragon"], [])
let water = new Type("\x1b[34mEau\x1b[0m", "Eau", ["Feu", "Sol", "Roche"], ["Eau", "Plante", "Dragon"], [])
let plant = new Type("\x1b[32mPlante\x1b[0m", "Plante", ["Eau", "Sol", "Roche"], ["Feu", "Plante", "Poison", "Vol", "Insecte", "Dragon", "Acier"], [])
let electrik = new Type("\x1b[33mElectrik\x1b[0m", "Electrik", ["Eau", "Vol"], ["Plante", "Electrik", "Dragon"], ["Sol"])
let ice = new Type("\x1b[36mGlace\x1b[0m", "Glace", ["Plante", "Sol", "Vol", "Dragon"], ["Feu", "Eau", "Glace", "Acier"], [])
let fighting = new Type("\x1b[33mCombat\x1b[0m", "Combat", ["Normal", "Glace", "Roche", "Ténèbres", "Acier"], ["Poison", "Vol", "Psy", "Insecte"], ["Spectre"])
let poison = new Type("\x1b[32mPoison\x1b[0m", "Poison", ["Plante"], ["Poison", "Sol", "Roche", "Spectre"], ["Acier"])
let ground = new Type("Sol", "Sol", ["Feu", "Electrik", "Poison", "Roche", "Acier"], ["Plante", "Insecte"], ["Vol"])
let fly = new Type("\x1b[36mVol\x1b[0m", "Vol", ["Plante", "Combat", "Insecte"], ["Electrik", "Roche", "Acier"], [])
let psy = new Type("\x1b[35mPsy\x1b[0m", "Psy", ["Combat", "Poison"], ["Psy", "Acier"], ["Ténèbres"])
let insect = new Type("\x1b[32mInsecte\x1b[0m", "Insecte", ["Plante", "Psy", "Ténèbres"], ["Feu", "Combat", "Poison", "Vol", "Spectre", "Acier"], [])
let rock = new Type("Roche", "Roche", ["Feu", "Glace", "Vol", "Insecte"], ["Combat", "Sol", "Acier"], [])
let ghost = new Type("\x1b[35mSpectre\x1b[0m", "Spectre", ["Psy", "Spectre"], ["Ténèbres", "Acier"], ["Normal"])
let dragon = new Type("\x1b[31mDragon\x1b[0m", "Dragon", ["Dragon"], ["Acier"], [])
let dark = new Type("\x1b[90mTénèbres\x1b[0m", "Ténèbres", ["Psy", "Spectre"], ["Combat", "Ténèbres", "Acier"], [])
let steel = new Type("\x1b[90mAcier\x1b[0m", "Acier", ["Glace", "Roche"], ["Feu", "Eau", "Acier"], [])

// Création des objets de classe Attaque

let lameDAir = new Attack("Lame d'Air", "SPE", fly, 75, 0.95, 15)
let dracoGriffe = new Attack("Draco-Griffe", "PHY", dragon, 80, 1, 15)
let lanceFlammes = new Attack("Lance-Flammes", "SPE", fire, 90, 1, 15)
let feuDEnfer = new Attack("Feu d'Enfer", "SPE", fire, 120, 0.5, 5)
let coupCroix = new Attack("Coup Croix", "PHY", fighting, 100, 0.8, 5)
let grincement = new Attack("Grincement", "ALT", normal, 0, 0.85, 40)
let assurance = new Attack("Assurance", "PHY", dark, 60, 1, 10)
let colere = new Attack("Colère", "PHY", dragon, 120, 1, 10)
let coupePsycho = new Attack("Coupe Psycho", "PHY", psy, 70, 1, 20)
let soin = new Attack("Soin", "ALT", normal, 0, 1, 10)
let psyko = new Attack("Psyko", "SPE", psy, 90, 1, 10)
let prescience = new Attack("Prescience", "SPE", psy, 120, 1, 10)
let triplattaque = new Attack("Triplattaque", "SPE", normal, 80, 1, 10)
let luminocanon = new Attack("Luminocanon", "SPE", steel, 80, 1, 10)
let elecanon = new Attack("Elécanon", "SPE", electrik, 120, 0.5, 5)
let chocVenin = new Attack("Choc Venin", "SPE", poison, 50, 1, 15)
let vibrobscur = new Attack("Vibrobscur", "SPE", dark, 80, 1, 15)
let coupBas = new Attack("Coup Bas", "PHY", dark, 70, 1, 5)
let ballOmbre = new Attack("Ball'Ombre", "SPE", ghost, 80, 1, 15)
let hydroqueue = new Attack("Hydroqueue", "PHY", water, 90, 0.9, 10)
let danseDraco = new Attack("Danse Draco", "ALT", dragon, 0, 1, 20)
let hydrocanon = new Attack("Hydrocanon", "SPE", water, 110, 0.8, 5)
let ventViolent = new Attack("Vent Violent", "SPE", fly, 110, 0.7, 10)
let trancheNuit = new Attack("Tranche-Nuit", "PHY", dark, 70, 1, 15)
let koudKorne = new Attack("Koud'Korne", "PHY", normal, 65, 1, 25)
let closeCombat = new Attack("Close Combat", "PHY", fighting, 120, 1, 5)
let megacorne = new Attack("Megacorne", "PHY", insect, 120, 0.85, 10)
let boueBombe = new Attack("Boue-Bombe", "SPE", ground, 65, 0.85, 10)
let crocsGivre = new Attack("Crocs Givre", "PHY", ice, 65, 0.95, 15)
let belier = new Attack("Bélier", "PHY", normal, 90, 0.85, 20)
let blizzard = new Attack("Blizzard", "SPE", ice, 120, 0.70, 5)
let ecoSphere = new Attack("Eco-Sphère", "SPE", plant, 80, 1, 10)
let casseBrique = new Attack("Casse-Brique", "PHY", fighting, 75, 1, 15)
let crocsFeu = new Attack("Crocs Feu", "PHY", fire, 65, 0.95, 15)
let machouille = new Attack("Mâchouille", "PHY", dark, 80, 1, 15)
let lameDeRoc = new Attack("Lame de Roc", "PHY", rock, 100, 0.80, 5)
let eCoque = new Attack("E-Coque", "ALT", normal, 0, 1, 10)
let bombOeuf = new Attack("Bomb'Oeuf", "PHY", normal, 100, 0.75, 10)
let forceCachee = new Attack("Force Cachée", "PHY", normal, 70, 1, 20)
let tonnerre = new Attack("Tonnerre", "SPE", electrik, 95, 1, 15)
let dracoCharge = new Attack("Dracocharge", "SPE", dragon, 100, 0.75, 10)
let seisme = new Attack("Séisme", "PHY", ground, 100, 1, 10)
let queueDeFer = new Attack("Queue de Fer", "PHY", steel, 100, 0.75, 15)

// Création des objets de classe Monstre

let rizaadon = new Monster("Dracaufeu", [fire, fly], 297, 297, 204, 192, 254, 206, 236, [lameDAir, dracoGriffe, lanceFlammes, feuDEnfer])
let okorizaru = new Monster("Colossinge", [fighting], 271, 271, 246, 156, 156, 176, 226, [coupCroix, grincement, assurance, colere])
let fuudin = new Monster("Alakazam", [psy], 251, 251, 136, 126, 306, 206, 276, [coupePsycho, soin, psyko, prescience])
let reakoiru = new Monster("Magnéton", [electrik, steel], 241, 241, 156, 226, 276, 176, 176, [triplattaque, grincement, luminocanon, elecanon])
let gengaa = new Monster("Ectoplasma", [ghost, poison], 261, 261, 166, 156, 296, 186, 256, [chocVenin, vibrobscur, coupBas, ballOmbre])
let gyaradosu = new Monster("Léviator", [water, fly], 331, 331, 286, 194, 156, 236, 198, [hydroqueue, danseDraco, hydrocanon, ventViolent])
let herakurosu = new Monster("Scarinho", [insect, fighting], 301, 301, 286, 186, 116, 226, 206, [trancheNuit, koudKorne, closeCombat, megacorne])
let manmuu = new Monster("Mammochon", [ice, ground], 361, 361, 296, 196, 176, 156, 196, [boueBombe, crocsGivre, belier, blizzard])
let daatengu = new Monster("Tengalice", [plant, dark], 321, 321, 236, 156, 216, 156, 196, [ballOmbre, vibrobscur, ecoSphere, casseBrique])
let bangirasu = new Monster("Tyranocif", [rock, dark], 341, 341, 304, 256, 226, 236, 158, [crocsFeu, machouille, dracoGriffe, lameDeRoc])
let hapinasu = new Monster("Leuphorie", [normal], 651, 651, 56, 56, 186, 306, 146, [eCoque, bombOeuf, forceCachee, tonnerre])
let gaburiasu = new Monster("Carchacrok", [dragon, ground], 357, 357, 296, 226, 196, 206, 240, [machouille, dracoCharge, seisme, queueDeFer])

let pkmnArray = [rizaadon, okorizaru, fuudin, reakoiru, gengaa, gyaradosu, herakurosu, manmuu, daatengu, bangirasu, hapinasu, gaburiasu]
let userPkmnSet = []
let computerPkmnSet = []

function pkmnSort(array) {  // Fonction permettant de répartir les 12 Pokemon en 2 équipes de 6, chacune attribuée
    let index = 0           // à un joueur, le tout de façon aléatoire
    let teamOne = []
    let teamTwo = []
    let toss = parseInt(Math.random() * 2)
    while (array.length != 0) {  // Répartition en 2 équipes de 6
        index = parseInt(Math.random() * array.length)
        if (array.length % 2 == 0) {
            teamOne.push(array[index])
        } else {
            teamTwo.push(array[index])
        }
        for (let i = index; i < array.length; i++) {
            array[i] = array[i + 1]
        }
        array.length = array.length - 1
    }
    if (toss == 0) {  // Attribution de chaque équipe à l'utilisateur et l'ordinateur
        userPkmnSet = teamOne
        computerPkmnSet = teamTwo
    } else {
        userPkmnSet = teamTwo
        computerPkmnSet = teamOne
    }
    return "\nLes équipes ont été définies aléatoirement parmi les Pokemon disponibles."
}

function userChoice() {  // Fonction permettant à l'utilisateur de choisir son attaque et qui décompte le nombre d'utilisations 
    let choice = 0
    while (true) {
        choice = parseFloat(prompt("Quelle attaque lancez-vous ? "))
        if (choice == 1 || choice == 2 || choice == 3 || choice == 4) {
            if (userPokemon.attackSet[choice - 1].count == 0) {
                console.log("Vous n'avez plus de PP pour cette attaque. Merci d'en choisir une autre.");
            } else {
                userPokemon.attackSet[choice - 1].count--
                console.clear()
                return (attack(choice, userPokemon, computerPokemon))
            }
        } else if (choice == 0) {
            return userPokemonChoice()
        } else {
            console.log("Choix invalide.")
        }
    }
}

function computerAttackChoice() {  // Fonction qui décide aléatoirement d'une des attaques disponibles pour l'ordinateur
    let chosenAttack = 0
    while (true) {
        chosenAttack = parseInt((Math.random() * 4) + 1)
        if (computerPokemon.attackSet[chosenAttack - 1].count > 0) {
            computerPokemon.attackSet[chosenAttack - 1].count--
            break
        }
    }
    return attack(chosenAttack, computerPokemon, userPokemon)
}

function attack(chosenAttack, caster, target) {  // Fonction d'attaque qui calcule les effets, dégâts et bonus de dégâts et 
    let accuracyTest = Math.random()             // modifie les stats du Pokemon touché
    let damage = 2
    let bonus = 1
    let crit = Math.random()
    chosenAttack = chosenAttack - 1
    console.log(`\n${caster.name} lance '${caster.attackSet[chosenAttack].name}'.`)
    if (accuracyTest <= caster.attackSet[chosenAttack].accuracy) {  // Test de réussite selon précision de l'attaque
        if (caster.attackSet[chosenAttack].category == "ALT") {  // Activation des effets si attaque de statut
            if (caster.attackSet[chosenAttack].name == "Grincement") {
                target.physDEF = target.physDEF / 2
                return `\nLa défense du ${target.name} diminue beaucoup.`
            } else if (caster.attackSet[chosenAttack].name == "Danse Draco") {
                caster.physATK = caster.physATK * 1.5
                return `\nL'attaque du ${caster.name} augmente.`
            } else if (caster.attackSet[chosenAttack].name == "Soin" || caster.attackSet[chosenAttack].name == "E-Coque") {
                if (caster.health == caster.healthMax) {
                    return `La vie du ${caster.name} est déjà à son maximum.`
                } else if (caster.health < caster.healthMax && caster.health >= (caster.healthMax / 2)) {
                    caster.health = caster.healthMax
                    return `\n${caster.name} a récupéré toute sa vie.`
                } else {
                    caster.health += (parseInt((caster.healthMax / 2).toFixed(0)))
                    return `\n${caster.name} a récupéré ${(parseInt((caster.healthMax / 2).toFixed(0)))} PV.`
                }
            }
        } else {  // Calcul des dommages selon la catégorie d'attaque
            if (caster.attackSet[chosenAttack].category == "PHY") {
                damage += ((42 * caster.physATK * caster.attackSet[chosenAttack].power) / (target.physDEF * 50))
            } else if (caster.attackSet[chosenAttack].category == "SPE") {
                damage += ((42 * caster.specATK * caster.attackSet[chosenAttack].power) / (target.specDEF * 50))
            }
            if (crit <= (1 / 24)) {  // Augmentation des dommages selon probabilité de coup critique
                damage *= 1.5
                console.log("\x1b[33m\x1b[1mCoup critique.\x1b[0m")
            }
            for (let i = 0; i < caster.type.length; i++) {  // Augmentation des dommages si STAB
                if (caster.attackSet[chosenAttack].type.name == caster.type[i].name) {
                    damage *= 1.5
                }
            }
            for (let i = 0; i < target.type.length; i++) {
                for (let j = 0; j < caster.attackSet[chosenAttack].type.effective.length; j++) {
                    if (target.type[i].name == caster.attackSet[chosenAttack].type.effective[j]) {
                        bonus *= 2  // Augmentation du bonus si attaque efficace contre la cible
                        break
                    }
                }
            }
            for (let i = 0; i < target.type.length; i++) {
                for (let j = 0; j < caster.attackSet[chosenAttack].type.weak.length; j++) {
                    if (target.type[i].name == caster.attackSet[chosenAttack].type.weak[j]) {
                        bonus /= 2  // Diminution du bonus si attaque peu efficace contre la cible
                        break
                    }
                }
            }
            for (let i = 0; i < target.type.length; i++) {
                for (let j = 0; j < caster.attackSet[chosenAttack].type.uneffective.length; j++) {
                    if (target.type[i].name == caster.attackSet[chosenAttack].type.uneffective[j]) {
                        bonus *= 0  // Neutralisation de l'attaque  si elle est inefficace contre la cible
                        break
                    }
                }
            }
            target.health -= (parseInt((damage * bonus).toFixed(0)))  // Application des dommages
            if (bonus > 1) {
                return "\x1b[32m\x1b[1mC'est super efficace.\x1b[0m"
            } else if (bonus < 1 && bonus > 0) {
                return "\x1b[31m\x1b[1mCe n'est pas très efficace.\x1b[0m"
            } else if (bonus == 0) {
                return `L'attaque est \x1b[90m\x1b[1msans effet\x1b[0m sur ${target.name}.`
            } else {
                return ""
            }
        }
    } else {
        return `\n\x1b[90mL'attaque de ${caster.name} a échoué.\x1b[0m`
    }
}

function userPokemonChoice() {  // Fonction de sélection du Pokemon à envoyer au combat par l'utilisateur
    let userChosenPokemon = 0
    console.log("\nVous disposez des Pokemon suivants : ")
    for (let i = 0; i < userPkmnSet.length; i++) {
        if (userPkmnSet[i].type.length == 1) {
            console.log(`${i + 1}- ${userPkmnSet[i].name} (${userPkmnSet[i].type[0].coloredname})`)
        } else {
            console.log(`${i + 1}- ${userPkmnSet[i].name} (${userPkmnSet[i].type[0].coloredname} / ${userPkmnSet[i].type[1].coloredname})`)
        }
    }
    while (true) {
        userChosenPokemon = parseInt(prompt("Quel Pokemon choisissez-vous ? "))
        if (userChosenPokemon >= 1 && userChosenPokemon <= userPkmnSet.length) {
            console.clear()
            userPokemon = userPkmnSet[userChosenPokemon - 1]
            return `Vous avez choisi ${userPkmnSet[userChosenPokemon - 1].name}`
        } else {
            console.log("Choix invalide.")
        }
    }
}

function computerPokemonChoice() {  // Fonction de sélection aléatoire du Pokemon envoyé au combat par l'ordinateur
    let computerChosenPokemon = parseInt((Math.random() * (computerPkmnSet.length)))
    computerPokemon = computerPkmnSet[computerChosenPokemon]
    if (computerPkmnSet[computerChosenPokemon].type.length == 1) {
        return `\nLe rival a choisi ${computerPkmnSet[computerChosenPokemon].name} (${computerPkmnSet[computerChosenPokemon].type[0].coloredname}).`
    } else {
        return `\nLe rival a choisi ${computerPkmnSet[computerChosenPokemon].name} (${computerPkmnSet[computerChosenPokemon].type[0].coloredname} / ${computerPkmnSet[computerChosenPokemon].type[1].coloredname}).`
    }

}

function pokemonKO(pokemon, pkmnSet) {          // Fonction qui se déclenche lorsqu'un Pokemon est mis KO
    for (let i = 0; i < pkmnSet.length; i++) {  // et qui réduit la liste des Pokemon disponibles pour la suite du combat
        if (pkmnSet[i] == pokemon) {
            index = i
        }
    }
    for (let j = index; j < pkmnSet.length; j++) {
        pkmnSet[j] = pkmnSet[j + 1]
    }
    pkmnSet.length--
    return `\nLe ${pokemon.name} est \x1b[35m\x1b[1mKO\x1b[0m.`
}

// Code du combat

console.log("Combat Pokemon : 6 contre 6")

console.log(pkmnSort(pkmnArray)) // Tirage au sort  et affectation des équipes

let userPokemon = 0
let computerPokemon = 0

console.log(userPokemonChoice())  // Choix des premiers Pokemon de l'utilisateur et de l'ordinateur
console.log(computerPokemonChoice())

let userTurn
let computerTurn

while (userPkmnSet.length != 0 && computerPkmnSet.length != 0) {  // Boucle principale qui maintient le combat en cours tant qu'il reste 
    if (userPokemon.speed > computerPokemon.speed) {              // au moins 1 Pokemon dans chaque équipe
        computerTurn = false
        userTurn = true
        console.log(`\nVotre ${userPokemon.name} est plus rapide.`)  // Comparaison des vitesses des deux Pokemon au combat
    } else {                                                         // après chaque KO
        userTurn = false
        computerTurn = true
        console.log(`\nLe ${computerPokemon.name} adverse est plus rapide.`)
    }
    while (userTurn || computerTurn) {  // Boucle secondaire qui alterne les tours de chaque Pokemon au combat
        while (userTurn) {
            console.log("C'est à vous d'attaquer. Vous disposez des attaques suivantes : \n")
            console.log(`1- ${userPokemon.attackSet[0].name} (${userPokemon.attackSet[0].type.coloredname})\n2- ${userPokemon.attackSet[1].name} (${userPokemon.attackSet[1].type.coloredname})\n3- ${userPokemon.attackSet[2].name} (${userPokemon.attackSet[2].type.coloredname})\n4- ${userPokemon.attackSet[3].name} (${userPokemon.attackSet[3].type.coloredname})\n`)
            console.log("Vous pouvez aussi changer de Pokemon (choix 0).\n");
            console.log(userChoice())
            userTurn = false
            if (computerPokemon.health > 0) {
                computerTurn = true
                console.log(`\nIl vous reste ${userPokemon.health} PV.\nLe ${computerPokemon.name} dispose encore de ${computerPokemon.health} PV.\n`)
            } else {
                console.log(pokemonKO(computerPokemon, computerPkmnSet))
                if (computerPkmnSet.length == 0) {
                    console.log("\nLe combat est terminé.")  // Fin du combat automatique si l'ordinateur n'a plus de Pokemon disponible
                } else {
                    console.log(computerPokemonChoice())
                }
            }
        }
        while (computerTurn) {
            console.log(computerAttackChoice())
            computerTurn = false
            if (userPokemon.health > 0) {
                userTurn = true
                console.log(`\nIl vous reste ${userPokemon.health} PV.\nLe ${computerPokemon.name} dispose encore de ${computerPokemon.health} PV.\n`)
            } else {
                console.log(pokemonKO(userPokemon, userPkmnSet))
                if (userPkmnSet.length == 0) {
                    console.log("\nLe combat est terminé.")  // Fin du combat automatique si l'utilisateur n'a plus de Pokemon disponible
                } else {
                    console.log(userPokemonChoice())
                }
            }
        }
    }
}

if (userPkmnSet.length == 0) {
    console.log("\n\x1b[31mVous avez perdu le combat.\x1b[0m\n")
} else if (computerPkmnSet.length == 0) {
    console.log("\n\x1b[32mVous avez remporté le combat.\x1b[0m\n")
} else {
    console.log("\nLa partie est terminée.\n")
}
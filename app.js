let jatekosP = 0
let gepP = 0
let jatekosNev = ""
let aktualisFelhasznalo = null
let regisztraciosMod = false

let felhasznalok = [
    {
        nev: "superadmin",
        email: "superadmin@admin.hu",
        nyeresSzam: 0
    }
]

function regisztracio() {
    regisztraciosMod = !regisztraciosMod

    document.getElementById("fnev").value = ""
    document.getElementById("email").value = ""
    document.getElementById("hibauzenet").innerHTML = ""

    if (regisztraciosMod) {

        document.getElementById("cim").innerHTML = "Regisztráció"
        document.getElementById("kuldes").innerHTML = "Regisztráció"
        document.getElementById("valtas").innerHTML = "Vissza a belépéshez"
    }
    else {
        document.getElementById("cim").innerHTML = "Bejelentkezés"
        document.getElementById("kuldes").innerHTML = "Belépés"
        document.getElementById("valtas").innerHTML = "Regisztráció"
    }
}

function ellenorzes(event) {
    event.preventDefault()

    const nev = document.getElementById("fnev").value.trim()
    const email = document.getElementById("email").value.trim()
    const hiba = document.getElementById("hibauzenet")

    hiba.innerHTML = ""
    hiba.style.color = "red"
    try {
        if (nev === "" || email === "") {
            throw new Error("Minden mezőt kötelező kitölteni!")
        }
        else if(nev.length < 8 || nev.length > 20)
        {
            throw new Error("A felhasználónévnek 8-20 karakterből kell állnia !")
        }
        else if (!/^[a-zA-Z]+$/.test(nev)) {
            throw new Error("A felhasználónév csak betűket tartalmazhat!")
        }
        const emailMinta = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailMinta.test(email)) {
            throw new Error("Hibás email címet adtál meg!")
        }

        if (regisztraciosMod) {
            if (felhasznalok.some(f => f.nev.toLowerCase() === nev.toLowerCase()
            )) {
                throw new Error("Ez a felhasználónév már foglalt!")
            }
            if (felhasznalok.some(f => f.email.toLowerCase() === email.toLowerCase()
            )) {
                throw new Error("Ez az email cím már regisztrálva van!")
            }
            let ujFelhasznalo = {
                nev: nev,
                email: email,
                nyeresSzam: 0
            }
            felhasznalok.push(ujFelhasznalo)
            aktualisFelhasznalo = ujFelhasznalo
            jatekosNev = ujFelhasznalo.nev
            jatekInditasa()
        }
        else {
            let felhasznalo = felhasznalok.find(f => f.nev.toLowerCase() === nev.toLowerCase() && f.email.toLowerCase() === email.toLowerCase())
            if (!felhasznalo) {
                throw new Error("Nincs ilyen regisztrált felhasználó!")
            }
            aktualisFelhasznalo = felhasznalo
            jatekosNev = felhasznalo.nev
            jatekInditasa()
        }
    }
    catch (error) {
        hiba.innerHTML = error.message
    }
}

function jatekInditasa() {
    document.getElementById("belepes").style.display = "none"
    document.getElementById("container").style.display = "block"

    document.getElementById("jatekosPont").innerHTML =
        jatekosNev + " pontjai"

    document.getElementById("nyeresek").innerHTML =
        "Eddigi győzelmek: " + aktualisFelhasznalo.nyeresSzam

    ujJatek()
}

function jatszas(elem) {
    if (jatekosP >= 10 || gepP >= 10) {
        return
    }

    document.getElementById("ko").style.border = "0"
    document.getElementById("papir").style.border = "0"
    document.getElementById("ollo").style.border = "0"

    document.getElementById(elem).style.border = "2px solid red"

    let rnd = Math.floor(Math.random() * 3)
    let valasztas = ["ko", "papir", "ollo"]
    let gepValasztas = valasztas[rnd]
    let eredmeny
    const gepkep = document.getElementById("gep_valasztas")

    gepkep.src = `img/${gepValasztas}.png`

    if (
        elem == "papir" && gepValasztas == "ollo" ||
        elem == "ollo" && gepValasztas == "ko" ||
        elem == "ko" && gepValasztas == "papir"
    ) {
        eredmeny = "A gép nyert!"
        gepP++

        document.getElementById("gep_pontok").innerHTML = gepP
    }
    else if (elem == gepValasztas) {
        eredmeny = "Döntetlen!"
    }
    else {
        eredmeny = jatekosNev + " nyert!"
        jatekosP++

        document.getElementById("te_pontod").innerHTML = jatekosP
    }
    document.getElementById("eredmeny").innerHTML ="Eredmény: " + eredmeny
    if (jatekosP == 10) {
        document.getElementById("eredmeny").innerHTML =
            "Gratulálok " + jatekosNev + "! Megnyerted a játékot!"

        document.getElementById("valasztasok").style.pointerEvents = "none"

        aktualisFelhasznalo.nyeresSzam++

        document.getElementById("nyeresek").innerHTML =
            "Eddigi győzelmek: " + aktualisFelhasznalo.nyeresSzam
    }
    else if (gepP == 10) {

        document.getElementById("eredmeny").innerHTML =
            "A gép nyerte az egész játékot! Vesztettél!"

        document.getElementById("valasztasok").style.pointerEvents = "none"
    }
}

function ujJatek() {
    jatekosP = 0
    gepP = 0

    document.getElementById("te_pontod").innerHTML = 0
    document.getElementById("gep_pontok").innerHTML = 0
    document.getElementById("eredmeny").innerHTML = "Eredmény:"

    document.getElementById("gep_valasztas").src = "img/ko.png"

    document.getElementById("ko").style.border = "0"
    document.getElementById("papir").style.border = "0"
    document.getElementById("ollo").style.border = "0"

    document.getElementById("valasztasok").style.pointerEvents = "auto"
}

function visszaBelepes() {

    document.getElementById("container").style.display = "none"
    document.getElementById("belepes").style.display = "block"

    document.getElementById("fnev").value = ""
    document.getElementById("email").value = ""
    document.getElementById("hibauzenet").innerHTML = ""

    regisztraciosMod = false

    document.getElementById("cim").innerHTML = "Bejelentkezés"
    document.getElementById("kuldes").innerHTML = "Belépés"
    document.getElementById("valtas").innerHTML = "Regisztráció"
}

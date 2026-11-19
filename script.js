const DATA_WAKACJI = new Date(2027, 5, 26);
const swieta = new Date(2026, 11, 25);

const MS_W_DNIU = 1000 * 60 * 60 * 24;

function dopiszZero(liczba) {
    if (liczba < 10) {
        return "0" + liczba;
    }
    return String(liczba);
}

function pokazZegar() {
    const teraz = new Date();
    const godziny = dopiszZero(teraz.getHours());
    const minuty = dopiszZero(teraz.getMinutes());
    const sekundy = dopiszZero(teraz.getSeconds());
    document.getElementById("zegar").textContent = godziny + ":" + minuty + ":" + sekundy; // opcjonalnie dwukropki zamiast średników
}

function pokazDate() {
    const teraz = new Date();
    document.getElementById("data").textContent = teraz.toLocaleDateString("pl-PL");
    document.getElementById("dzien").textContent = teraz.toLocaleDateString("pl-PL", { weekday: "long" });
}

function ileDniDo(dataOd, dataDo) {
    const roznicaMs = dataDo - dataOd; 
    return Math.ceil(roznicaMs / MS_W_DNIU);
}

function pokazDni() {
    document.getElementById("dniSwieta").textContent = ileDniDo(new Date(), swieta);
    document.getElementById("dni").textContent = ileDniDo(new Date(), DATA_WAKACJI);
}

pokazDate();
pokazDni();
setInterval(pokazZegar, 1000);
console.log(ileDniDo(new Date(), swieta));
console.log(ileDniDo(new Date(), DATA_WAKACJI));
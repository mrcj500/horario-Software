const hoy = new Date();
const dia = hoy.getDay();

if (dia >= 1 && dia <= 5) {
    document.getElementById("dia" + dia).classList.add("hoy");
}

const hora  = hoy.getHours();
const hora1 = hoy.getHours();
if (hora >= 13 && hora <= 16) {
    document.getElementById("hora" + hora).classList.add("hora1");
}
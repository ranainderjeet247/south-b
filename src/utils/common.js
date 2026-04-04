export function goToWhatsapp(number, msg) {
    window.open(`https://wa.me/${number}?text=${msg}`, "_self");
}
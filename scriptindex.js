const hora = new Date().getHours();
const saudacao = document.getElementById('saudacao');

let texto;
if (hora >= 5 && hora < 12) {
    texto = "Good Morning";
} else if (hora >= 12 && hora < 18) {
    texto = "Good Afternoon";
} else {
    texto = "Good Night";
}

saudacao.textContent = texto;

setTimeout(function() {
    window.location.href = "principal.html";
}, 4000);
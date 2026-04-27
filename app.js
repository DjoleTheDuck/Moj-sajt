const dodaj = document.getElementById("dodaj");
const ukloni = document.getElementById("ukloni");
const reset = document.getElementById("resetuj");

let dodavanjeBroja = 0;
dodaj.addEventListener("click", function () {
    dodavanjeBroja++;  dodavanjeBroja = dodavanjeBroja + 0;
    nula.innerHTML = dodavanjeBroja;
});


reset.addEventListener("click", function () {
    dodavanjeBroja = 0;
    nula.innerHTML = dodavanjeBroja;
});


ukloni.addEventListener("click", function () {
    dodavanjeBroja--;
    nula.innerHTML = dodavanjeBroja;
});

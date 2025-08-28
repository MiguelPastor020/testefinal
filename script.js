// Botões de acessibilidade
const aumentar = document.getElementById('aumentar-fonte');
const diminuir = document.getElementById('diminuir-fonte');
const resetar = document.getElementById('resetar-fonte');

let tamanhoBase = 16; // tamanho inicial em px

aumentar.addEventListener('click', () => {
    tamanhoBase += 2;
    document.body.style.fontSize = `${tamanhoBase}px`;
});

diminuir.addEventListener('click', () => {
    if (tamanhoBase > 10) {
        tamanhoBase -= 2;
        document.body.style.fontSize = `${tamanhoBase}px`;
    }
});

resetar.addEventListener('click', () => {
    tamanhoBase = 16;
    document.body.style.fontSize = `${tamanhoBase}px`;
});

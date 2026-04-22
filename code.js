function numero() {
    n = this.getAttribute('id');
    if (atual.innerText.length == 20) {
        alert('caracteres demais')
    } else {
        atual.innerText += n
    }
    if (!(tudo.innerText.includes(operacao))){
        tudo.innerText = ''
    }
}

function apagar() {
    n = this.getAttribute('id');
    atual.innerText = atual.innerText.slice(0, -1)
    
}

function op () {
    operacao = this.getAttribute('id')
    if ((atual.innerText != '' || tudo.innerText != '') && !(tudo.innerText.includes(' '))){
        tudo.innerText += atual.innerText + ' ' + operacao
        atual.innerText = ''
    }
}

function igual() {
    n1 = Number(tudo.innerText.replace(` ${operacao}`,''))
    n2 = Number(atual.innerText)
    if (operacao == '+'){
        r = n1 + n2
    }
    if (operacao == '-'){
        r = n1 - n2
    }
    if (operacao == '*'){
        r = n1 * n2
    }
    if (operacao == '/'){
        r = n1 / n2
    }
    if (String(r) == 40) {
        alert('caracteres demais')
    } else {
        tudo.innerText = r
        atual.innerText = ''
    }
}


operacao = ''
todo = document.querySelector('#tudo')
atual = document.querySelector('#atual')

b1 = document.querySelector('#\\31');
b2 = document.querySelector('#\\32');
b3 = document.querySelector('#\\33');
b4 = document.querySelector('#\\34');
b5 = document.querySelector('#\\35');
b6 = document.querySelector('#\\36');
b7 = document.querySelector('#\\37');
b8 = document.querySelector('#\\38');
b9 = document.querySelector('#\\39');
bp = document.querySelector('#\\.');
b0 = document.querySelector('#\\30');
bApagar = document.querySelector('#a');
bd = document.querySelector('#\\/');
bm = document.querySelector('#\\*');
ba = document.querySelector('#\\+');
bs = document.querySelector('#\\-');
bi = document.querySelector('#\\=');


b1.addEventListener('click', numero);
b2.addEventListener('click', numero);
b3.addEventListener('click', numero);
b4.addEventListener('click', numero);
b5.addEventListener('click', numero);
b6.addEventListener('click', numero);
b7.addEventListener('click', numero);
b8.addEventListener('click', numero);
b9.addEventListener('click', numero);
bp.addEventListener('click', numero);
b0.addEventListener('click', numero);

bApagar.addEventListener('click', apagar);

bd.addEventListener('click', op);
bm.addEventListener('click', op);
ba.addEventListener('click', op);
bs.addEventListener('click', op);

bi.addEventListener('click', igual);




const operadores = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => b != 0 ? (a / b) : 'División por 0',
};
const numeros = document.querySelector("#numeros")
const display = document.querySelector("#display");
const ops = document.querySelector('#ops');
const msg = document.querySelector("#msg");

let n1 = document.querySelector('#n1');
let operator = document.querySelector('#op');
let n2 = document.querySelector('#n2');
let res;


function generateNumbers() {
    for (let i = 0; i < 10; i++) {
        const numero = document.createElement('button')
        numero.textContent = i;
        numero.id = 'n' + i;
        numeros.appendChild(numero);
        numero.addEventListener('click', handleNumbers);
        numero.addEventListener('keypress',handleNumbers);
    }
    const dot = Object.assign(document.createElement('button'), {
        id: 'dot',
        textContent: '.',
    })
    dot.addEventListener('click', handleNumbers);
    dot.addEventListener('keypress', handleNumbers);
    numeros.appendChild(dot);
}

function borrar() {
    n1.textContent = ''
    operator.textContent = ''
    n2.textContent = ''
    display.textContent = ''
    res = null
}

function handleNumbers(e) {
    if (res) {
        borrar();
        n1.textContent = e.target.textContent;
        display.textContent = n1.textContent;
    }
    else {
        if (operator.textContent == '') {
            if ((e.target.textContent == '.' && /['.']/.test(n1) == false) || (e.target.textContent != '.')) {
                n1.textContent += e.target.textContent;
                display.textContent = n1.textContent;

            }
        }
        else {
            if ((e.target.textContent == '.' && /['.']/.test(n2) == false) || (e.target.textContent != '.')) {
                n2.textContent += e.target.textContent;
                display.textContent = n2.textContent;

            }
        }
    }
    res = null;
}


function handleOps(e) {
    if (n1.textContent != '' && operator.textContent != '' && n2.textContent != '') {
        operate(operator);
        operator.textContent = e.target.textContent;
    }
    else if (n1.textContent != '') {
        operator.textContent = e.target.textContent;
    }
    res = null
}

function addButtonsHandlers() {
    //Selecciona los botones de operaciones y les aaigna manejador
    const opButtons = ops.querySelectorAll('button');
    opButtons.forEach(op => {
        op.addEventListener('click', handleOps)
        op.addEventListener('keypress', handleOps)
    });

    //Asigna los manejadores para borrar y realizar la operación
    document.querySelector('#del').addEventListener('click', () => { if (confirm('Quiere borrar todos los datos?')) { display.textContent = ''; n1.textContent = ''; operator.textContent = ''; n2.textContent = '' } });
    document.querySelector('#equ').addEventListener('click', () => {
        if (n1.textContent != '' && operator.textContent != '' && n2.textContent != '') operate(operator);
    }
    );

}


function operate(e) {

    if (operadores[operator.textContent]) {
        res = operadores[operator.textContent](parseFloat(n1.textContent), parseFloat(n2.textContent)).toFixed(2);
        n1.textContent = res; operator.textContent = ''; n2.textContent = '';
        display.textContent = res;
    }
}
// console.log(/[1-9\+\-\*\/1-9]/.test());


generateNumbers();
addButtonsHandlers();


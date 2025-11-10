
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


function generateNumbers() {
    for (let i = 0; i < 10; i++) {
        const numero = document.createElement('button')
        numero.textContent = i;
        numero.id = 'n' + i;
        numeros.appendChild(numero);
        numero.addEventListener('click', handleNumbers);
    }
    const dot = Object.assign(document.createElement('button'), {
        id: 'dot',
        textContent: '.',
    })
    dot.addEventListener('click', handleDot);
    numeros.appendChild(dot);
}


// Captura de números
function handleNumbers(e) {
    const tecla = e.target.textContent;
    //Si no hay n1 o hay n1 y no hay operador => añádelo a n1
    if (n1.textContent == '' || (n1.textContent != '' && operator.textContent == '')) {
        n1.textContent += tecla;
        display.textContent = n1.textContent;
    }
    //Si no se cumplieron la condiciones de arriba y ya hay operador
    else if (operator.textContent != '') {
        n2.textContent += tecla;
        display.textContent = n2.textContent;
    }

}

function handleDot(e) {
    //Si (no hay n1 o bien hay n1 pero no operador) y n1 no tiene punto pónselo

    if ((n1.textContent == '' || (n1.textContent != '' && operator.textContent == '')) && (/['.']/.test(n1.textContent) == false)) {
        n1.textContent += '.';
        display.textContent = n1.textContent;
    }
    //Si hay n1 y operador
    else if ((n1.textContent != '' && operator.textContent != '') && (/['.']/.test(n2.textContent))) {
        n2.textContent += '.';
        display.textContent = n2.textContent;
    }


    if (/[.]/.test(display.textContent) == false) {
        display.textContent += '.';
        if (n1.textContent == '' || (n1.textContent != '' && operator.textContent == '')) {
            n1.textContent = display.textContent;
        }
        else if (operator.textContent != '') {
            n2.textContent = display.textContent;
        }

    }
}

function handleOps(e) {
    //si hay primer dígito pero no hay operador aún
    if (n1.textContent != '' && operator.textContent == '') {
        operator.textContent = e.target.textContent;
        display.textContent = '';
    }
    else if (n1.textContent != '' && operator.textContent != '' && n2.textContent != '') {
        //Si ya hay operandos y operador
        operate(operator);
        //almacena el 2o operador en una variable
        const op2 = e.target.textContent;
        // almacena el resultado de la operación anterior en n1
        n1.textContent = display.textContent;
        //actualiza el 2o operador
        operator.textContent = op2;

    }

}

function addButtonsHandlers() {
    //Selecciona los botones de operaciones y les aaigna manejador
    const opButtons = ops.querySelectorAll('button');
    opButtons.forEach(op => op.addEventListener('click', handleOps));

    //Asigna los manejadores para borrar y realizar la operación
    document.querySelector('#del').addEventListener('click', () => { display.textContent = ''; n1.textContent = ''; operator.textContent = ''; n2.textContent = '' });
    document.querySelector('#equ').addEventListener('click', operate);

}


function operate(e) {
    const contenido = display.textContent;
    if (n1.textContent != '' && n2.textContent != '' && operator.textContent != '') {

        if (operadores[operator.textContent]) {
            display.textContent = operadores[operator.textContent](parseFloat(n1.textContent), parseFloat(n2.textContent));
            n1.textContent = ''; operator.textContent = ''; n2.textContent = '';
            n1.textContent = display.textContent;
        }
    }
    // console.log(/[1-9\+\-\*\/1-9]/.test());
}

generateNumbers();
addButtonsHandlers();


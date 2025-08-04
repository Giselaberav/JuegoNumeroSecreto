
let intentos = 1;
let ltaNumSecretos= [];
let numeroSecreto = 0;
let numMaximo = 10; // Número máximo para el juego

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento() {
  //  let input = document.querySelector('.container__input');
  //  let numeroUsuario = parseInt(input.value);
    let numUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log('Número ingresado por el usuario:', numUsuario);
    
    //document.getElementById('reiniciar').disabled = false;
   if (numeroSecreto ===numUsuario ) {
    //El usuario acertó
        asignarTextoElemento('p', `Acertaste!! y lo hiciste en ${intentos} ${intentos== 1 ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else{
        //El usuario no acertó
        if (numeroSecreto < numUsuario) {
            asignarTextoElemento('p', 'El número secreto es menor que ' + numUsuario);
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor que ' + numUsuario);
        }   
        limpiaCaja();
        intentos++;
    }
    console.log('Número de intentos:', intentos);

  // alert('El número secreto es:  ash yaa eh es' + numeroSecreto);
}
function limpiaCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function condicionesIniciales() {
    asignarTextoElemento('p', `Escribe un número entre el 1 y el ${numMaximo}`);
    asignarTextoElemento('h1', 'Juego del número secreto realizado en JS');
    intentos=1;
    numeroSecreto = generaNumSecreto();
}

function reiniciarJuego() {
    condicionesIniciales();
    //document.getElementById('reiniciar').disabled = true; //este es valido
    document.querySelector('#reiniciar').setAttribute('disabled', 'true'); //este es valido
    limpiaCaja();
}

function generaNumSecreto() {
   let numGenerado = Math.floor(Math.random() * numMaximo) + 1;
   //console.log('Número generado:', numGenerado);
   //console.log('Lista de números secretos:', ltaNumSecretos);

   // Verificar si ya se sortearon todos los números
    if (ltaNumSecretos.length == numMaximo) {
        asignarTextoElemento('p', 'Ya no hay más números secretos disponibles. Reinicia el juego.');
    }
    // Verifica si el número ya fue generado
   else {
        if (ltaNumSecretos.includes(numGenerado)) {
            return generaNumSecreto(); // Si el número ya fue generado, llama a la función recursivamente
        } else {
            ltaNumSecretos.push(numGenerado);
            return numGenerado;
        }
   }
   
}

condicionesIniciales(); // Inicializar el juego al cargar la página


// Importamos la función derivative de mathjs para calcular derivadas
import { derivative } from "mathjs"
// Importamos nerdamer para integración simbólica
import nerdamer from "nerdamer";
import "nerdamer/all.js";


// =============================
// FUNCIÓN PARA DERIVADA DE ORDEN N
// =============================

/**
 * Calcula la derivada de orden n de una función respecto a una variable.
 * @param {string} funcion - La función a derivar (en formato string).
 * @param {string} variable - La variable respecto a la cual se deriva.
 * @param {number} n - El orden de la derivada.
 * @returns {string} - La derivada de orden n como string.
 */
function derivadaN(funcion, variable, n) {
    let resultado = funcion;
    // Aplicamos la derivada n veces
    for (let i = 0; i < n; i++) {
        resultado = derivative(resultado, variable).toString();
    }
    return resultado;
}


// =============================
// INTEGRAL SIMPLE
// =============================
// FUNCIONES PARA INTEGRALES (simple, doble y triple)
// =============================

/**
 * Calcula la integral indefinida de una función respecto a una variable usando nerdamer.
 * @param {string} funcion - La función a integrar (en formato string).
 * @param {string} variable - La variable respecto a la cual se integra.
 * @returns {string} - La integral indefinida como string.
 */
function integralSimple(funcion, variable) {
    // Usamos nerdamer para calcular la integral simbólica
    try {
        return nerdamer(`integrate(${funcion}, ${variable})`).toString() + ' + C';
    } catch (e) {
        return 'Error al calcular la integral simbólica';
    }
}

/**
 * Calcula la integral doble de una función respecto a dos variables usando nerdamer.
 * @param {string} funcion - La función a integrar.
 * @param {string} var1 - Primera variable de integración.
 * @param {string} var2 - Segunda variable de integración.
 * @returns {string}
 */
function integralDoble(funcion, var1, var2) {
    // Integramos primero respecto a var1, luego respecto a var2 (solo primitivas)
    try {
        let res1 = nerdamer(`integrate(${funcion}, ${var1})`).toString();
        let res2 = nerdamer(`integrate(${res1}, ${var2})`).toString();
        return res2 + ' + C';
    } catch (e) {
        return 'Error al calcular la integral doble simbólica';
    }
}

/**
 * Calcula la integral triple de una función respecto a tres variables usando nerdamer.
 * @param {string} funcion - La función a integrar.
 * @param {string} var1 - Primera variable de integración.
 * @param {string} var2 - Segunda variable de integración.
 * @param {string} var3 - Tercera variable de integración.
 * @returns {string}
 */
function integralTriple(funcion, var1, var2, var3) {
    try {
        let res1 = nerdamer(`integrate(${funcion}, ${var1})`).toString();
        let res2 = nerdamer(`integrate(${res1}, ${var2})`).toString();
        let res3 = nerdamer(`integrate(${res2}, ${var3})`).toString();
        return res3 + ' + C';
    } catch (e) {
        return 'Error al calcular la integral triple simbólica';
    }
}

import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("¿Qué deseas calcular?");
console.log("1. Derivada");
console.log("2. Integral simple");
console.log("3. Integral doble");
console.log("4. Integral triple");
rl.question("Elige una opción (1-4): ", (opcion) => {
    if (opcion === '1') {
        rl.question("Ingresa la función a derivar: ", (funcion) => {
            rl.question("¿Respecto a qué variable?: ", (variable) => {
                rl.question("¿De qué orden? (1 para primera derivada, 2 para segunda, etc.): ", (orden) => {
                    const resultado = derivadaN(funcion, variable, parseInt(orden));
                    console.log(`La derivada de orden ${orden} es: ${resultado}`);
                    rl.close();
                });
            });
        });
    } else if (opcion === '2') {
        rl.question("Ingresa la función a integrar: ", (funcion) => {
            rl.question("¿Respecto a qué variable?: ", (variable) => {
                const resultado = integralSimple(funcion, variable);
                console.log(`La integral indefinida es: ${resultado}`);
                rl.close();
            });
        });
    } else if (opcion === '3') {
        rl.question("Ingresa la función a integrar: ", (funcion) => {
            rl.question("¿Primera variable de integración?: ", (var1) => {
                rl.question("¿Segunda variable de integración?: ", (var2) => {
                    const resultado = integralDoble(funcion, var1, var2);
                    console.log(`La integral doble es: ${resultado}`);
                    rl.close();
                });
            });
        });
    } else if (opcion === '4') {
        rl.question("Ingresa la función a integrar: ", (funcion) => {
            rl.question("¿Primera variable de integración?: ", (var1) => {
                rl.question("¿Segunda variable de integración?: ", (var2) => {
                    rl.question("¿Tercera variable de integración?: ", (var3) => {
                        const resultado = integralTriple(funcion, var1, var2, var3);
                        console.log(`La integral triple es: ${resultado}`);
                        rl.close();
                    });
                });
            });
        });
    } else {
        console.log("Opción no válida.");
        rl.close();
    }
});



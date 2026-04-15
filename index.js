//Ejercicio 1: Acceder y modificar elementos
//Crea un array llamado frutas con los valores "manzana", "banana" y "pera". Cambia el valor "banana" por "naranja" y muestra el array por consola.

console.log("Ejercicio 1");
let frutas = ["manzana", "banana", "pera"]; //declaramos un vector que tiene manzana, banana, pera
frutas [1] = "naranja"; //le asigno un valor nuevo al elemento 1 del array
console.log(frutas); //mostramos en consola


console.log("------------------------------------");


//Ejercicio 2: Métodos push y pop
//Crea un array numeros con los valores 1, 2 y 3. Agrega el número 4 al final y luego elimina el último elemento. Muestra el array final por consola.

console.log("Ejercicio 2");
let numeros = [1,2,3]; //declaramos un vector que tiene numeros 1,2,3
numeros.push(4); //funcion para agregar un elemento a un array
console.log(numeros); //mostramos
numeros.pop(); //funcion para sacar un elemento de una array
console.log(numeros); //mostramos nuevamente

console.log("--------------------------------------");


//Ejercicio 3: Concatenar arrays
//Crea dos arrays: animales1 con "perro" y "gato", y animales2 con "loro" y "pez". Une ambos arrays en uno solo llamado animales y muéstralo por consola.

console.log("Ejercicio 3");
let animales1 = ["perro", "gato"]; //declaramos un vector que tiene perro y gato
let animales2 = ["loro", "pez"]; //declaramos un vector que tiene loro y pez
let animales = animales1.concat(animales2); //concatenacion para unir ambos arrays en un solo llamado animales.
console.log(animales); //mostramos en consola

console.log("--------------------------------------");

//Ejercicio 4: Dar vuelta un array
//Crea un array numeros con los valores 1, 2, 3, 4, 5. Usa un método para invertir el orden de los elementos y muestra el resultado por consola.
console.log("Ejercicio 4");
let Numeros = [1,2,3,4,5]; //declaramos vector con 5 numeros
Numeros.reverse(); //funcion que se encarga de invertir el orden de un vector
console.log(Numeros); //mostramos en consola

console.log("--------------------------------------");

//Ejercicio 5: Extraer una parte de un array
//Crea un array colores con "rojo", "verde", "azul", "amarillo", "violeta". Usa slice para obtener un nuevo array con los elementos del índice 1 al 3 (sin incluir el 3) y muéstralo por consola.
console.log("Ejercicio 5");
let colores = ["rojo", "verde", "azul", "amarillo", "violeta"]; //declaramos un vector de 5 colores
let nuevoColor = colores.slice(1, 3); //imprime los elementos que el usuario quiera
console.log(nuevoColor); //mostramos en consola

console.log("-----------------------------------------");

//Ejercicio 6: Recorrer un array y crear uno nuevo
//Crea un array edades con los valores 10, 15, 20, 25. Usa map para crear un nuevo array llamado mayores que contenga true si la edad es mayor o igual a 18, y false si no. Muestra el resultado por consola.
console.log("Ejercicio 6");
let edades =[10, 15, 20, 25]; //declaramos un vector de 4 numeros
let mayores = edades.map(edad => edad >= 18); //funcion que permite recorrer el vector y agregar un codicion 
console.log(mayores); //mostramos en consola

console.log("------------------------------------------");

//Ejercicio 7: mostrar el doble de cada elemento de un array (forEach)
//Crea un array numeros con los valores 2, 4, 6, 8. Usa forEach para mostrar el doble de cada número por consola.
console.log("Ejercicio 7");
let NUMEROS =[2,4,6,8]; //declaramos un vector NUMEROS  
NUMEROS.forEach(n => { //recorremos al vector
    console.log(n*2); //muestro el doble de los elementos del vector NUMEROS
});
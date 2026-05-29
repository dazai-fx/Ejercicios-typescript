console.log("Estoy usando typescript ");
// Tipos de datos
// String
let nombre = "Juan";
// comillas simples
let apellido = "Perez";
// template literals
let nombreCompleto = `${nombre} ${apellido}`;
// console.log(nombreCompleto);
// Number
// enteros
let edad = 30;
// decimales
let altura = 1.75;
// notación exponencial
let distancia = 1e6; // 1 millón
// notación exponencial negativa
let microsegundos = 1e-6; // 0.000001
// hexadecimal
let color = 0xff0000; // rojo en hexadecimal
// octal
let num = 0o755; // permisos en octal
// binario
let binario = 0b1010; // 10 en binario
console.log(`Edad: ${edad}, Altura: ${altura}, Distancia: ${distancia}, Microsegundos: ${microsegundos}, Color: ${color}, Num: ${num}, Binario: ${binario}`);
//booleans
const esMayorDeEdad = edad >= 18;
const esMenorDeEdad = edad < 18;
console.log(`Es mayor de edad: ${esMayorDeEdad}, Es menor de edad: ${esMenorDeEdad}`);
// undefined
let valorIndefinido = undefined;
// null
let valorNulo = null;
// arrays
let numeros = [1, 2, 3, 4, 5];
// Podemos usar varios tipos de datos en un array usando union types
let mezcla = [1, "dos", 3, "cuatro"];
// objetos
// los objetos tienen la peculiaridad de que no hay que especificar el tipo de dato de cada propiedad,
// pero si se puede hacer para tener un mejor control y evitar errores.
const programador = {
    nombre: "Juan",
    casado: false,
    cursos: ["TypeScript", "JavaScript", "Python"],
    viajesEuropa: undefined,
    viajeEstadosUnidos: null,
};
// enum
var diaSemana;
(function (diaSemana) {
    diaSemana[diaSemana["Lunes"] = 0] = "Lunes";
    diaSemana[diaSemana["Martes"] = 1] = "Martes";
    diaSemana[diaSemana["Miercoles"] = 2] = "Miercoles";
    diaSemana[diaSemana["Jueves"] = 3] = "Jueves";
    diaSemana[diaSemana["Viernes"] = 4] = "Viernes";
    diaSemana[diaSemana["Sabado"] = 5] = "Sabado";
    diaSemana[diaSemana["Domingo"] = 6] = "Domingo";
})(diaSemana || (diaSemana = {}));
// enum con valores de cadena
var Color;
(function (Color) {
    Color["Rojo"] = "Rojo";
    Color["Verde"] = "Verde";
    Color["Azul"] = "Azul";
})(Color || (Color = {}));
// funciones
function sumar(a, b) {
    return a + b;
}
// funcion de flecha
const dividir = (a, b) => {
    if (b === 0) {
        throw new Error("No se puede dividir por cero");
    }
    else {
        return a / b;
    }
};
// parametros opcionales
function saludar(nombre, edad) {
    if (edad !== undefined) {
        return `Hola ${nombre}, tienes ${edad} años`;
    }
    else {
        return `Hola ${nombre}`;
    }
}
// parametros por defecto
function saludar2(nombre, edad = 18) {
    return `Hola ${nombre}, tienes ${edad} años`;
}
// clases
//En JavaScript una clase es una plantilla para crear objetos con propiedades y métodos.
//Sirven para organizar mejor el código y reutilizar lógica.
class Persona {
    nombre;
    constructor(nombre) {
        this.nombre = nombre;
    }
    saludar() {
        return `Hola, mi nombre es ${this.nombre}`;
    }
}
// cuando trabajamos con backend puede ser que nos llegue un dato o no, por lo que es importante manejar varios tipos de datos
let respuesta;
// Any es un tipo de dato que puede ser cualquier cosa, es decir, no tiene restricciones. Es útil cuando no sabemos qué tipo de dato vamos a recibir o cuando queremos permitir cualquier tipo de dato. Pero hay que evitar usarlo en la medida de lo posible, ya que pierde todas las ventajas de tener tipos de datos y puede causar errores en tiempo de ejecución.
let disney; // tambien podemos escribirlo así let disney: any; typescript lo entiende como any por defecto cuando no se especifica un tipo de dato.
disney = "Mickey Mouse";
console.log(disney);
disney = 12345;
console.log(disney);
disney = true;
console.log(disney);
// lo suyo es hacer esto cuando sabemos que tipos de datos vamos a trabajar:
let disney2;
disney2 = "Mickey Mouse";
console.log(disney2);
disney2 = 123;
console.log(disney2);
export {};

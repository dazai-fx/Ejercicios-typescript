console.log("Estoy usando typescript ");

// Tipos de datos

// String
let nombre: string = "Juan";
// comillas simples
let apellido: string = "Perez";
// template literals
let nombreCompleto: string = `${nombre} ${apellido}`;

// console.log(nombreCompleto);

// Number

// enteros

let edad: number = 30;

// decimales
let altura: number = 1.75;

// notación exponencial
let distancia: number = 1e6; // 1 millón

// notación exponencial negativa
let microsegundos: number = 1e-6; // 0.000001

// hexadecimal
let color: number = 0xff0000; // rojo en hexadecimal

// octal

let num: number = 0o755; // permisos en octal

// binario
let binario: number = 0b1010; // 10 en binario
console.log(
  `Edad: ${edad}, Altura: ${altura}, Distancia: ${distancia}, Microsegundos: ${microsegundos}, Color: ${color}, Num: ${num}, Binario: ${binario}`,
);

//booleans
const esMayorDeEdad: boolean = edad >= 18;

const esMenorDeEdad: boolean = edad < 18;

console.log(
  `Es mayor de edad: ${esMayorDeEdad}, Es menor de edad: ${esMenorDeEdad}`,
);

// undefined
let valorIndefinido: undefined = undefined;

// null
let valorNulo: null = null;

// arrays
let numeros: number[] = [1, 2, 3, 4, 5];

// Podemos usar varios tipos de datos en un array usando union types

let mezcla: (number | string)[] = [1, "dos", 3, "cuatro"];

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
enum diaSemana {
  Lunes,
  Martes,
  Miercoles,
  Jueves,
  Viernes,
  Sabado,
  Domingo,
}

// enum con valores de cadena
enum Color {
  Rojo = "Rojo",
  Verde = "Verde",
  Azul = "Azul",
}

// funciones

function sumar(a: number, b: number): number {
  return a + b;
}

// funcion de flecha

const dividir = (a: number, b: number): number => {
  if (b === 0) {
    throw new Error("No se puede dividir por cero");
  } else {
    return a / b;
  }
};

// parametros opcionales

function saludar(nombre: String, edad?: number): string {
  if (edad !== undefined) {
    return `Hola ${nombre}, tienes ${edad} años`;
  } else {
    return `Hola ${nombre}`;
  }
}

// parametros por defecto

function saludar2(nombre: String, edad: number = 18): string {
  return `Hola ${nombre}, tienes ${edad} años`;
}

// clases

//En JavaScript una clase es una plantilla para crear objetos con propiedades y métodos.

//Sirven para organizar mejor el código y reutilizar lógica.

class Persona {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }
  saludar(): string {
    return `Hola, mi nombre es ${this.nombre}`;
  }
}

// interfaces
// es una forma de definir la estructura que debe tener un objeto. Sirve para decir:
// qué propiedades debe tener,
// qué tipos tienen esas propiedades,
// y opcionalmente qué métodos existen

interface Profesor {
  nombre: string;
  asignatura: string;
}

// intarfaz con propiedades opcionales

interface Estudiante {
  nombre: string;
  edad?: number;
}

// interfaz para funciones
interface Comparator {
  (a: number, b: number): boolean;
}

// interfaz para clases

interface Animal {
  nombre: string;
  hacerSonido(): void;
}

// types En TypeScript los type sirven para crear alias de tipos.
//Es decir, les das un nombre a un tipo para reutilizarlo fácilmente.

type Numero = number;

// type basico objeto literal ( es parecido a las interfaces, sirve para dar estrucutra a objetos imponiendo que propiedades tiene que tener y tipo de dato)

type Persona1 = {
  nombre: string;
  edad: number;
};

// type con union types
type Nombre = string | null;

// tpye con propiedades opcionales
type Producto = {
  nombre: string;
  precio: number;
  descripcion?: string;
};

// type con funciones

type Operacion = (a: number, b: number) => number;

// type para clases (class types)
type Vehiculo = {
  nombre: string;
  velocidad: number;
  acelerar(): void;
};

// cuando trabajamos con backend puede ser que nos llegue un dato o no, por lo que es importante manejar varios tipos de datos

let respuesta: string | number | boolean;

// Any es un tipo de dato que puede ser cualquier cosa, es decir, no tiene restricciones. Es útil cuando no sabemos qué tipo de dato vamos a recibir o cuando queremos permitir cualquier tipo de dato. Pero hay que evitar usarlo en la medida de lo posible, ya que pierde todas las ventajas de tener tipos de datos y puede causar errores en tiempo de ejecución.

let disney; // tambien podemos escribirlo así let disney: any; typescript lo entiende como any por defecto cuando no se especifica un tipo de dato.

disney = "Mickey Mouse";

console.log(disney);

disney = 12345;

console.log(disney);

disney = true;

console.log(disney);

// lo suyo es hacer esto cuando sabemos que tipos de datos vamos a trabajar:
let disney2: string | number;

disney2 = "Mickey Mouse";

console.log(disney2);

disney2 = 123;

console.log(disney2);

export {}; // este export es para evitar que el compilador de TypeScript trate este archivo como un módulo global y cause conflictos con otras variables en otros archivos.

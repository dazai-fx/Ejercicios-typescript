// trabajando con interfaces

interface Programador {
  nombre: string;
  tecnologias: string[];
  esJunior: boolean | null; // tratemos siempre de no utilizar any y en su lugar usar union types para tener un mejor control sobre los tipos de datos que se pueden asignar a una variable.
}

let programadror1: Programador = {
  nombre: "Juan",
  tecnologias: ["JavaScript", "TypeScript", "Python"],
  esJunior: true,
};

let programadror2: Programador = {
  nombre: "María",
  tecnologias: ["HTML", "Cobol", "Python"],
  esJunior: false,
};

// en este ejemplo se muestra como se pueden usar interfaces para definir el tipo de dato de un objeto, y como se pueden crear objetos que cumplen con esa interfaz.
// funciona similar a los types, pero las interfaces tienen algunas características adicionales que las hacen más flexibles y poderosas, como la posibilidad de extender otras interfaces, implementar interfaces en clases, etc.
console.log(programadror1);
console.log(programadror2);

export {};

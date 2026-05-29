// objetos literales cosas a tener en cuenta
/* let programador = {
  nombre: "Juan",
  tecnologias: ["JavaScript", "TypeScript", "Python"],
  esJunior: true,
}; */

// si intentamos modificar alguna de las propiedades del objeto programador, TypeScript nos dará un error
// porque el objeto programador es inmutable.

/* programador = {
  nombre: "Juan",
  tecnologias: ["JavaScript", "TypeScript", "Python"],
  prueba: "prueba",
}; */

// console.log(programador);

// types

type Programador = {
  nombre: string;
  tecnologias: string[];
  esJunior: boolean | null; // tratemos siempre de no utilizar any y en su lugar usar union types para tener un mejor control sobre los tipos de datos que se pueden asignar a una variable.
};

let programadror1: Programador = {
  nombre: "Juan",
  tecnologias: ["JavaScript", "TypeScript", "Python"],
  esJunior: true,
};

let programadror2: Programador = {
  nombre: "María",
  tecnologias: ["JavaScript", "TypeScript", "Python"],
  esJunior: false,
};

console.log(programadror1);
console.log(programadror2);

export {};

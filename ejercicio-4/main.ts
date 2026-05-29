class Pelicula {
  private titulo: string;
  private protagonistas: string[];
  private actores: string[];
  constructor(titulo: string, protagonistas: string[], actores: string[]) {
    this.titulo = titulo;
    this.protagonistas = protagonistas;
    this.actores = actores;
  }

  proyectar() {
    console.log(
      `Proyectando la película ${this.titulo} con los protagonistas ${this.protagonistas.join(", ")} y los actores ${this.actores.join(", ")}`,
    );
  }
}

const pelicula1 = new Pelicula(
  "El Padrino",
  ["Marlon Brando", "Al Pacino"],
  ["James Caan", "Diane Keaton"],
);
pelicula1.proyectar();

const pelicula2 = new Pelicula(
  "El Señor de los Anillos",
  ["Elijah Wood", "Ian McKellen"],
  ["Viggo Mortensen", "Orlando Bloom"],
);
pelicula2.proyectar();

console.log(pelicula1);
console.log(pelicula2);

//console.log(pelicula1.titulo); // esto nos dará un error porque la propiedad titulo es privada y no se puede acceder desde fuera de la clase.
// sin embargo aunque el compilador nos de un error, el código se ejecutará sin problemas, porque en JavaScript no existe el concepto de propiedades privadas, pero en TypeScript sí, y el compilador nos ayuda a mantener la integridad de nuestros objetos y evitar errores de acceso a propiedades que no deberían ser accesibles desde fuera de la clase.
export {};

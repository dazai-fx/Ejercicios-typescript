class Pelicula {
    titulo;
    protagonistas;
    actores;
    constructor(titulo, protagonistas, actores) {
        this.titulo = titulo;
        this.protagonistas = protagonistas;
        this.actores = actores;
    }
    proyectar() {
        console.log(`Proyectando la película ${this.titulo} con los protagonistas ${this.protagonistas.join(", ")} y los actores ${this.actores.join(", ")}`);
    }
}
const pelicula1 = new Pelicula("El Padrino", ["Marlon Brando", "Al Pacino"], ["James Caan", "Diane Keaton"]);
pelicula1.proyectar();
const pelicula2 = new Pelicula("El Señor de los Anillos", ["Elijah Wood", "Ian McKellen"], ["Viggo Mortensen", "Orlando Bloom"]);
pelicula2.proyectar();
console.log(pelicula1);
console.log(pelicula2);
export {};

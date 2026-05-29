// genericos es una característica de TypeScript que permite crear componentes reutilizables que pueden trabajar con diferentes tipos de datos sin perder la información de tipo. Esto se logra utilizando parámetros de tipo, que son como variables para tipos de datos.
class Sorteo {
    nombre;
    // T es un parámetro de tipo que se puede usar dentro de la clase para referirse al tipo de dato que se le asignará cuando se cree una instancia de la clase.
    ticket; // la interrogación después del tipo de dato indica que la propiedad es opcional, es decir, que puede ser undefined si no se le asigna un valor.
    constructor(nombre) {
        this.nombre = nombre;
    }
    setTicket(ticket) {
        this.ticket = ticket;
    }
    getTicket() {
        return this.ticket;
    }
    mostrarInfo() {
        return `Para ${this.nombre} el ticket es: ${this.ticket}`;
    }
}
let sorteo = new Sorteo("Sergio"); // al crear una instancia de la clase Sorteo, se le asigna el tipo de dato number al parámetro de tipo T, lo que significa que la propiedad ticket solo puede ser de tipo number.
sorteo.setTicket(12345); // al llamar al método setTicket, se le asigna un valor de tipo number a la propiedad ticket, lo que es válido porque el tipo de dato de T es number.
console.log(sorteo.mostrarInfo());
export {};

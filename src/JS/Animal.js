class Animal {
    constructor(id,nombre,edad,especie,clase) {
        this.id = id;
        this.nombre = nombre;
        this.edad = edad;
        this.especie = especie;
        this.clase = clase;
    }

    mostrarInformacion() {
        return `ID: ${this.id}, Nombre: ${this.nombre}, Edad: ${this.edad}, Especie: ${this.especie}, Clase: ${this.clase}`;
    }

    getNombre() {
        return this.nombre;
    }

    getEspecie() {
        return this.especie;
    }

    getClase() {
        return this.clase;
    }
}

const animal1 = new Animal(1, "León", 5, "Felino", "Mamífero");

console.log(animal1);
console.log(animal1.mostrarInformacion());
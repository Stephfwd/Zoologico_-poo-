class Mamifero {
    constructor(id, nombre, edad, especie) {
        
    }

    emitirSonido() {
        return "El mamífero emite un sonido.";
    }

    tipoMovimiento() {
        return "El mamífero se mueve caminando o corriendo.";
    }

    mostrarInformacion() {
        return `ID: ${this.id}, Nombre: ${this.nombre}, Edad: ${this.edad}, Especie: ${this.especie}`;
    }

}

const animal2 = new Mamifero(2, "León", 5, "Felino");

console.log(animal2);
console.log(animal2.mostrarInformacion());
console.log(animal2.emitirSonido());

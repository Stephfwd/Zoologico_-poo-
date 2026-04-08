class Zoologico {
    constructor(nombre, animales=[]) {
        this.nombre = nombre;
        this.animales=JSON.parse(JSON.stringify(animales))||[];
    }

    agregarAnimal(animal) {
        this.animales.push(animal);
        localStorage.setItem('animales', JSON.stringify(this.animales));
    }

    eliminarAnimal(id) {
        this.animales = this.animales.filter(animal => animal.id !== id);
        localStorage.setItem('animales', JSON.stringify(this.animales));
    }

    listarAnimales() {
        return this.animales;
    }

    bucarAnimal(id) {
        return this.animales.find(animal => animal.id === id);
    }
}

const zoo = new Zoologico("Mi Zoo");

const animal3 = new Mamifero(Date.now(), "Tigre", 4, "Felino");

zoo.agregarAnimal(animal3);

console.log(zoo.listarAnimales());
// Clase abstracta Figura
class Figura {
  constructor() {
    if (this.constructor === Figura) {
      throw new Error("No se puede instanciar la clase abstracta Figura");
    }
  }
  getArea() {
    throw new Error("Método abstracto");
  }
  getPerimetro() {
    throw new Error("Método abstracto");
  }
  mostrarTipo() {
    throw new Error("Método abstracto");
  }
}

// Rectangulo
class Rectangulo extends Figura {
  constructor(base, altura) {
    super();
    this.base = base;
    this.altura = altura;
  }
  getArea() {
    return this.base * this.altura;
  }
  getPerimetro() {
    return 2 * (this.base + this.altura);
  }
  mostrarTipo() {
    return "Rectángulo";
  }
}

// Triangulo (triángulo genérico, lados a, b, c y altura relativa a base a)
class Triangulo extends Figura {
  constructor(a, b, c, altura) {
    super();
    this.a = a;
    this.b = b;
    this.c = c;
    this.altura = altura; // altura relativa a la base a
  }
  getArea() {
    return (this.a * this.altura) / 2;
  }
  getPerimetro() {
    return this.a + this.b + this.c;
  }
  mostrarTipo() {
    return "Triángulo";
  }
}

// Circulo
class Circulo extends Figura {
  constructor(radio) {
    super();
    this.radio = radio;
  }
  getArea() {
    return Math.PI * this.radio * this.radio;
  }
  getPerimetro() {
    return 2 * Math.PI * this.radio;
  }
  mostrarTipo() {
    return "Círculo";
  }
}

// Crear instancias
const figuras = [
  new Rectangulo(4, 6),
  new Triangulo(3, 4, 5, 2.5),
  new Circulo(3),
  new Rectangulo(2, 8),
  new Circulo(1.5),
];

// Recorrer y mostrar información
figuras.forEach((figura) => {
  console.log("Tipo:", figura.mostrarTipo());
  console.log("Área:", figura.getArea());
  console.log("Perímetro:", figura.getPerimetro());
  console.log("----------------------");
});

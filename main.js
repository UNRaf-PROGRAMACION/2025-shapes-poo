// Clase abstracta Figura
class Figura {
  area = 0;
  perimetro = 0;
  constructor() {
    if (this.constructor === Figura) {
      //throw new Error("No se puede instanciar la clase abstracta Figura");
    }
  }
  getArea() {
    return "El área es: " + this.area;
  }
  getPerimetro() {
    return "El perímetro es: " + this.perimetro;
  }
  mostrarTipo() {
    return "Figura";
  }
}

//let figura = new Figura();
//console.log(figura.getArea());
//console.log(figura.getPerimetro());

class Rectangulo extends Figura {
  constructor(b, h) {
    super();
    this.b = b;
    this.h = h;
  }

  getArea() {
    this.area = this.b * this.h;
    return "El área es: " + this.area;
  }

  getPerimetro() {
    this.perimetro = 2 * (this.b + this.h);
    return "El perímetro es: " + this.perimetro;
  }
  mostrarTipo() {
    return "Rectángulo";
  }
}

// Nueva clase Triangulo
class Triangulo extends Figura {
  constructor(base, altura, lado2, lado3) {
    super();
    this.base = base;
    this.altura = altura;
    this.lado2 = lado2;
    this.lado3 = lado3;
  }
  getArea() {
    this.area = (this.base * this.altura) / 2;
    return "El área es: " + this.area;
  }
  getPerimetro() {
    this.perimetro = this.base + this.lado2 + this.lado3;
    return "El perímetro es: " + this.perimetro;
  }
  mostrarTipo() {
    return "Triángulo";
  }
}

// Nueva clase Circulo
class Circulo extends Figura {
  constructor(radio) {
    super();
    this.radio = radio;
  }
  getArea() {
    this.area = Math.PI * this.radio * this.radio;
    return "El área es: " + this.area.toFixed(2);
  }
  getPerimetro() {
    this.perimetro = 2 * Math.PI * this.radio;
    return "El perímetro es: " + this.perimetro.toFixed(2);
  }
  mostrarTipo() {
    return "Círculo";
  }
}

// Ejemplos
let r = new Rectangulo(2, 4);
console.log(r.mostrarTipo(), r.getArea(), r.getPerimetro());

let t = new Triangulo(3, 4, 5, 6);
console.log(t.mostrarTipo(), t.getArea(), t.getPerimetro());

let c = new Circulo(5);
console.log(c.mostrarTipo(), c.getArea(), c.getPerimetro());

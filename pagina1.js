
//Pagina 1
function luz(){
    let metros = parseFloat(document.getElementById("metros").value);
    let costo = parseFloat(document.getElementById("costo").value);
    const result = metros * costo;
    document.getElementById("resul").textContent = "El resultado es: $" + result;
};

//Pagina 2
function agua(){
    let kw = parseFloat(document.getElementById("kw").value);
    let costo = parseFloat(document.getElementById("costo").value);
    const result = kw * costo;
    document.getElementById("resul").textContent = "El resultado es: $" + result;
};

//Pagina 3
function descuento(){
    let precio = parseFloat(document.getElementById("precio").value);
    const result = precio - (precio * 0.20);
    const total = result + (result * 0.15)
    document.getElementById("resul").textContent = "El resultado es: $" + result;
    document.getElementById("total").textContent = "El resultado es: $" + total;
};

//Pagina 4
function ahorro(){
    let sueldo = parseFloat(document.getElementById("sueldo").value);
    const semana = sueldo * 0.15;
    const anual = semana + (semana * 48)
    document.getElementById("resul").textContent = "El ahorro semanal es de: $" + semana;
    document.getElementById("total").textContent = "El ahorro anual es de: $" + anual;
};

//Pagina 5

function cheque(){
    let dias = parseFloat(document.getElementById("dias").value);
    let hotel = parseFloat(document.getElementById("hotel").value);
    let comida = parseFloat(document.getElementById("comida").value);
    const gastoHotel = hotel * dias;
    const gastoComida = comida * dias;
    const extras = dias * 100;
    const total = gastoHotel + gastoComida + extras;
    document.getElementById("resul").textContent =
    "Total del cheque: $" + total;
};


// Pagina 6
function potencia(){
    let resistencia = parseFloat(document.getElementById("resistencia").value);
    let corriente = parseFloat(document.getElementById("corriente").value);
    const voltaje = resistencia * corriente;
    const potencia = voltaje * corriente;
    document.getElementById("resul").textContent =
    "La potencia es: " + potencia;
};

// Pagina 7
function area(){
    let lado = parseFloat(document.getElementById("lado").value);
    const resultado = lado * lado;
    document.getElementById("resul").textContent = "El área es: " + resultado;
};

// Pagina 8
function promedio(){
    let e1 = parseFloat(document.getElementById("e1").value);
    let e2 = parseFloat(document.getElementById("e2").value);
    let e3 = parseFloat(document.getElementById("e3").value);
    const resultado = (e1 * 0.25) + (e2 * 0.25) + (e3 * 0.50);
    document.getElementById("resul").textContent = "El promedio final es: " + resultado;
};

// Pagina 9
function tiempo(){
    let edad = parseFloat(document.getElementById("edad").value);
    const meses = edad * 12;
    const semanas = edad * 52;
    const dias = edad * 365;
    const horas = dias * 24;
    document.getElementById("resul").textContent = "Meses: " + meses +"  Semanas: " + semanas + "  Días: " + dias + "  Horas: " + horas;
};

// Pagina 10
function llamada(){
    let minutos = parseFloat(document.getElementById("minutos").value);
    let costo = parseFloat(document.getElementById("costo").value);
    const total = minutos * costo;
    document.getElementById("resul").textContent =  "El costo total es: $" + total;
};
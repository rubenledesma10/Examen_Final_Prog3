
function calcularPulsaciones(word: string): void {

    let secuencia: string = "";
    let totalPulsaciones: number = 0;

    word = word.toLowerCase();

    for (let i = 0; i < word.length; i++) {

        let letra = word[i];
        let cantidad = 0;
        let numero = "";

        if ("abc".includes(letra)) {
            numero = "2";
            cantidad = "abc".indexOf(letra) + 1;
        }

        else if ("def".includes(letra)) {
            numero = "3";
            cantidad = "def".indexOf(letra) + 1;
        }

        else if ("ghi".includes(letra)) {
            numero = "4";
            cantidad = "ghi".indexOf(letra) + 1;
        }

        else if ("jkl".includes(letra)) {
            numero = "5";
            cantidad = "jkl".indexOf(letra) + 1;
        }

        else if ("mno".includes(letra)) {
            numero = "6";
            cantidad = "mno".indexOf(letra) + 1;
        }

        else if ("pqrs".includes(letra)) {
            numero = "7";
            cantidad = "pqrs".indexOf(letra) + 1;
        }

        else if ("tuv".includes(letra)) {
            numero = "8";
            cantidad = "tuv".indexOf(letra) + 1;
        }

        else if ("wxyz".includes(letra)) {
            numero = "9";
            cantidad = "wxyz".indexOf(letra) + 1;
        }

        else {
            console.log("Letra no valida: " + letra);
            return;
        }

        let pulsaciones = numero.repeat(cantidad);

        if (secuencia !== "") {
            secuencia += " - ";
        }

        secuencia += pulsaciones;

        totalPulsaciones += cantidad;
    }

    console.log("Palabra: " + word.toUpperCase());
    console.log("Secuencia: " + secuencia);
    console.log("Total de pulsaciones: " + totalPulsaciones);
}


calcularPulsaciones("PERRO");
calcularPulsaciones("CASA");
calcularPulsaciones("AAA");

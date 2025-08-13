function convertirTemperatura() {
    let celsius = document.getElementById("celsius").value.trim();

    // Validar si es un número
    if (isNaN(celsius) || celsius === "") {
        alert("Por favor ingrese un número válido.");
        document.getElementById("resultado").innerText = "";
        return;
    }

    // Convertir a número
    celsius = parseFloat(celsius);

    // Conversiones
    let kelvin = celsius + 273.15;
    let fahrenheit = (celsius * 9/5) + 32;

    // Mostrar en consola
    console.log(`Grados Kelvin: ${kelvin}`);
    console.log(`Grados Fahrenheit: ${fahrenheit}`);

    // Mostrar en DOM
    document.getElementById("resultado").innerHTML = `
        Grados Kelvin: ${kelvin.toFixed(2)}<br>
        Grados Fahrenheit: ${fahrenheit.toFixed(1)}
    `;
}
function ordenarNumeros() {
	let val1 = document.getElementById("campo1").value;
	let val2 = document.getElementById("campo2").value;
	let val3 = document.getElementById("campo3").value;

	if (val1 === "" || val2 === "" || val3 === "") {
		alert("Por favor, rellena los 3 cuadros.");
		return;
	}

	let n1 = Number(val1);
	let n2 = Number(val2);
	let n3 = Number(val3);

	let divResultado = document.getElementById("resultado");
	divResultado.style.display = "block";

	if (n1 === n2 && n1 === n3) {
		divResultado.innerHTML = `
                    <h3 style="color:blue;">¡Son iguales!</h3>
                    <p>Todos los números son: <strong>${n1}</strong></p>
                `;
	} else {
		let lista = [n1, n2, n3];

		let ascendente = lista.slice().sort((a, b) => a - b);

		let descendente = lista.slice().sort((a, b) => b - a);

		divResultado.innerHTML = `
                    <p><strong>Mayor a Menor:</strong> <br> ${descendente.join(", ")}</p>
                    <hr>
                    <p><strong>Menor a Mayor:</strong> <br> ${ascendente.join(", ")}</p>
                    
                `;
	}
}
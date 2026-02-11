let a=document.querySelector("#monto");
let b=document.querySelector("#interes");
let resultado=document.querySelector("#resultado");

function sumar(){
    let suma=parseFloat(a.value) + parseFloat(b.value);

    resultado.textContent=suma;

    resultado.style.display = "block";
}

cuota = (P * i) / (1 - Math.pow(1 + i, -n));
P = monto
i = (tasaAnual / 100) / 12
n = meses

function sumar() {
    let monto = parseFloat(document.getElementById("monto").value);
    let interesAnual = parseFloat(document.getElementById("interes").value);
    let meses = parseInt(document.getElementById("meses").value);

    let tasaMensual = (interesAnual / 100) / 12;

    let cuota = (monto * tasaMensual) / 
                (1 - Math.pow(1 + tasaMensual, -meses));

    let totalInteres = (cuota * meses) - monto;

    let resultado = document.getElementById("resultado");
    resultado.style.display = "block";

    resultado.innerHTML = `
        Cuota mensual estimada:
        <strong> DOP ${cuota.toFixed(2)}<br></strong>
        Total de interés pagados:
        <strong> DOP ${totalInteres.toFixed(2)}</strong>
    `;
}
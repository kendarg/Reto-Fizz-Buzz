let ventas = [120000, 95000, 150000, 80000, 200000];
let dias = 5;
let totalV = 0;

for (let i = 0; i < ventas.length; i++) {
    totalV += ventas[i];
}
promedio = totalV / dias;
console.log("El total es:",totalV,"\nEl Promedio es:", promedio);

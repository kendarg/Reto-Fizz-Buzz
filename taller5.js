let ventas = [120000, 95000, 150000, 80000, 200000];
let max = ventas[0];
let min = ventas[0];

for (let i = 0; i < ventas.length; i++) {
    if(ventas[i]>max){
        max = ventas[i];
        
    } else if (ventas[i]<min){
        min = ventas[i];
        
    }
}
console.log("El numero mayor es:", max);
console.log("El numero menor es:", min);
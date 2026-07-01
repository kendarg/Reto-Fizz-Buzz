
let max =21;
//! condicionales 
//* === este se coloca para indicar que si o si tiene que ser 0 para pasar por el resto.
//* Coloque un max por si se quiere aumentar la lista.
for(let i=1;i<max;i++){
   switch(true){
    case i %3=== 0 && i% 5 === 0:
        console.log("El numero es Fizz Buzz");

        break
    case i %5 ===0:
        console.log("El numero es Buzz");

        break;
    case i %3 === 0:
        console.log("El numero es Fizz");
        break;
    default:
        console.log("El numero es", i);
   }
}
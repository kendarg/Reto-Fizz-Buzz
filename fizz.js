
let max =20;
//! condicionales 
//* === este se coloca para indicar que si o si tiene que ser 0 para pasar por el resto.
//* Coloque un max por si se quiere aumentar la lista.
for(let i=1;i<max;i++){
    if(i %3 === 0 && i % 5 === 0 ){
        console.log("Fizz Buzz");
    }
    else if(i % 3 === 0){
        console.log("Fizz");
    }else if(i % 5 ===0){
        console.log("Buzz");

    }
    else{
        console.log(i)
    }
}
let fecha ='20-02-2002';

if(fecha	==	'20-02-2002'	){
console.log('Es	20	de	febrero	de	2002');
}

console.log("=== MATRIZ DE NUMEROS ===");

for (let i = 1; i <= 3; i++) {
    console.log(i);

    let fila = "";
    console.log(fila);
    console.log('aqui se muestra el segundo for');
    for (let j = 1; j <= 3; j++) {
        console.log(j);
        fila += " * ";
        console.log(fila);

    }

    console.log(fila);
}
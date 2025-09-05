const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


rl.question("Ingrese el monto de la cuanta:", (billAmount) => {
    rl.question("Ingrese el porcentaje de propina que desea dejar:", (tipPercentage) => {
        const calculateTip = (billAmount, tipPercentage) => {
        let decimal = tipPercentage / 100;
        let valor = billAmount * decimal;
        
        console.log(`El valor de la propina es: ${valor}`);

    }

    calculateTip(billAmount, tipPercentage);
    rl.close();
    });
        
});
    
    
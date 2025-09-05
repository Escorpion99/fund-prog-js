
    let billAmount = 4589.59;
    let tipPercentage = 30;
    
    function calculateTip = (billAmount, tipPercentage) => ({
        decimal = tipPercentage / 100,
        valor = billAmount * tipPercentage,
        
        console.log(`El valor de la propina es: ${valor}`);

    })
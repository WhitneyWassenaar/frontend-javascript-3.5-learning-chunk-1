console.log('Het script draait!')

// 1. Sla het ingevoerde service-type op
const chosenService = 'Uber Black';
// 2. Sla het ingevoerde aantal km's op
const chosenKm = 23;

let output = '';

// 3. Is het ingevoerde type gelijke aan 'Uber X'? Vermenigvuldig de km's dan met €2
if (chosenService === 'Uber X') {
    output = chosenKm  * 2;
    console.log('De gekozen service is Uber X');

// 4. Is het ingevoerde type gelijk aan 'Uber Black'? Vermenigvuldig de km's dan met €5
} else if (chosenService === 'Uber Black') {
    output = chosenKm  * 5;
    console.log('De gekozen service is Uber X');

// 5. Is het ingevoerde type gelijk aan 'Uber Van'? Vermenigvuldig de km's dan met €4
} else if (chosenService === 'Uber Van'){
    output = chosenKm  * 4;
    console.log('De gekozen service is Uber Van');

} else {
    console.log('Er is geen geldige optie gekozen');
}

switch (chosenService) {
    case "Uber X":
    default:
        output = chosenKm * 2;
        break;
    case 'Uber Van':
        output = chosenKm * 4;
        break;
    case 'Uber Black':
        output = chosenKm * 5;
        break;
}

// 6. Log de uitkomst in de console
console.log('Rit van €' + output + ',- bevestigen?');

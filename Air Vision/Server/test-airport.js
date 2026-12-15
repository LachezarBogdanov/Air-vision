
const response = await fetch('https://www.sofiaairport.bg/en/departures');
const html = await response.text();

const terms = [
    'departures',
    'flightNumber',
    'flightNo',
    'destination',
    'terminal',
    'gate',
    'Estimated'
];

for (const term of terms) {
    const index = html.toLowerCase().indexOf(term.toLowerCase());

    console.log(`\n--- ${term}: ${index} ---`);

    if (index !== -1) {
        console.log(html.slice(Math.max(0, index - 200), index + 500));
    }
}

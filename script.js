quotes = [
    'What goes around, comes around',
    'Laughter is the best medicine',
    'A stitch in time saves nine',
    'Make hay while the sun shines',
    'Cut your coat according to your cloth',
];

function fetchQuote(){
    let displayQuote = Math.floor(Math.random() * quotes.length);

    document.getElementById('quote').innerHTML = quotes[displayQuote]
}
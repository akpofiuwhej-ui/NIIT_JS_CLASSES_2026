let x = 50;
let y = 10;

console.log(x - y);
console.log(x + y);
console.log(x / y);
console.log(x * y);
console.log(x % y);
console.log(typeof ("5" + 2));

let a = 30;
let b = 35;
let c = 5;

let g = a + b - c;
let k = a - b + c;
let l = (a / b) % c;

console.log(g);
console.log(k);
console.log(l);

let num = "42px"
console.log(parseInt(num));
console.log(parseFloat("3.5kg"));
console.log(Number("42"));
console.log(Number(num));
console.log(String(42));

console.log(3.14159.toFixed(2));
console.log((1250000).toLocaleString());
console.log(Number.isInteger(4.2));
console.log((42).toString());

const roll = Math.floor(Math.random() * 6) + 1;
console.log("this is the dice num " + roll)

const tips = ["Drink water", "Take a break", "Stertch"];

const pick = tips[Math.floor(Math.random() * tips.length)]



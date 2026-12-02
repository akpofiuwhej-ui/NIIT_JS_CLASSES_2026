// function doHomework(subject, whenDone) {
//   console.log(`Doing ${subject} homework...`);
//   whenDone();
// }

// function celebrate() {
//   console.log("Done! Time to play.");
// }

// doHomework("maths", celebrate);

// doHomework("English", () => console.log("Yay!"));

// function calculate(a, b, z, operation) {
//   return operation(a, b, z);
// }

// console.log(calculate(5, 3, (x, y) => x + y));
// console.log(calculate(5, 3, (x, y) => x * y));
// console.log(calculate(5, 3, (x, y) => x - y));
// console.log(calculate(5, 3, 2, (x, y, z) => x + y - z));
// console.log(calculate(5, 3, 2,(x, y, z) => x / y * z));
// console.log(calculate(5, 3, 2,(x, y, z) => x * y % z));

// function appendName(Name, append) {
//   return append(Name);
// }

// console.log(appendName("Esther", () => "NIIT IKD" + "Esther"));
// console.log(appendName("Titi", () => "NIIT IKJ" + "Titi"));
// console.log(appendName("Sunday", () => "NIIT AJAH" + "Sunday"));

const products = [
    { name: "Rice", price: 45000, inStock: true},
    { name: "Beans", price: 12000, inStock: false},
    { name: "Garri", price: 8000, inStock: true},
    { name: "Yam", price: 6500, inStock: true},
 ];

 products.forEach(p =>{
    console.log(p.name)
 })
products.forEach((p, i) => {
    console.log(`${i + 1}. ${p.name}`);
});
products.forEach(p => {
    console.log(p.inStock === true)
})

let arrOfNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
arrOfNums.forEach(num => {
    console.log(num * 2)
})
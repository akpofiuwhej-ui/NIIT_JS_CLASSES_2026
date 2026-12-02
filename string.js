// let textString = "Hello World";
//Methods
/*toUpperCase
toLowerCase
trim*/

// let caps = textString.toUpperCase();
// let lows = textString.toLowerCase();
// let fullen = textString.length();
// let trimmed = textString.trim();
// console.log(caps);
// console.log(lows);
// console.log(fullen);
// console.log(trimmed);
// console.log(trimmedLen);

// let firstname = "Esther"
// letlastName = "Ogbu"
// let fullName = firstname + letlastName
// let sentence = 'Her firstName is ${firstName} and her last name is ${lastName}'
// console.log(fullName)
// console.log(sentence)

// let studentName = "Joshua";
// let cource = "Computer Science";
// let tutorName = "Ms Esther";
// let studentSentence = `My name is ${studentName} and I just started ${cource}, I am being taught by ${tutorName}`;
// console.log(studentSentence);

let fullName = "AkpofiuwheJoshua";

let Firstname = fullName.slice(0, 10);
let Lastname = fullName.slice(-6);

console.log(Firstname);
console.log(Lastname);

let article = "Ester is a woman , Ester loves to code, Ester is a good teacher";
let replacingAll = article.replaceAll("Ester", "She");
let cutstring = article.slice(0, 20);
let replaceSome = article.replace("Ester", "She");

console.log(replacingAll);
console.log(cutstring);
console.log(replaceSome);

let chistmasCheer = "Ho"
let repeatCheer = chistmasCheer.repeat(10);
console.log(repeatCheer);

const myFullName = "Esther-Uzoma-Ogbu"
let commaSplit = myFullName.split(",");
let spaceSplit = myFullName.split(" ");
let dashSplit = myFullName.split("-");

console.log(commaSplit);
console.log(spaceSplit);
console.log(dashSplit);

let newString = "She is a nice girl but she is also very smart";
let splitString = newString.split("she");

let panlidromeWord = "madam"
let reverseString  = panalidromeWord.split("").reverse().join("")
if(panlidromeWord === reverseString){
    console.log("This is a panlidrome")
}else{
    console.log("This is not a panlidrome")
}
console.log(reverseString)

function panlidrome(word){
    let reverse = word.split("").reverse().join("")

    if (Word === reverse){
         console.log("This is a panlidrome")
    }else{
    console.log("This is not a panlidrome")
}
console.log(reverse)
}
panlidrome("madam")
panlidrome("esther")



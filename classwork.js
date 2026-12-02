// 1
// const name = " Chidinma Okafor ";
// console.log(name.trim());
// 2
// const word = "javascript";
// console.log(word.toUpperCase());
// console.log(word.length);
// 3
// const city = "Lagos";
// console.log(city.charAt(0));
// console.log(city.at(-1));
// 4
// const message = "Welcome to TechCrush";
// console.log(message.includes("Tech"));
// 5
// const file = "resume.pdf";
// console.log(file.endsWith(".pdf"));
// console.log(file.startsWith("cv"));
// 6
// const phrase = "I love coding";
// console.log(phrase.indexOf("love"));
// 7
// console.log("Ha".repeat(3));
// 8
// const text = "JavaScript";
// console.log(text.slice(4));
// console.log(text.substring(0, 4));
// 9
// const email = " Esther.Ogbu@Gmail.COM ";
// const cleanEmail = email.trim().toLowerCase();
// console.log(cleanEmail);
// 10
// const fullName = "Ngozi Adaeze Bello";
// const names = fullName.split(" ");
// const username = names.at(0).toLowerCase() + "_" + names.at(-1).toLowerCase();
// console.log(username);
// 11
// // const fullName = "Tunde Bakare";
// // const names = fullName.split(" ");
// // const initials = names[0].charAt(0) + names[1].charAt(0);
// // console.log(initials);
// 12
// const msg = "I am a fronted developer";
// console.log(msg.replace("fronted", "frontend"));
// 13
// const phone = "0803-123-5544";
// console.log(phone.replaceAll("-", ""));
// 15
// const sentence = "Backend development is fun";
// const words = sentence.split(" ");
// console.log(words.length);
// 16
// const word = "hello";
// const reversed = word.split("").reverse().join("");
// console.log(reversed);
// 17
// const lower = "nigeria";
// const result = lower.charAt(0).toUpperCase() + lower.slice(1);
// console.log(result);
// 18
// const bio = "I am a software engineer who loves building products";
// console.log(bio.slice(0, 20) + "...");
// 19
// function isPalindrome(str) {
//     const clean = str.toLowerCase().replaceAll(" ", "");
//     const reversed = clean.split("").reverse().join("");
//     return clean === reversed;
// }
// console.log(isPalindrome("Level"));
// console.log(isPalindrome("Nurses Run"));
// console.log(isPalindrome("Lagos"));
// 20
// function toTitleCase(str) {
//     return str.split(" ").map(word =>
//         word.charAt(0).toUpperCase() + word.slice(1)
//     ).join(" ");
// }
// console.log(toTitleCase("i love node and react"));
// 21
// function countVowels(str) {
//     let count = 0;
//     const vowels = "aeiou";
//     for (let char of str.toLowerCase()) {
//         if (vowels.includes(char)) {
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countVowels("TechCrush"));
// 22
// function longestWord(sentence) {
//     const words = sentence.split(" ");
//     let longest = "";
//     for (let word of words) {
//         if (word.length > longest.length) {
//             longest = word;
//         }
//     }
//     return longest;
// }
// console.log(longestWord("I enjoy programming in JavaScript"));

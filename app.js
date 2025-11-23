console.log("JavaScript String Problems");

console.log("Solution # 1");
const nameInput = "Irfan ALI";
console.log(nameInput.toLowerCase());

console.log("Solution # 2");
console.log(nameInput.toUpperCase());

console.log("Solution # 3");
function countNum (nameInput) {
    return nameInput.length;
} console.log(countNum(nameInput));

console.log("Solution # 4");
function firstChrtr(nameInput) {
    return nameInput.charAt(0);
} console.log(firstChrtr(nameInput));

console.log("Solution # 5");
function lastChrtr(nameInput) {
    return nameInput.charAt(nameInput.length - 1);
} console.log(lastChrtr("Hello"));

console.log("Solution # 6");
let fruit = "Here is a red Apple in market";
let index = fruit.indexOf("Apple");

console.log(index);

console.log("Solution # 7");
let spaceIndex = fruit.indexOf(" ");
let firstWord = fruit.slice(0, spaceIndex);
console.log(firstWord);

console.log("Solution # 8");
let word = "Bad";
word = word.replace("Ba", "Goo")
console.log(word);


// console.log("Solution # 9");
// console.log("Solution # 10");
// console.log("Solution # 11");
// console.log("Solution # 12");
// console.log("Solution # 13");
// console.log("Solution # 14");
// console.log("Solution # 15");
// console.log("Solution # 16");
// console.log("Solution # 16");
// console.log("Solution # 17");
// console.log("Solution # 18");
// console.log("Solution # 19");
// console.log("Solution # 20");
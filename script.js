// // 1
// console.log("Hello Druvin".length);

// // 2
// console.log("Dhruvin".toUpperCase());
// console.log("Dhruvin".toLowerCase());

// // 3
// console.log("jawaScript".charAt(0));
// console.log("jawaScript".charAt(9));

// // 4
// let word = "react";
// let result = word[0].toUpperCase() + word.slice(1);

// console.log(result);

// // 5
// let n = "node";
// for (let char of n) {
//     console.log(char);
// }

// // 6
// let b = "banana";
// console.log(b.indexOf("a") , b.lastIndexOf("a"));

// // 7 
// let w = "i love MERN stack";
// console.log(w.includes("MERN"));

// // 8
// let p = "resume.pdf";
// if(p.includes(".pdf")) {
//     console.log("yes");
// } else {
//     console.log("no");
// }

// // 9 
// let url = "https://www.google.com";
// if(url.includes("https")) {
//     console.log("yes");
// } else {
//     console.log("no");
// }

// // 10
// let h = "hezllo";
// if (h.includes("z")) {
//     console.log("Yes, z Is present at", h.indexOf("z"));
// } else {
//     console.log("No, z is present");
// }

// // 11
// console.log("programming".slice(0,3));
// console.log("programming".substring(0,3));

// // 12
// console.log("programming".slice(-3));

// // 13
// let email = "dhruvin@gmail.com";
// console.log(email.split("@")[0]);

// // 14
// let gmail = "dhruvin@gmail.com";
// console.log(email.split("@")[1]);

// // 15
// let js = "JavaScript";
// console.log("JavaScript".split("a")[2]);

// //16
// let words = "I am learning JavaScript";
// console.log(words.split(" ").length);

// //17
// console.log("hello".split("").reverse().join());

// //18
// let orig = "madam";
// let rev = "madam";
// console.log(rev === orig);

// //19
// let string = "I like apple, apple is tasty";
// console.log(string.replaceAll("apple","mango"));

// //20
// console.log(" dhruvin ".length);
// console.log(" dhruvin ".trim().length);

// //21
// console.log("7".padStart(3,0));

// //22
// let card = "1234567812345678";
// let value1 = card.slice(-4);
// let value2 = value1.padStart(card.length, "*");

// console.log(value2);


// //23

//1
// function num(n) {
//     return n * n; 
// }
// console.log(num(5));

//2
// function largeNum (a, b) {
//     if(a > b){
//        return a;
//     } else {
//         return b;
//     }
// }
// console.log(largeNum(50 , 100));

//3
// function squareNum (num) {
//     return num * num;
// }

// result = console.log(squareNum(12));

//4
// function isEven(num) {
//     if (num % 2 === 0) {
//         console.log("Number is Even");
//     } else {
//         console.log("Number is not Even");
//     }


// }
// isEven(15);
// function greetMsg(name) {
//     const msg = `Hello ${name}`;
//     return msg;
// }

// const result = greetMsg("Yash");


// console.log(result);


// function getNumber() {
//     return 100;
// }

// const result = getNumber();

// console.log(result);

// localStorage.setItem("name" , "Kiran");

// const result = localStorage.getItem("name");

// const obj = [
//     {brand: "honda", year : 2020},
//     {brand : "toyota" , year: 2020}
// ]

// for (const ele of obj) {
//     console.log(ele.brand, ele.year);
        
// }

// for (const arr of obj) {
//     for(const key in arr) {
//         console.log(key, arr[key])
//     }
// }
//1
// const name = async () => {
//     console.log("kiran");

// }

//2
// const getNumber = async () => {
//     return 100;
// } 
//     getNumber().then((result) => {
//         console.log(result);
//     })

//3
// const promise = new Promise ((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Data Recieve");
//     }, 2000)
// });
// console.log(promise)
// const getData = async () => {
//     const result = await promise;
//     console.log(result);
// } 
// getData();

//4
// const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         return resolve("rahul");
//     }, 1000)
// });

// const getName = async () => {
//     const name = await promise;
//     console.log(name);
// }
// getName();

//5
// const fetchData = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         const obj = {
//             name: "Kiran",
//             age: 21
//         }
//         resolve (obj);
//     }, 2000)
// })

// const getData = async () => {
//     const getObj = await fetchData;
//     console.log(getObj.name);
//     console.log(getObj.age);

// }

// getData();

//6
// const getProducts = async () => {
//     const res = await fetch("https://dummyjson.com/products");
//     const data = await res.json();
//     console.log(data);
// }
// getProducts();

//7
// const getProducts = async () => {
//     const res = await fetch("https://dummyjson.com/products");
//     const data = await res.json();
//     console.log(data.title);
// }
// getProducts();

//8
// const getProducts = async () => {
//     const res = await fetch("https://dummyjson.com/products");
//     const data = await res.json();
//     console.log(data);
//     for(const title of data[title]) {
//         console.log(title);
//     }
// }

//9
//1
// let data = [
//     { name: "Amit", age: 20 },
//     { name: "Riya", age: 22 },
//     { name: "Karan", age: 21 }
// ];

// for (const ele of data) {
//     console.log(ele.name, ele.age)
// }


//2
// let data = {
//     name: "Rahul",
//     skills: ["HTML", "CSS", "JavaScript"]
// };

// for (const obj in data) {
//   if( Array.isArray(data[obj])) {
//     for (const arr of data[obj]){
//         console.log(arr);
//     }
//   } else {
//     console.log(obj, data[obj]);
//   }
// }


//3
// let data = {
//     name: "India",
//     languages: ["Hindi", "English", "Gujarati", "Bengali"]
// };
// for (const obj in data) {
//   if( Array.isArray(data[obj])) {
//     for (const arr of data[obj]){
//         console.log(arr);
//     }
//   } else {
//     console.log(obj, data[obj]);
//   }
// }


//4
// let data = [
//     { name: "Aman", marks: [45, 50, 55] },
//     { name: "Sneha", marks: [70, 75, 80] },
//     { name: "Vikram", marks: [60, 62, 65] }
// ];

// for(const obj of data) {
//         console.log(obj.name)
//     for (const ele of obj.marks) {
//         console.log(ele)
//     }    
// }


//5
// let data = {
//     username: "dhruv101",
//     email: "test@example.com",
//     address: {
//         city: "Ahmedabad",
//         state: "Gujarat",
//         pincode: 380001
//     }
// }

// for (const key in data) {
//     console.log(key, data[key])
//     for (const ele in data.address) {
//         console.log(data.address[ele]);
//     }
// }


//6
// let data = [
//     {
//         name: "Rohan",
//         department: { deptName: "Sales", floor: 2 }
//     },
//     {
//         name: "Priya",
//         department: { deptName: "HR", floor: 4 }
//     }
// ];


// for (const arr of data) {
//     console.log(arr.name)
//     console.log(arr.department.deptName)
//     console.log(arr.department.floor)
// }

// for(const arr of data) {
//     for(const obj in arr) {
//         if(typeof arr[obj] === "object") {
//             for(const deptName in arr[obj]) {
//                 console.log(arr[obj][deptName])
//             }
//         } else {
//             console.log(arr[obj]);
//         }
//     }
// }


//7
// let data = [
//     {
//         category: "Fiction",
//         books: [
//             { title: "Harry Potter" },
//             { title: "Narnia" }
//         ]
//     },
//     {
//         category: "Science",
//         books: [
//             { title: "Brief History of Time" },
//             { title: "Cosmos" }
//         ]
//     }
// ];


// for (let item of data) {                    // Array → for-of

//     for (let key in item) {                 // Object → for-in

//         if (Array.isArray(item[key])) {     // books → Array

//             for (let book of item[key]) {   // Array → for-of

//                 for (let bookKey in book) { // Object → for-in

//                     console.log(book[bookKey]); // Primitive
//                 }
//             }

//         } else {

//             console.log(item[key]);         // Primitive
//         }
//     }
// }


//8
// let data = {
//     institute: "Add Zero Group",
//     students: [
//         {
//             name: "Rakesh",
//             courses: ["React", "Node", "MongoDB"]
//         },
//         {
//             name: "Megha",
//             courses: ["HTML", "CSS", "JavaScript"]
//         }
//     ]
// };

// for (let item in data) {      //obj -> for..in
//     if (Array.isArray((data[item]))) {     //array check 
//         for (let stud of data[item]) {     //
//             for (let detls in stud) {
//                 if(Array.isArray(stud[detls])) {
//                     for(let sub of stud[detls]) {
//                         console.log(sub);
//                     }
//                 } else {
//                     console.log(stud[detls]);
//                 }
//             }
//         }
//     } else {
//         console.log(data[item]);
//     }
// }

// let data = {
//     company: "TechSoft",
//     employees: [
//         {
//             name: "Anil",
//             projects: [
//                 { id: 1, title: "E-Commerce App" },
//                 { id: 2, title: "CRM Dashboard" }
//             ]
//         },
//         {
//             name: "Reema",
//             projects: [
//                 { id: 3, title: "School ERP" },
//                 { id: 4, title: "Portfolio Builder" }
//             ]
//         }
//     ]
// }

// for (let key in data) {

//     if (typeof data[key] === "object") {

//         for (let employee of data[key]) {

//             for (let employeeKey in employee) {

//                 if (typeof employee[employeeKey] === "object") {

//                     for (let project of employee[employeeKey]) {

//                         for (let projectKey in project) {
//                             console.log(project[projectKey]);
//                         }

//                     }

//                 } else {
//                     console.log(employee[employeeKey]);
//                 }
//             }
//         }

//     } else {
//         console.log(data[key]);
//     }
// }

// let data = {
//     university: "Global University",
//     departments: [
//         {
//             deptName: "Computer Science",
//             teachers: [
//                 {
//                     name: "Dr. Aman",
//                     subjects: ["OS", "DBMS", "Networking"]
//                 },
//                 {
//                     name: "Dr. Sara",
//                     subjects: ["AI", "ML"]
//                 }
//             ]
//         },
//         {
//             deptName: "Mechanical",
//             teachers: [
//                 {
//                     name: "Mr. Raj",
//                     subjects: ["Thermodynamics", "Fluid Mechanics"]
//                 }
//             ]
//         }
//     ]
// };

// for (let key in data) {

//     if (typeof data[key] === "object") {

//         for (let department of data[key]) {

//             for (let deptKey in department) {

//                 if (typeof department[deptKey] === "object") {

//                     for (let teacher of department[deptKey]) {

//                         for (let teacherKey in teacher) {

//                             if (typeof teacher[teacherKey] === "object") {

//                                 for (let subject of teacher[teacherKey]) {
//                                     console.log(subject);
//                                 }

//                             } else {
//                                 console.log(teacher[teacherKey]);
//                             }
//                         }
//                     }

//                 } else {
//                     console.log(department[deptKey]);
//                 }
//             }
//         }

//     } else {
//         console.log(data[key]);
//     }
// }
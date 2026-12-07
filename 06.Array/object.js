// // 1
// const person = {
//     name: "John",                   
//     age: 25,                         
//     isStudent: true,                 
//     college : "SU",  
//     address: {                       
//         city: "Ahemdabad",
//     },
//     greet: function() {              
//         return "Hello EveryOne!!!"
//     }
// };

// // 2
// const employee = {
//     name : "Sandeep",
//     employeeID : 345,
//     TechSkills:["HTML","CSS","JS","PYTHON"],
//     address:{
//         city:"Ahemdabad",
//         pin:383321
//     },
//     details:function (){
//         return this.name + " is working from june 2026"
//     }
// }
// console.log(employee.details)

// //3
// const student = {
//     name: "Alice",
//     age: 18,
//     marks: 92
// };

// //4
// const student = new Object();
// student.name = "Rahul";
// student.age = 19;
// student.marks = 85;
// console.log(student)

// //5
// function Student(name, age) {
//     this.name = name;
//     this.age = age;
// }
// const student1 = new Student("Priya", 18);
// const student2 = new Student("John", 19);
// console.log(student1);
// console.log(student2);

// //6
// let student = new Object();
// student.name = "Arnav";
// student.age = 22;
// student.course="cse"
// console.log(student)

// // 7 
// const student = {
//     name:"willeam",
//     age:21,
//     city:"delhi"
// }
// console.log(student.name)
// console.log(student.age)
// console.log(student.city)
// console.log(student["city"])

// //8
// const student = {
//     name:"Arjit",
//     cours:"CSE",
//     age:19,
//     "last name":"singh",
//     email:"arjit@gmail.com"
// }
// console.log(student.name);
// console.log(student.cours);
// console.log(student.age);
// console.log(student["cours"]);
// console.log(student["last name"]);
// let key="email";
// console.log(student[key])

// // 9
// let car1 = {
//     brand: "tata",
//     model: "Nexon"
// };
// let car2 = new Object();
// car2.brand = "hyundai";
// car2.model = "Aura";

// //10
// function car(brand,model){
//     this.brand = brand;
//     this.model = model;
// }
// const car1 = new car("suzuki","Maruti");
// const car2 = new car("suzuki","swift");
// console.log(car1,car2)


// //11
// const student = {
//     name: "Ananya",
//     age: 18
// };
// student.course = "CSE";
// student["batch"] = "2025";
// console.log(student);

// //12
// const student = {
//     "first name": "Ananya",
//     "last name": "Sharma",
//     age: 21,
//     getFullName: function() {
//         return "The person's full name is "+this["first name"] + " " + this["last name"];
//     },
//     isAdult: function() {
//         if(this.age>=18){
//             return true;
//         } else {
//             return false;
//         }
//     }
// };
// console.log(student.getFullName());
// console.log(student.isAdult());

// // 13
// const arr = [1,2,3,4,5];
// for(const value of arr){
//     console.log(value)
// }

// //14
// const student = {
//     name: "Karan",
//     age: 18,
//     course: "CSE"
// };
// for(const key in student){
//     console.log(key + ": " + student[key]);
// }

// //15
// const data = {
//     name: "Aadhya",
//     age: 20,
//     course:"CSE",
//     grNum :383315
// };
// let count = 0;
// for(const key in data){
//     console.log(data[key])
//     count++;
// }
// console.log(count)

// //16
// const product = {
//     name:"Samsung Galaxy s26 ultra",
//     colors:[
//         "Obsidian Black",
//         "Titanium Silver",
//         "Emerald Green",
//         "Sapphire Blue"
//     ],
//     manufacturer:{
//         name:"Samsung Electronics",
//         country:"South Korea"
//     },
//     getDetails(){
//         return this.name+ " is manufactured by "+this.manufacturer.name;
//     }
// };
// console.log(product.getDetails());
// console.log("*",product.name);
// console.log("=>",product.colors[1]);
// console.log("=>",product.manufacturer.country);

// //17
// const student = {
//     name: "Albert",
//     address: {
//         city: "Kalol",
//         state: "Gujarat"
//     }
// };
// console.log(student.name);
// console.log(student.address.state);
// console.log(student.address.city);

// //18
// const company = {
//     name: "Apple",
//     address: {
//         city: "Cupertino",
//         state: "California"
//     },
//     employees: ["Steve Jobs", "Tim Cook", "Jony Ive"]
// };
// for(const key in company.address){
//     console.log(key + "=" + company.address[key]);
// }
// console.log(company.name);
// console.log(company.address.city);
// console.log(company.address.state);
// console.log(company.employees[1]); 

// //19
// const students = [
//     { name: "Neha", marks: 85 },
//     { name: "Raj", marks: 90 },
//     { name: "Amit", marks: 92 }
// ];
// let highest = 0;
// let topper = "";
// for(let i=0;i<=students.length-1;i++){
//     let studentdata = students[i];
//     if(studentdata.marks>highest){
//         highest=studentdata.marks
//         topper = studentdata.name
//     }
// }
// console.log(topper)
// console.log(highest)

// //20
// const student = {
//     name: "Ananya",
//     age: 18,
//     course: "CSE"
// };
// console.log("address" in student)
// console.log("name" in student)
// console.log(student.hasOwnProperty("email"))
// console.log(student.hasOwnProperty("age"))

// //21
// const student = {
//     name: "Ananya",
//     age: 18,
//     course: "CSE"
// };
// let keys = Object.keys(student);
// console.log(keys)
// let value  = Object.values(student);
// console.log(value)
// let entry = Object.entries(student);
// console.log(entry)

// // 22
// let institute = {
//     name : "SU",
//     city : "Kalol",
//     pincode : 383328,
//     rating : 0.5
// }
// console.log(Object.keys(institute));
// console.log(Object.values(institute));
// console.log(Object.entries(institute));

// //23
// const pro = {
//     name:"Iphone18",
//     price:50000,
//     discount : 10,
//     calculateFinalPrice:function(){
//         let finalPrice = this.price-((this.price*(this.discount))/100);
//         return finalPrice;
//     }
// }
// console.log(pro.calculateFinalPrice())

// // 24
// const student = { name: "Rohan" };
// const key = "name";

// console.log(student.key);   // undefined (wrong)
// console.log(student[key]);  // Rohan (correct)

// //25
// const obj = {
//     name: "Lisa",
//     full name: "Lisa Johnson"   //"full name" 
// };

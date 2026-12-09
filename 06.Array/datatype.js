//1  primitive datatype
// let a = 10;
// let b = a;
// b=20
// console.log(a)


// //2  non-primitive datatype, refernce datatype
// const a = {
//     name:"rajesh"
// }
// let b =a;
// b.name = "rakesh";
// console.log(a)


// //3
// const arr = ["ashil","aarav","aarna"]
// let arr2 = arr;
// arr[2]="aarman";
// arr2.push("aakansha")
// arr2.reverse()
// console.log(arr)


// //4
// function greet(name){
//     name = "sham"
// }
// const user = "ram";
// greet(user);
// console.log(user)


// //5 call by refernce value  , call by sharing
// function greet(student){
//     student.name = "sham"  //changes reflected in user
// }
// const user = {
//     name:"ram"
// }
// greet(user);
// console.log(user)


// //6
// const arr= function(arr){
//     arr[1]=99;
//     arr.push(100)
// }
// let nums = [10,20,30];
// test(nums)


// //7
// let greetMsg = "hello";
// let sre = greetMsg[0]="H" + greetMsg.slice(1);
// console.log(greetMsg , sre)


// //8
// let pet = "cat"
// let loud = pet.toUpperCase();
// console.log(pet,loud)


// //9
// let arr = [10,20,30]
// arr[0]=99;
// console.log(arr)


// //10
// let stuent = {
//     name:"aetvdgtb"
// }
// stuent.name = "kejfnnrhnvoern";
// console.log(stuent)


// //11
// var students = [
//     { name: "Meera", marks: 88 },
//     { name: "Kabir", marks: 76 },
//     { name: "Ananya", marks: 92 }
// ];
// let filter = []
// for(let i = 0;i<=students.length-1;i++){
//     if(students[i].marks>=85){
//         filter.push(students[i])
//     }
// }
// console.log(filter)


// //12
// var students = [
//     { name: "Meera", marks: 88 },
//     { name: "Kabir", marks: 76 },
//     { name: "Ananya", marks: 92 }
// ];
// let sorted = students.sort(function(a, b) {
//     return a.marks-b.marks
// });
// console.log(sorted)
// let sorted1 = students.sort(function(a, b) {
//     return b.marks-a.marks
// });
// console.log(sorted1)


//13

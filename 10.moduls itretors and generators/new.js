// import { num, substraction, addition } from './class.js';

//import { sayhello } from "./class";

// console.log(num(10));
// console.log(addition(10,20));
// console.log(substraction(20,10))


// import y from "./class.js"
// console.log(y)


// export function greet(){
//     return 'hi,good morning!'
// }

// export  function sayhi(){
//     return 'codinggita'
// }

// export function bye(){
//     return 'goodbyeee'
// }


// import{student,marks,sayhello} from "./class.js"

// console.log(marks[1])
// console.log(sayhello())
// let s1=new student("sameer",19,"kalol");
// console.log(s1)


// function greet(){
//     return "Good Afternoon!"
// }
// let x = 10;
// let y = 20;
// function welcome(){
//     return "Good Afternoon"
// }
// export {greet,x,welcome};
// export default y;

// let sutdent = {
//     name:"anand",
//     address:{
//         city:"kalol"
//     }
// }
// let student2={...sutdent};
// let student2=Object.assign({},student)
// student2.name=student.name


// let arr1 = ["amar","aman","ansh",["arav",26]];
// let arr2 = [...arr1]
// let arr2=JSON.parse(JSON)


// let arr = [1,2,3,4,5]
// let filter = arr.filter((ele,index,arr)=>{
//     if(ele%2==1){
//         return ele
//     }
// })
// let fil = arr.filter(num=>num%2==0);
// console.log(fil,arr)

// function greet(){
//     console.log("hello")
// }
// function sub(a,b){
//     console.log(a-b)
// }
// export{add}


class student {
    constructor(name,age,city){
        this.name=name;
        this.age = age;
        this.city=city;
    }
    introduce(){
        console.log(`Hi I am ${this.name}`)
    }
}
let s1 = new student("Abhijeet",21,"Kalol");
let s2 = new student("Arnav",23,"Ahemdabad")
console.log(s1)
console.log(s2)
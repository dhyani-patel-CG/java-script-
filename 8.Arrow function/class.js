// function greet(){
//     console.log("Good Afternoon!")
// }
// greet()


// const greet = function(){
//     console.log("Good AfterNoon")
// }


// const greet = () => {
//     console.log("Good afternoon")
// }
// greet();


// function sayHi(name){
//     console.log("HI",name)
// }
// sayHi("dhyani")


// const Sayhi = (name) => {
//     console.log("Hi" , name)
// }
// Sayhi("ram")


// function delta(){
//     console.log("delta is nothing but diffrentation")
// }
// delta()


// let delta = () => {
//     console.log("delta is nothing but diffrentation")
// }
// delta()


// const greet = name => {
//     console.log("hello" , name)
// }
// greet("Dhyani")


// const add = (a, b) => {
//     console.log(a + b);
// };
// add(10, 20);


// function greet(){
//     return "Good Afternoon!"
// }
// console.log(greet())


// const greet = () => {
//     return "Good Afternoon!"
// }
// console.log(greet())


// const greet = () => "Good Afternoon!"
// console.log(greet())


// function sayhi(name){
//     return "Hi " + name;
// }
// console.log(sayhi("kartik"))


// const sayhi = name =>"Hi " + name;
// console.log(sayhi("kartik"))


// const handladd = (a,b) => a+b;
// console.log(handladd(10,20))


// const findavg = (a,b,c ) => (a+b+c)/3
// console.log(findavg(1,2,3))


// const handledata = () => ({name:"aryan" , age:20})
// console.log(handledata())


// function greet(name="User"){
//     return "Hello "+name;
// }
// console.log(greet());


// const add = (a=9,b=-8) => a+b;
// console.log(add())


// let arr = [1,2,3,4,5,7];
// arr.forEach((num)=>{
//     console.log(num)
// })


// let num = [1,2,3,4,5,0,9];
// num.forEach((num)=>{
//     console.log(num*3)
// })


// let arr = [1,4,9,16,25]
// arr.forEach((ele,ind)=>{
//     console.log("The number "+ (ind+1) +" is having a square root =>"+ele**(1/2))
// })


// let price = [100,200,300,250]
// price.forEach((element,index,array)=>{
//     array[index]=element-element*0.10
// })
// console.log(price)


// let color = ["Red","Yellow","Green"]
// color.forEach(color=>console.log(color))


// let arr = [1,2,3,4,5]
// let newArr=arr.forEach(num=>{
//     return num**2
// });
// console.log(newArr) // foreach does not return anything


// const num = [1,4,9,16,25]
// let squares =  num.map((e,i,a)=>{
//     return Math.sqrt(e,i,a)
// })
// console.log(squares)


// const num = [1,4,9,16,25]
// let squares =  num.map(e=>{
//     return Math.sqrt(e)
// })
// console.log(squares)


// let students = ["aman","amar","amit","aditya"];
// let data = students.map(students=>students.toUpperCase())
// console.log(data)


// let cart = {
//     products:[
//         {name:"Redme Note 7 Pro",price:25000,rating:9.7},
//         {name:"Samsung TV",price:33000,rating:9.0},
//         {name:"LG Fridge",price:30000,rating:9.3}
//     ]
// }
// let data = cart.products.forEach((e , i)=>{
//     console.log("The product "+i+1,"has a price =>" , e.price,"RS")
// })
// let data = cart.products.map(product=>product.name);
// console.log(data)


// let arr = [1,2,3,4,5,6,7]
// let filter = arr.filter((num)=>{
//     if(num%2==0){
//         return num
//     }
// })
// console.log(filter)
// let filter = Array.filter(num=>num%2!=0);
// console.log(filter)


// const cities = ["Ahemdabad","Delhi","Banglore","Pune"]
// let filterc = cities.filter(city.length<=5)
// console.log(filterc)


// let cart = {
//     products:[
//         {name:"Redme Note 7 Pro",price:25000,rating:9.7},
//         {name:"Samsung TV",price:33000,rating:9.0},
//         {name:"LG Fridge",price:30000,rating:9.3}
//     ]
// }
// let exp = cart.products.filter(ele=>products.price>=30000)
// console.log(exp)

let fruites = ["kiwi","apple","banana","apple","kiwi"];
let ans = fruites.reduce((acc,curr)=>{
    if(acc(curr)==undefined){
        
    }
})
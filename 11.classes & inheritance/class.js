// class student {
//     constructor(name,age,city){
//         this.name=name;
//         this.age = age;
//         this.city=city;
//     }
//     introduce(){
//         console.log(`Hi I am ${this.name}`)
//     }
// }
// let s1 = new student("Abhijeet",21,"Kalol");
// let s2 = new student("Arnav",23,"Ahemdabad")
// console.log(s1.name)
// console.log(s2.name)
// s1.introduce()
// s2.introduce()



// class product {
//     constructor(name,price){
//         this.name = name;
//         this.price = price;
//     }
//     displayDetails(){
//         console.log(`Product name is ${this.name}. Product price is ${this.price}.`)
//     }
// }
// let s1 = new product("Laptop",60000);
// s1.displayDetails()


// class books {
//     constructor(book,price){
//         this.book = book;
//         this.price = price;
//     }
//     discountPrice(){
//         console.log("Book discount price is",this.price-((this.price*10)/100))
//     }
// }
// let b1 = new books("The Power of Rules" , 600)
// b1.discountPrice()


// class bankAccount{
//     constructor(accountHolder,balance){
//         this.accountHolder = accountHolder;
//         this.balance = balance;
//     }
//     deposite(amount){
//         console.log("After deposite balance is ",this.balance+=amount)
//     }
//     withdraw(amount){
//         if(this.balance>0 && amount<=this.balance){
//         console.log("After withdrawing balance is ",this.balance-=amount)
//     }else{
//         console.log("Insufficient Balance")
//     }
//     }
//     checkBalance(){
//         console.log("Your current balance is ",this.balance)
//     }
// }
// let b1 = new bankAccount("dhyani",500000);
// b1.deposite(500)
// b1.withdraw(4000)
// b1.checkBalance()


// class person{
//     constructor(name,age){
//         this.name = name;
//         this.age=age;
//     }
//     introduce(){
//         console.log(`Hi my name is ${this.name}. my age is ${this.age}`)
//     }
// }
// class student extends person{

// }
// let s1 = new student("Ayush",19)
// console.log(s1)
// s1.introduce()


// class Vehical {
//     constructor(brand,model){
//         this.brand = brand;
//         this.model = model;
//     }
//     start(){
//         console.log("Vehical started!")
//     }
// }

// class car extends Vehical{
//     drive(){
//         console.log("Your car is ready to drive!!")
//     }
// }
// let c1 = new car("TATA","NEXON");
// console.log(c1.brand,c1.model);
// c1.start();
// c1.drive();


// class person{
//     constructor(name,age){
//         this.name = name;
//         this.age=age;
//     }
//     introduce(){
//         console.log(`Hi my name is ${this.name}. my age is ${this.age}`)
//     }
// }
// class student extends person{
//     constructor(name,age,city){
//         super(name,age);
//         this.city = city;
//     }
// }
// let s1 = new student("Dhyani",19,"Kalol")
// console.log(s1.introduce())


// class person {
//     introduce(){
//         console.log("Hi , I am Person.")
//     }
// }
// class student{
//     introduce(){
//         console.log("Hi , I am Student.")
//     }
// }
// let s1 = new student();
// s1.introduce()


// class animal{
//     makeSound(){
//         console.log("Some Animal Makes Sounds!")
//     }
// }
// class cat extends animal{
//     makeSound(){
//         console.log("Cat says MEOW!!")
//     }
// }
// class dog extends animal{
//     makeSound(){
//         console.log("Dog barks!!")
//     }
// }
// let Dog = new dog();
// Dog.makeSound()
// let Cat = new cat();
// Cat.makeSound()


// class Notification{
//     send(){
//         console.log("Notification preparing...")
//     }
// }
// class Emailnotification extends Notification{
//     send(){
//         console.log("Email Notification send!")
//     }
// }
// let email = new Emailnotification()
// email.send()


// class payment{
//     processoayment(){
//         console.log("Waiting to select your payment method...")
//     }
// }
// class UPI extends payment{
//     processoayment(){
//         console.log("you are paying with UPI payment!")
//     }
// }
// class CreditCart{
//     processoayment(){
//         console.log("you are going to pay with creditcard method!")
//     }
// }
// let Payment = new payment()
// Payment.processoayment()
// let upi = new UPI()
// upi.processoayment()
// let creditcard = new CreditCart()
// creditcard.processoayment()


// class person{
//     info(){
//         console.log("Hi, I am a person.")
//     }
// }
// class Employee extends person{
//     details(){
//         console.log("I am a Employee.")
//     }
// }
// class Managger extends Employee{
//     intro(){
//         console.log("I am a Manager.")
//     }
// }
// let manager= new Managger();
// manager.intro()
// manager.info()
// manager.details()

// class person{
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     info(){
//         console.log(`Hi, I am ${this.name}.My age is ${this.age}.`)
//     }
// }
// class Employee extends person{
//     constructor(name,age,employeeid , salary){
//         super(name,age)
//         this.employeeid = employeeid;
//         this.salary = salary;
//     }
//     details(){
//         console.log(`my Employee ID is ${this.employeeid}, my salary is ${this.salary}.`)
//     }
// }
// class Manager extends Employee{
//     constructor(name,age,employeeid,salary,teamsize){
//         super(name,age,employeeid,salary)
//         this.teamsize = teamsize;
//     }
//     data(){
//         console.log(`My team size is ${this.teamsize}.`)
//     }
// }
// let manager = new Manager("Ram",25,"E32I345q",280000,10)
// manager.info()
// manager.details()
// manager.data()


// class person{
//     introduce(){
//         return 'hi i an person.'
//     }
// }
// class student extends person{
//     introduce(){
//         console.log(super.introduce());
//         return 'Hi, i am student.'
//     }
// }
// class faculty extends person{
//     introduce(){
//         console.log(super.introduce());
//         return 'Hi, i am teacher.'
//     }
// }
// let s1 =new faculty();
// console.log(s1.introduce())


// class shape{
//     calculatearea(){
//         console.log('calculating an area...')
//     }
// }
// class circle{
//     calculatearea(r){
//         return Math.PI*(r**2)
//     }
// }
// class rectangle{
//     calculatearea(l,b){
//         return l*b
//     }
// }
// let c= new circle()
// console.log(c.calculatearea(5))
// let e= new rectangle()
// console.log(e.calculatearea(4,10))



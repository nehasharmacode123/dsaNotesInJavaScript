// words vs keyword 

// variable vs declarations

// var, let, const - line-by-line comparison

// var a = 12;

// var username = 'harsh';
// var num = ((23*12-89)%45)*122;

// g = 12; //bad code 

// var c;
// var b = 12;
// let;
// let d = 12;
// const f = 12;

// declarations and initialization

// var a; //declare
// var a = 12; //declare and first value dena

// let a;
// let a = 12;

// var a = 12;

// window mein add hota hai.
// function scoped hota hai.
// aap frse declare kr skte ho same name se and error nahi aayega.

// var a = 122;
// console.log(a);

// let a = 12;
// let a = 122;
// console.log(a); //error aayanga

// const discount = 12;

// const dulha = "Lab";
// const dulhan = "Laby";

// let dulha = "Lab";
// let dulhan = "Laby";

// dulha = "haramzada";

// console.log(`${dulha} weds ${dulhan}`);

// const dulha1 = "Lab";
// const dulhan1 = "Laby";

// dulha1 = "haramzada";

// console.log(`${dulha1} weds ${dulhan1}`);


// var b = 12;
// console.log(window);

// function abcd(){
//     if(true){
//         var a = 12;
//     }
    
// }

// var a = 12;
// var a = 13;

// scope (global, block, functional)

// function fnc(){
//     var a = 12;
// } // functional scope

// var a = 13; // global scope

// var a = 14;

// {
//     block scope
// }

// {
//     var a = 12;

// }

// var a = 12;

// {
//     let a = 12;
// }

// function abcd(){
//     if(true){
//         var a = 12;
//     }
// }

// function abcd(){
//     if(true){
//         let a = 12;
//     }
// }

// Reassignment, redeclaration

// var a = 12;
// a = 13;

// var a = 233;


// let b = 12;
// b = 32;

// let b = 33 // not possible for redeclaration in js

// var a = 12;
// a = 13;

// var a = 55;

// Temporal Dead Zone => utna area jitne mein js ko pta toh hai variable exist krta hai pr woh apko value nhi de skta

// console.log(a);


// const a = 12;


// console.log(a);


// var a = 12;

// arr = [1,2,3,4,5];

// Hoisting impact per type
// var a = undefined;

// hoisting => ek variable ko jab js mai banaate hai to woh variable 2 hisso mai toot jaata hai uska  declare part upper chala jaata hai aur initalization part neecha reh jaata hai.
// console.log(a);


// var a = 12;

// console.log(a);


// let a = 12;

// console.log(a);


// const a = 12;

// var -> hoist -> undefined
// let -> hoist -> X
// const -> hoist -> X

// why var leaks outside block but let doesn't

// why const allows changing object properties

// Think of variables as containers scoped by purpose

// Guess the output tasks (based on hoisting)
// Block-level counter using let/const

// Base of all JS, mandatory in functions, loops, API logic

// console.log(nm);

// var nm = "Harsh";

// console.log(age);

// let age = 25;

// var x = 1; //global 

// {
//     var x = 2 //global
// }

// console.log(x);

// let a = 10; //block scope //global variable

// {
//     let a = 20; // block scope
//     console.log("Inside:", a);
    
// }
// console.log("Outside:", a);

// confusion 

// 1.) why var leaks outside block but let doesn't

// if(true){
//     var a = 1;
//     let b = 2;
// }

// console.log(a); // 1
// console.log(b); // ReferrenceError

// why const allows changing object properties

// const person = { name: "Neha"};
// person.name = "Sharma"; // ✅ allowed
// person = {}; // ❌ not allowed

// console.log(person);

// Data types

// primitive data type (directly copy)
// referrence data type (not directly copy)

// 2.) Data types + Type System

// ✅ Teach:
// Primitive types(string,number,boolean,null,undefined,symbol,bigint)
// Reference types(arrays,objects,functions)
// Dynamic typing
// type of quirks(e.g, typeof null === 'object')
// Type coercion (== vs ===)
// Truthy vs falsy values

// 📝 Common Confusion

// Why NaN is a number
// undefined vs null
// "5" + 1 vs "5" - 1

// ✂️ Mindset:

// Think about types like expected input/output

// practice:

// predict the result: true + false, null + 1,5 + "5", !!undefined

// Type System/Data types => data ka type

// 12 harsh true [] {} () null undefined NaN Symbol bigInt

// primitives => bani bnaye aate hai aur inko copy kiya jaa skta hai.

// primitive -> aisi saari values jinko copy karne pr tumhe ek real copy mil jaaye 
// string, number, boolean, null,undefined, symbol, bigint

// reference data type /non-primitive data type => inko copy karne pr real copy nahi miliangi but apko reference milega parent ka
// arrays, objects, functions
// [] {} ()

// male, female, others

// let a = 12;
// let b = a

// a = a + 2;

// console.log(`a is ${a}`); // a k pass kudh k 12 value hai
// console.log(`b is ${b}`); // b k pass kudh k 12 value hai.

// reference value => ap use directly copy nhi kr skte 

// let a = [1,2,3];
// let b = a;
// b.pop();


// console.log(`a is ${a}`);
// console.log(`b is ${b}`);

// ''- single quotes
// "" - double quotes
// `` - backticks

// 12 - integer
// 12.3 - number

// true, false
// let a = true;
// let b = false;

// null ka matlab hai apne jaan boojh kar koi value nhi di




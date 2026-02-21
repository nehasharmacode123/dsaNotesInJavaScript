// ES6

// what is Rest operator & spread operator

// What is rest operator in js
// Example rest

// function restParameter(a,b,...rest){
//     console.log(a,b,rest);
    
// }

// restParameter(1,2,3,4,5,6,7,8)

// write some example where you can use rest operator in real project

// suppose you have created one website and then website user will come and user can add lots of products but he will purchased only 3 products. so that time i want to saved all products in my array that can user will be purchased in the future.

// let productView = ['LCD Tv', 'camera', 'watch', 'freeze', 'laptop', 'vivo29 mobile phone'];

// function purchasedProduct(a,b,c){
//     return a+b+c;
// }

// const addProduct = purchasedProduct(productView)

// console.log(addProduct);


// let productView = ['LCD Tv', 'camera', 'watch', 'freeze', 'laptop', 'vivo29 mobile phone'];

// function purchasedProduct(a,b,c,...rest){
//     return (`${a} ${b} ${c} ${rest}`);
// }

// const addProduct = purchasedProduct('LCD Tv', 'camera', 'watch', 'freeze', 'laptop', 'vivo29 mobile phone')
// console.log(addProduct);

// 2.) rest operator used in object as well as;

// let items = {
//     productName: "LCD Tv",
//     cameraProduct: "camera",
//     watchProduct: "watch",
//     electricProduct: "freeze"
// }

// const copyObject = {...items, electricProduct: "Laptop acer29", Product: "mixi"}
// console.log(copyObject);

// const accessObject = {...items}
// console.log(accessObject);

// 3.) Example 1: Collecting Extra Arguments

// function addNumbers(...numbers){
//     return numbers.reduce((sum, num)=> sum + num, 0)
// }

// console.log(addNumbers(2,4,6)); //12;

// console.log(addNumbers(1,2,3,4)); //10

// Example 2: With Fixed Parameters

// function intro(firstName, lastName, ...hobbies){
//     console.log(`Name: ${firstName} ${lastName}`);
//     console.log(`Hobbies: ${hobbies}`);
    
// }

// intro("Neha", "Sharma", "Coding", "Music", "Dance");

/*
✅ Key Points:

Rest operator always comes last in parameters.

It packs multiple values into an array.

Often used in functions with unknown number of arguments.
*/

// +++++++++++++++++++++++++++++++

// what is reduce and where i will use reduce in js

// 🔹 What is reduce() in JavaScript?

// The reduce() method is an array method in JavaScript.
// It executes a callback function for each element of the array and reduces it to a single value (number, string, object, array, etc.).

// Array.reduce((accumulator, currentValue)=>{
    //logic
// }, initialValue);

// accumulator → stores the result after each iteration.

// currentValue → current element being processed.

// initialValue → (optional) starting value of the accumulator.

// Example 1: Sum of Numbers

// const numbers = [1,2,3,4,5];

// const res = numbers.reduce((acc,curr)=>acc+curr);

// console.log(res);

// practice rest operator in my mind

// rest

// function addNumber(a,b,c,...rest){
//     console.log(rest);
//     console.log(arguments);
//     return a + b + c
// }

// const res = addNumber(2,6,5,9,10)
// console.log(res);


// spread

var names = ["neha", "anuj", "vivek"];

function getNames(name1,name2,name3){
    // console.log(name1);
    // console.log(name2);
    // console.log(name3);
    console.log(name1,name2,name3);
    
}

// getNames(names[0], names[1], names[2]);
// getNames(...names)
getNames(names)







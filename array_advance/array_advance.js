// Advance Array in javascript

// # Day 15 - 40 Days of javascript - Javascript Array Master Course

// # 📚 Course Flow



// 1.) - [ ] Introduction
// 2.) - [ ] What is an Array in JavaScript?
// 3.) - [ ] How to create an Array in Javascript?
// 4.) - [ ] How to get elements from an Array in JS?
// 5.) - [ ] How to add Elements to an Array in JS?
// 6.) - [ ] How to Remove elements from an Array in JS?
// 7.) How to Determine if a value is an Array in JS?
// 8.) - [ ] Array Destructuring in JavaScript?
// 9.) - [ ] How to Assign a Default Value to a variable?
// 10.) - [ ] How to Skip a value in an Array?
// 11.) - [ ] Nested Array Destructuring in JS?
// 12.) - [ ] How to use the rest parameter in JS?
// 13.) - [ ] How to Use the Spread Operator in JS?
// 14.) - [ ] Destructuring use Cases in JavaScript?
// 15.) - [ ] How to swap values with destructuring?
// 16.) - [ ] How to merge array?
// 17.) - [ ] The length property?

// const mixedArray = [100, true, "tapasScript", {} ]

// index = The position of an element in the array is known as its index.
// index start with 0
// index end with length - 1

// const salad =['tomato', 'potato', 'peers', 'bengal', 'onion', 'carrot', 'ladyfinger'];

// function Car(model){
//     this.model = model
// }

// const bmwCar = new Car('BMW X1')
// console.log(bmwCar);

// function Car(model){
//     this.model = model;
// }

// const bmwCar = new Car("BWM X1");
// console.log(bmwCar);

// const ferrai = new Car("Ferrai X2");
// console.log(ferrai);

// let anotherSalad = new Array('tomato', 'potato', 'peers', 'bengal', 'onion', 'carrot', 'ladyfinger')

// console.log(salad);

// console.log(anotherSalad);

// console.log(salad === anotherSalad);

// const two = new Array(5);
// console.log(two);

// const two1 = new Array(1,2);
// console.log(two1);

// console.log(salad[0]); //tomato
// console.log(salad[2]); //peers
// console.log(salad[5]); //carrot

// for(let i = 0; i <= salad.length-1; i++){
//     console.log(`Element at index ${i} is ${salad[i]}`);
    
// }

// push() - insert the element in the end

// const ret = salad.push("peanut")
// console.log(ret); // 8

// console.log(salad);


// unshift() - interst the begnning of the array.

// const unRet = salad.unshift('peanut')
// console.log(unRet);
// console.log(" ");

// console.log(salad);

// Remove array in element

// pop method - remove the element of the end of the array. and this will also chnge the original array.

// console.log(salad);

// const popRet = salad.pop()
// console.log(popRet); // return pop element 

// console.log(salad);

// shift() - this will remove beginning of array

// console.log(salad);

// const shiftRet = salad.shift()
// console.log(shiftRet);

// console.log(salad);

// How to Copy and Clone an Array in JS?

// slice() -copy

// const saladCopy = salad.slice();
// console.log("Salad Before Copy ", salad);
// console.log("Salad After Copy ", saladCopy);

// console.log(salad === saladCopy); //false

// How to determine if a value is an Array in JS?

// const arrayFind = Array.isArray(['tomato', 'potato', 'peers', 'bengal', 'onion', 'carrot', 'ladyfinger'])

// console.log(arrayFind); //true

// const arrayTomato = Array.isArray('tomato') // false
// console.log(arrayTomato);

// const arrayTomObj = Array.isArray({'tomato': '1'}) // false
// console.log(arrayTomObj);

// const arrayChecked = Array.isArray([]) // true
// console.log(arrayChecked);

// const arr = [1,2,3,4]
// const arrayCheck = Array.isArray(arr);

// console.log(arrayCheck);

// # Array Destructuring in JavaScript?

/*
const tomato = salad[0];
const mushroom = salad[1];
const Carrot = salad[5];
*/

// const [tomato, mushroom, carrot] = ['tomato', 'mushroom', 'carrot'];

// console.log(tomato, mushroom, carrot);
// console.log(tomato);

// # How to Assign a Default value to a Variable?

// # How to skip a value in an Array?


// const [tomato1, mushroom1] = ['tomato'];
// console.log(tomato1, mushroom1);

// const [tomato, mushroom = 'mushroom'] = ['tomato'];

// console.log(tomato);
// console.log(mushroom);

// console.log(tomato, mushroom);

// # another case
// const [tomato, mushroom, carrot] = ['tomato', 'mushroom', 'carrot'];

// console.log(tomato);
// console.log(carrot);

// const [tomato, ,carrot] = ['tomato', 'mushroom', 'carrot'];

// console.log(tomato);
// console.log(carrot);


// # Nested Array Destructring in JS?

// [1, 2, [4, [6, 8, ['q']]]];

let fruits = ['apple', 'papaya', 'banana', ['tomato', 'potato', 'carrot']];

// const veg = fruits[3][2]; //['tomato', 'potato', 'carrot']
// const carrot = veg[2] //'carrot'

// console.log(veg);

// let [,,,,[,,carrot]] = ['apple', 'papaya', 'banana', ['tomato', 'potato', 'carrot']];

// # How to Use the Rest Parameter in JS?
// # How to Use the Spread Operator in JS?

// Rest vs Spread

// ... 

// destructring syntax
const [] = []

// rest operator use for left side and we used rest opertor for variable

// spread operator use for right side operator and we used spread operator for array and value itself

// const [tomato, potato, ...rest] = ['tomato', 'potato', 'peers', 'bengal', 'onion', 'carrot', 'ladyfinger']

// console.log(tomato);
// console.log(potato);
// console.log(rest);

// const mySalad = ['tomato', 'potato', 'peers', 'bengal', 'onion', 'carrot', 'ladyfinger'];

// const mySaladCopy = [...mySalad]

// console.log(mySalad);
// console.log(mySaladCopy);

// console.log(mySalad === mySaladCopy);

// # How to Swap Values with Destructuring?
// Swapping

let first = 'apple';
let second = 'Guava';

// [first, second] = [second, first]

// console.log(first);
// console.log(second);


// # How to Merge Arrays?

// let firstFruits = ['apple', 'mango'];
// let secondFruits = ['papaya', 'guava', 'lichi'];

// const fruitAll = [...firstFruits, ...secondFruits]

// console.log(fruitAll);

// # The length Property
// length is a property in javascript Array not a method

// const arr1 = [11, 21, 73];
// const arr2 = new Array(7);

// console.log(arr1.length); //3
// console.log(arr2.length); //7

// what is the largest value in array

// 2 ** 32 -1 //4294967295

// Interesting thing -> you can modify array length

// arr1.length = 2 ** 32
// console.log(arr1);

// arr1.length = -1
// console.log(arr1);

// arr1.length = 0
// console.log(arr1);

// arr1.length = 9
// console.log(arr1);

// # Javascript Array Methods

// How to create, Remove, Update, and Access Arrays in JavaScript?

// concat() //immutable method

// const firstEle = [1,2,3,];
// const secondEle = [4,5,6];
// const thirdEle = [7,8,9];

// const merged = firstEle.concat(secondEle, thirdEle);

// console.log(merged);

// console.log(firstEle);  //[1, 2, 3]
// console.log(secondEle); //[4, 5, 6]

// array.concat(arr1, arr2,..,..,..,arrN); // how many array you cancat in js

// # join()

// const emotions = ['sad', 'happy', 'exicted', 'joy'];

// const joined = emotions.join()
// const joined1 = emotions.join(' ')
// const joined2 = emotions.join(', ')
// const joined3 = emotions.join('# ')
// const joined4 = emotions.join(' <=> ')

// console.log(joined);
// console.log(joined1);
// console.log(joined2);
// console.log(joined3);
// console.log(joined4);

// [].join() //return ""

// fill() method => this change the original array

// const colors = ['red', 'blue', 'green'];

// colors.fill("pink")

// console.log(colors);













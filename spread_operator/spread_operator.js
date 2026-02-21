// ES6
// Rest & Spread Operator

//Example rest

// function addNumbers(a,b,c,...d){
//     console.log(d);
//     console.log(d[0]);
//     console.log(d[1]);
    
//     return a+b+c
// }
// const result = addNumbers(2,5,6,8,9)

// console.log(result);

// spread operator example

// var names = ["Anuj", "vivek", "abhishek"];

// function getNames(name1,name2,name3){
//     console.log(name1, name2, name3);
    
// }

// getNames(names[0], names[1], names[2])
// getNames(...names)


// how can i used spread & rest in object

// var students={
//     name: "Ajay",
//     age: "28",
//     hobbies:["cricket","Singing"]
// }

// const age = students.age;
// console.log(age);

// const {age,name,hobbies} = students;
// console.log(age,name,hobbies[0],hobbies[1]);

// const {age,...rest} = students;
// const {...rest} = students;

// console.log(rest);
 // console.log(age);

 // Spread in obj

// var newStudent = {
//     ...students,
//     age:"29"
// }

// console.log(newStudent);


// const num1 = [1,2,3,4];
// const num2 = [5,6,7,8,9];
// const num3 = [10,11,12,13];

// const myName = 'Anurag';

// const nums = num1.concat(num2)
// console.log(nums);

// const numMixed = [...num1, ...num2, ...num3, ...myName]
// console.log(numMixed);


// console.log(...myName);

// const user = {
//     name: 'Anurag',
//     age: 25,
// }

// const updatedUser = {...user, city: "dehli"}

// console.log(updatedUser);


const num1 = [1,2,3,4];
const num2 = [5,6,7,8,9];

// const numMixed = [...num1, ...num2]
// console.log(numMixed);

function addNums(){
    console.log(arguments);
    
        let sum = 0

        for(let i = 0; i < arguments.length; i++){
            sum += arguments[i];
            
        }
        return sum
}

// const sum = addNums(2, 5, 8, 4);
// console.log(sum);

const addArray = addNums(...num1, ...num2)

console.log(addArray);
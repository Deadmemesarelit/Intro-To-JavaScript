//Why use JavaScript? JavaScript's main purpose is to run in all web browers.

// Chapter 1: Intro to JavaScript
/*Variables are useful to storing data. And data just tells the computer that its meaningful.
'Undefined,' 'Null,' 'Boolean,' 'String,' 'Symbol,' 'Number,' and 'Object.'
Each of these variable types have their own contents.*/

//Ex:

var myName = "Cassidy";
//var allows for the declared variable to be used anywhere in the code, and it can be reassigned.
myName = 8;

let ourName = "freeCodeCamp";
//let allows for the decleared variable to be used only within its scope. 
const PI = 3.14;
//const is a variable that can never change. Mostly useful for values that are meant to be the same through the entire code.

//Assigning variables
var a;
var b = 2;
console.log(a)
a = 7;
b = a;

console.log(a);
//Initilazing variables with Assignment operator
var a = 9;
//Unintitalazed variables
var a = 1;
var b = 2;
var c = "My ";

a = a + 1;
b = b + 3;
c = c + "String";
//Case sensitive 
var myAwesomeDog = "Sparky";
var myFavoriteDrink = "Water";
var myNumber = 100;
//camelCases are useful when declaring variables because it tells us that it CAN be changed.
//Also, variables are case sensitive. For example, if I have something like 'MyAweSOmeDog, it won't be the same as 'myAwesomeDog.'

//Adding, subtracting, muitiplying, and dividing 2 numbers
var add = 10 + 10;
var difference = 10-5;
var multiply = 3*3;
var divide = 4 / 2;
//Quickest way to increment values
var number = 87;
number += 1;
//What this will do is add 1 to the number global variable.

//Escape sequences in strings
/*****
 * \' Single quote
 * \" double quote
 * \\ backslash
 * \n newline
 * \r carriage
 * \t tab
 * \b backspace
 * \f form fed
 */
var myString = "FirstLine\n\t\\SecondLine\nThirdLine";
console.log(myString);

//Concating string with + operator
// This is considered to be useful for situations where we want to allow for a long string. For example:
var helloUser = "Hello, " + "Cassidy!";
console.log(helloUser);
//Concating with += operator
var myString = "Hello, ";
myString += "Cassidy!";
console.log(myString);
//Concating strings with variables
//Now, this is useful for when we want to use the contents of a variable with a string. There are plenty of applications where this will be useful in.
var fullName = "Cassidy January";
var introduction = "Hello, my name is "+fullName+ ", and I am so glad to meet you!";
console.log(introduction);
//Appending variables to strings
var anAdjective = "Great!";
var ourStr = "JavaScript is... ";
ourStr += anAdjective;
//Finding the length of the string
var firstNameLength = 0;
var firstName = "Quin";
firstNameLength = firstName.length;
console.log(firstName.length);
//Bracket Notation to find the first letter of a name
var firstLetterOfName = "";
var nameOne = "Henry";
firstLetterOfName = nameOne[0];
//Bracket Notation to get Nth character of a string
var firstLetterOfName = "";
var nameOne = "Henry";
firstLetterOfName = nameOne[1];
//Bracket Notation to get the last letter of a string
var firstName = "Junior";
var lastLetterOfName = firstName[firstName.length - 1];

console.log(lastLetterOfName);
//Word Blanks
function wordBlanks(myNoun, myAdjective, myVerb, myAdverb){
    var result = "";
    result += "The "+myAdjective+ " " +myNoun+ " sliped off the fidge and "+myVerb+ " " + myAdverb + "!";
    return result;
}

console.log(wordBlanks("Cat", "Small", "Fell", "quickly"));

//Storing muitiple values in a array
var ourArray = ["Value", 50];
//Nested array
var ourArrays = 
[
["Marry", 23],
["Jammy", 34],
];
//Access arrays data with indexes
var ourArray = [50,60,70];
var myArray = ourArray[0];
//Changing a value within a array
var aArray = [10,20,30];
aArray[0] = 45; // aArray will now be [45, 20, 30]
//Accessing muiti-dimensional arrays with indexes
var myArrays = [
["One", 1],
["Two", 2],
["Three", 3],
["Four", 4]
];
console.log(myArrays[0][1]);
//Manipulate Arrays with the push() 
var ourArray = ["One", "Two", 3];
ourArray.push(["Four", 5]);
console.log(ourArray);
//Maipulate Arrays with the Pop() 
var ourArray = [
["James", 100],
["Kimbery", 300],
["Jordan", 230],

]
var removedTable = ourArray.pop()
console.log(ourArray);
//Manipulate arrays with Shift() 
//This is similar to pop(). But this function will remove the first value of a table instead.
var ourArray = [1,2,3];
var removedValue = ourArray.shift();
//Manipulate arrays with unshift()
//Similar to push(), this function will add a element to the beginning of a array.
var ourArray = ["Cat", "Dog", "Cow", "Pig"];
var animal = ourArray.unshift("Chicken");

//Shopping List
var shoppingList = [
    ["cereal", 4],
    ["Plastic Spoons boxes", 2],
    ["Chicken", 1],
    ["Dr. Pepper 20 oz bottle", 3]
]
//Writing reusable code with functions
//This is the most common way to make coding easier. 
//
function print(){
    console.log("Hello, world!");
}

//Passing arguments in a function
//When intializing a function, we can put in our parameters in the parathesis. 
function argsPrint(value){
    console.log(value);
}
argsPrint("Hello, world!")

//Global scope and functions
/* global scope means it can be seen anywhere in your javascript code.*/
var myGlobal = 10;

function two(){
    var item = "";
    if (typeof myGlobal != undefined){
        item = "myGlobal is not undefined.";
    }
    else if (typeof myGlobal == undefined){
        item = "myGlobal is undefined.";
    }
    argsPrint(item);
}
two()
//Local scope and functions
//Whenever we declare a variable in a function, it can only be used in said function
function myLocalScope(){
    var myVar = 5;
    console.log(myVar);
}
myLocalScope()
//The line of code below me will try to access the variable, but it won't be able to since myVar is declared within myLocalScope function.
//console.log(myVar);
//Global scopes vs local scopes in functions
var outerWear = "T-shirt";

function myOutfit(){
    var outerWear = "sweater";


    return outerWear;
}
console.log(myOutfit());
console.log(outerWear);
//Return values in a function
function minusSeven(num){
    return num - 7;
}

console.log(minusSeven(11));
//Understanding undefined value returned from a function
var num = 0;
function addThree(){
    sum = sum + 3;
}

function addFive(){
    sum += 5;
}
//Assignment with a returned value
var changed = 0;

function change(num){
    return (num + 5) / 3;
}

changed = change(10);
//Stand in line
//In Computer Science a cue is a abstract data structure where items are kept in order.
function nextInLine(arr, item){
    arr.push(item);
    return arr.shift();
}

var testArr = [1,2,3,4,5];

console.log("Before " + JSON.stringify(testArr));
console.log(nextInLine(testArr, 6));
console.log("After " + JSON.stringify(testArr));
//Boolean values
/* Booleans are a stable when it comes to most code. Its mostly used in situations where we are required to detest whether a value is true or not.*/
function welcomeToBooleans(){
    return true;
}
//If Statements
// one of the more powerful tools of Computer science because if its versitility.
function myIfandElseFunction(isItTrue){
//When using booleans in if statements, you can just say if (Boolean) {} than saying 'if (Boolean == true){}.'
    if (isItTrue){
        argsPrint("This value is true!");
    }
    else{
        argsPrint("This value is false!");
    }
}
//Comparison operators
function ifComparison(num){
    if (num > 10){
        return true;
    }
    else if (num < 10){
        return false;
    }
}

//Chain of if-else statements
//Useful for situations where we're tasked to make plenty of statements regarding how many situations we would want to happen. 
var compliments = ["Cool pitch!", "Good catch!", "Fast runner!", "Quick reflexes!", "Want to hang out sometime?"];
function compliment(interestlevel){
    
    if (interestlevel == 1){
        return compliments[0];
    }
    else if (interestlevel == 2){
        return compliments[2];
    }
     else if (interestlevel == 3){
        return compliments[3];
    }
     else if (interestlevel == 4){
        return compliments[4];
    }
     else if (interestlevel >=5 ){
        return "I think I am in to you~";
    }
    else{
        return undefined;
    }
}

// Switch statements
// These are better than a chain of if-else statements because they allow us to use less lines of code.
var flirtGame = ["The recommended amount of kisses is unlimited.", 
"*You began to fluster as they glance at you...*", 
"You know, you're a really good talker.", 
"*You began to think about the romance you'll have.*", "I got a question... Can we kiss?"]
function flirtGames(number){
    switch (number){
        case 1: return flirtGame[0]; break;
        case 2: return flirtGame[1]; break;
        case 3: return flirtGame[2]; break;
        case 4: return flirtGame[3]; break;
        case 5: return flirtGame[4]; break;
    }
}
//Switch statements default settings

var romance = [
"*As you began walking into the dorm room, you can began to feel extremly fluster, thinking about the things that you will do with him.*",
"Before we do continue, I want you to know that... This is my first time...",
"*He is fine with it, and even likes that its your first time.*",
"As the door opens, you can smell the scent of clean clothes... You both began to make out.",
"The lights were off."
]

function romanceGame(value){
    var answer = "";

    switch (value){
        case "Hot": return romance[0]; break;
        case "Confession": return romance[1]; break;
        case "Relief": return romance[2]; break;
        case "Intimate": return romance[3]; break;
        case "Lights off": return romance[4]; break;
        default: "";
    }
}
//Returning true or false functions
//This function just checks whether a is greater than b or not.
function isGreater(a, b){
    return a > b
}
console.log(isGreater(10, 1));
//return early patterns from functions
//We can leave functions early simply by adding return 
function abTest(a, b){

    if (a < 0 || b < 0){
        return undefined;
    }

    return Math.round(Math.sqrt(a) + Math.sqrt(b));
}
console.log(abTest(-1, 3));
//Counting cards
//Whenever we call the cc function, and add a number, like 100, we will increment the global variable 'count.' 
var count = 0;
function cc(card){
    switch (card){
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
        case 6:
        count ++;
        break;

        case "J":
        case "Q":
        case "K":
        case "A":
        count --;
        break;
    }

    var holdBet = 'Hold';
    if (count > 0 ){
        holdBet = 'Bet';
    }
    return count + " " + holdBet;
}

console.log(cc("K"));
//Build JavaScript Objects
//Objects re similar ot arrays, except instead of indexes to access data, you use properties.
var human = {
    'name': "Cindy",
    'age': 34,
    'language': 'english',
    'sex': 'female',
    'relation': ["BESTFRIEND!", "SUPER-DUPER BESTFRIEND!"]
}
//Accessing object properties via dot notation
var job = {
    'name': "cooking",
    'hourlyPay': 20,
    'mealsPerHour': 12,

}
var jobName = job.name
//You can also use bracket notations as well to access objects as well. Mainly used when there's a object with a space.
var myObjectValue = {
    "My homework": "Physics",
    "My Lunch": "Turkey and Cheese Sandwich",
    "My Friend": "Jacob"
}

var myHomework = myObjectValue["My Friend"];
console.log(myHomework);
//Accessing object properties with variables
var house = {
    12: "Living Room",
    15: "Dining Room",
    20: "Master bed room",
    21: "kitchen",
    30: "Bathroom"
}

var livingRoom = 12;
var room = house[livingRoom];
//Updating object properties
var ourCat = {
    'Name': 'Maclaurin',
    'Age': 9,
    'Size': 'Small',
    'Favorite food': 'Tuna',
}
ourCat.Age = 10;
console.log(ourCat.Age);
//Adding new properties to an object
var peanutButterAndJellyTutorial = {
    'Step One': 'grab a plate',
    'Step Two': 'grab the Peanut butter and Jelly',
    'Step Three': 'grab a kitchen knife',
}
peanutButterAndJellyTutorial['Step Four'] = 'Open the can of jelly, and dip the kitchen knife in it.'
//Deleting properties from an object
var knights = {
    'Orion': 'Smart',
    'Nocturne': 'Brave',
    'Knight C': 'Cool'
}
delete knights["Knight C"];
//Using objects for look ups
function phoneticLookUp(val){
    var result = "";

    var lookUp = {
        'alpha': 'Adams',
        'beta': 'Boston',
        'charile': 'Chicago',
    };
    result = lookUp[val];
    return result;
   
}
console.log(phoneticLookUp("charile"));
//testing objects for Properties

var objectsIOwn = {
    gift: "Toy Train",
    pet: "Cat",
    bed: "King Size",
}

function checkObj(obj){

    if (objectsIOwn.hasOwnProperty(obj)){
        return objectsIOwn[obj];
    }else{
        return 'Not found!';
    }

}
console.log(checkObj('bed'));
//Manipulating complex objects
var today = [
    {
        'month': 'January',
        'day': '2nd',
        'year': '2026',
        'time': [
            'Military Time: 13:36',
            'Regular Time: 1:37',
        ],
        'Snowing': false,
    },
    {
        'Things I did today': [
            'Walked',
            'played Forsaken on Roblox',
            'And coding on Visual Studio code',

        ],
        'Confidence': [
            '78%',
            'I like cats',
            'Cassidy is chill'
        ]
    }
];
//Accessing nested objects
var backroomLevels = {
    "level_0": {
        'name': 'The Tutorial',
        'Saftey level': '3 out of 5',
        'Enitities': 'Bacteria' 
    },
    "level_1": { 
        'name': 'Habitiable Zone',
        'Saftey level': '2 out of 5',
        'Enitities': 'Smilers'
    },
    "level_2":{
        'name': 'Pipe Dreams',
        'Saftey levels': '4 out of 5',
        'Enitities': [
            'Hounds',
            'Smilers',
            'Death Moths'
        ]
    },
    "level_3":{
        'name': 'Eletrical Station',
        'Saftey levels': '5 out of 5',
        'Enitites': [
            'Skin Stealers',
            'Hounds'
        ]
    }
};

var tutorialLevel = backroomLevels.level_0.name;

console.log(tutorialLevel);
//Accessing nested arrays
var plants = [
    {
        type: 'Strawberry',
        data: [
            'Sweet',
            'Brigh red',
            'Used to make Jam'
        ]
    },
    {
        type: 'Tree',
        data: [
            'Tall',
            'Produces Oxygen',
            'Leaves can change color depending on the season'
        ]
    }
]
var accessingTree = plants[1].data[1];
console.log(accessingTree);

// function addingNewBackroomLevels(level, name, saftey, enitities){
//     if (name === "" || saftey === "" || enitities === "" || level === ""){
//         return "Please have a vaild name for each term..";
//     }

//    var newLevel = backroomLevels.push(level)
//    newLevel.push(name);
//     return newLevel;
// }
// console.log(addingNewBackroomLevels('level_4', 'Offices', '1 out of 5', 'N/A'))

//Iterate with while loops
//Another vital tool used in all of computer science because of its usefullness.
var myArray = [];
i = 0
while (i < 5){
    myArray.push(i);
    i++;
}
console.log(myArray);
//Iterate with for loops
//The most common form of a loop in JavaScript
var ourArray = [];
for (var i = 0; i < 5; i++){
    ourArray.push(i);
}
console.log(ourArray);
//Iterate odd numbers with a for loop
var anotherArray = [];
for (var i = 0; i < 10; i += 2){
    anotherArray.push(i);
}
console.log(anotherArray);
//counting backwards with a for loop
var theArray = [];
for (var i = 10; i > 0; i--){
    theArray.push(i);
}
console.log(theArray);
//Iterate through an array with a for loop
var ourArr = [9, 10, 11, 12];
var ourTotal = 0;

for (var i = 0; i < ourArr.length; i++){
    ourTotal += ourArr[i];
}
console.log(ourTotal);
//Nested for loops
function muitiplyAll(arr){
    var product = 1;

    for (var i = 0; i < arr.length; i++){
        for (var j = 0; j < arr[i].length; j++){
            product *= arr[i][j];
        }
    }
    return product;
}
var product = muitiplyAll([[1,2,3], [4,5,6], [7,8,9]]);
console.log(product);
//Iterate with do... while loops
var myArray = [];
var i = 10;

do {
    myArray.push(i);
    i++
}while (i < 5)
console.log(i, myArray);
//Profile lookup
var contacts = [
    {
        'name': 'Orion',
        'age': '11208',
        'firstIteration': '2020',
        'activities': [
            'Gym',
            'Cooking',
        ],
        'partner': 'Nocturne'

    },
    {
        'name': 'Nocturne',
        'age': '87',
        'firstIteration': '2020',
        'activities': [
            'Make up',
            'Dressing',
        ],
        'partner': 'Orion'
    },
    {
        'name': 'Sachi',
        'age': '55',
        'firstIteration': '2020',
        'activities': [
            'Forging',
            'Reading',
            'Dressing'
        ],
        'partner': 'Garet'
    },
    {
        'name': 'Liminal',
        'age': 'Unknown',
        'firstIteration': '2021',
        'activities':[
            'Mathematics',
            'Writing',
            'Dressing'
        ],
        'partner': 'Vagabond'
    },
    
]

function lookUpProfile(name, prop){
    for (var i = 0; i < contacts.length; i++){
        if (contacts[i].name === name){
            return contacts[i][prop] || 'no such property';
        }
    }
    return 'no such contact';
}
var data = lookUpProfile("Orion", 'age');
console.log(data);
//Generate random fractions; Math.floor
var randomNumberBetween0and19 = Math.floor(Math.random() * 20);
function randomFraction(){
    return Math.floor(Math.random() * 10);
};
console.log(randomFraction())
//Generate a random number within a range
function ourRandomRange(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
};
console.log(ourRandomRange(23, 65));
//Use the Parse function
//Parse allows us to change a string into a int.
function convertToInteger(str){
   
    return parseInt(str);
};
convertToInteger("56");
//Use a ParseInt Function with a Radix
function turnToInt(str){
    return parseInt(str, 2);
}
console.log(turnToInt("100111001"));
//Use the Conditional (Ternary) Operator
//Useful for if-else statements since they do pretty much the same thing.
//condition ? statement-if-true : statement-if-false;
function checkIfTrue(num1, num2){
    return a === b ? true : false;
}

checkIfTrue(1, 100);
//Using muitiple conditional (Ternary) operators
function checkSign(num){

    return num > 0 ? 'Positive' : num < 0? 'negative' : 'zero'
}
console.log(checkSign(-100));
//Differences between let and var keywords
//To declare a variable you must use the 'var' word - But in 2015, new ways to declare variables were added, which were let and cosnt.
//let doesn't let you declare a variable twice. 

/*let catName = 'Jimmy';
/ let catName = 'Bob';
THIS WILL ERROR!*/
var catName = 'Jimmy';
var quote;

function catTalk(){
    "use strict";
    catName = "Quin";
    quote = catName + " Said 'hi!'";
};
//Compare success of the var and let keywords
function checkScope(){
    "use strict";
    let wkejfbwkj = "function scope";
    if (true){
        //var wkejfbwkj = "block scope";
        console.log("Block scope i is: ", wkejfbwkj);
    }
    console.log("Function scope i is: ", wkejfbwkj);

    return wkejfbwkj; 
}
checkScope();
//Declare a read-only variable with the const keyword
//This function will error because its trying to change 'SENTENCE' because its assigned as a constant, meaning it can't be changed.
/*function printManyTimes(str){
    "use strict";

    const SENTENCE = str + ' is cool!'; 
      SENTENCE = str + ' is amazing
      THIS WILL ERROR!
    
   
}*/

function printManyTimes(str){
    "use strict";

    const SENTENCE = str + ' is awesome!';

    for (let i = 0; i < 10; i++){
        console.log(SENTENCE);
    }
}
printManyTimes("JavaScript")
//Mutate an Array declared with const
const S = [5, 7, 2];
function editInPlace(){
    "use strict";

    //s = [2, 5, 7]
    S[0] = 2;
    S[1] = 100;
    S[2] = 9;
}
editInPlace();
console.log(S);
//Prevent object mutation
function freezeObj(){
    "use strict";
    const MATH_CONSTANT = {
        PI : 3.14
    };

    Object.freeze(MATH_CONSTANT);

    try {
        MATH_CONSTANT.PI = 99;

    }catch (ex){
        console.log(ex);
    }
    return MATH_CONSTANT.PI;
}
const PIVALUE = freezeObj();
console.log(PIVALUE)
//Using arrow functions to write concise Anonymous functions
const MAGIC = () => new Date();
//Write arrow functions with parameters
const COOL_MAGIC = (num1,num2) => num1 + num2;
console.log(COOL_MAGIC(33, 34));
//Write higher order arrow functions
const realNumberArray = [1,2,3,4,5,6,7,8,9,0];

const squareList = (arr) => {
    const squaredIntegers = arr.filter(num => Number.isInteger(num) && num > 0).map(x => x * x);
    return squaredIntegers;
};

const squaredIntegers = squareList(realNumberArray);
console.log(squaredIntegers);

const increment = (function(){
    return function increment(number, value = 1){
        return number + value;
    };
})();
console.log(increment(10, 2));
console.log(increment(10));
//Using the rest operator with function parameters
//This will allow for a infinite number of arguments to be passed in.
const sum = (function(){
    return function sum(...args){
        return args.reduce((a, b) => a + b, 0);
    };
})();
console.log(sum(1, 2, 3));
//Using the Spread Operator to evaulate arrays
//Useful for making arrays an copy of another array
/*ex: Say I want arr2 to be arr1
arr2 = arr1;
This will make arr2 always the same as arr1, even if it changes, arr2's contents will be the same as the contents of arr1.
To fix this problem, we need to assign the Spread operator. This will make arr2 its own array without it being changed by the array its assigned to.
arr2 = [...arr1];
*/
const arr1 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY']
let arr2;
(function(){
    arr2 = [...arr1];
  // arr2 = arr1;
    arr1[0] = 'potato'
})();
console.log(arr2);
//Use Destructing Assignment to assign Variables from objects
var voxel = {x: 3.6, y: 10.0, z: 12.3};

var x = voxel.x;
var y = voxel.y;
var z = voxel.z;
//The code above me is a slower and longer way of doing this compared to the code BELOW.

const {x : firstValue, y : secondValue, z : thirdValue} = voxel;
/*What this is doing is copying the values of x, y, and z into their respective variables, which are a, b, and c.
The contents of x is 3.6, so x = a, a = 3.6
The contents of y is 10.0, so y = b, b = 10.0
The contents of z is 12.3, so z = c, c = 12.3
*/
const AVG_TEMP = {
    today: 65.3,
    tomorrow: 71
};

function getTempOfTomorrow(avgTemperature){
    "use strict";

    const {tomorrow: TEMP} = avgTemperature;
    return TEMP;
};

argsPrint(getTempOfTomorrow(AVG_TEMP));
//Destructing Assignments with nested objects
const CALORIES_PER_POUND = 3500;
const CURRENT_POUNDS = 272;
const AVG_MINUTESWALKED = {
    yesterday: {mins: 180, calories: 1337.7},
    today: {mins: 240, calories: 1727},

    goal: {poundsGoal : 180, poundsToLose : 92},
    

}

function caloriesToBurn(avgMinutesWalked){
    "use strict";
    const {goal : {poundsToLose: CALORIES_TO_BURN}} = avgMinutesWalked;
};
argsPrint(caloriesToBurn(AVG_MINUTESWALKED));
//Create strings using Template Literals
const PERSON = {
    'name': 'Jack Baker',
    'age': 23,
};

const GRETTING = `Hello, my name is ${PERSON.name}! 
And I am ${PERSON.age}`; 
console.log(GRETTING);

const RESULTANT = {
    success: ["Congragulations, you won!", "Awesome! You are a winner!", "Rockstar!"],
    failue: ["Ah, better luck next time!", "Try again later!", "LOSER!."],
    skipped: ["You were skipped!", "Skipped!", "Your turn was skipped!"]
};

function makeList(arr){
    const resultDisplayArray = [];

    for (let i = 0; i < arr.length; i++){
        resultDisplayArray.push(`<li class="text-warning">${arr[i]}</li>`)
    };

    return resultDisplayArray;

};
const TEST = makeList(RESULTANT.success);
argsPrint(TEST);
//Write concise Object Literal Declariation Using simple fields
const createPerson = (name, age, gender) =>({name, age, gender})
console.log(createPerson('james', 33, 'Male'));
//Write concise Declarative Functions
//This allows us to create functions within an table.
const FAN = {
    speedPerBlade: 4,
    velocity(constant){
        "use strict";
        this.speedPerBlade = constant;
    }
}
FAN.velocity(10);
argsPrint(FAN.speedPerBlade);
//Use class stynax to define a constructor function
class friend{
    constructor(name, favoriteActivity){
        this.name = name;
        this.favoriteActivity = favoriteActivity;
    }
}

var henry = new friend('Henry', 'Chess');
argsPrint(henry.name); argsPrint(henry.favoriteActivity);

function makeClass(){
    class recommendedSleep{
        constructor(hours, minutes){
            this.hours = hours;
            this.minutes = minutes;
        }
    }
    return recommendedSleep;
}
const RECOMMENDED_SLEEP = makeClass();
const NINE_HOURS = new RECOMMENDED_SLEEP(9, 30);
argsPrint(NINE_HOURS.minutes);
//Using getters and settings to control access to an object
//NEVER FORGET TO RETURN THE CLASS WHEN USING IN FUNCTIONS!!!
class book{
    constructor(author){
        this._author = author;
    }
    //getter
    get writer(){
        return this._author;
    }
    //setter
    set writer(updatedAuthor){
        this._author = updatedAuthor;
    }
   
}

function newClass(){
    class entity{
        constructor(name){
            this._name = name;
        }
        get name(){
            return this._name;
        }
        set newName(newName){
            this._name = newName;
        }
    }
    return entity;
}
const entity = newClass();
const newEntityName = new entity('Death Moth');
let newName = newEntityName._name;
newEntityName._name = "Vile";
newName = newEntityName._name ;
argsPrint(newName);
//Understand the differences between import and required
// "type: module";
import { upperCase } from "./Hello.js";
const ALL_CAPS = upperCase("that is something for sure");
argsPrint(ALL_CAPS);
//Use export to reuse a code block
import * as IMPORTINGTEST from "./Hello.js";
//Creating an export fallback with export defaut
import subtract from "./Hello.js";
argsPrint(subtract(10, 100));
let something = IMPORTINGTEST.NUMBER_TWO - 100;
argsPrint(something);
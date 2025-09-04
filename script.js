// ES6 Tasks

// ==============
//  Global Scope
// ==============

// ● Declare variables using var, let and const outside of any function or block.
// ● Log all three variables to the console.

var globalVar = "Global Var";
let globalLet = "Global Let";
const globalConst = "Global Const";

console.log(globalVar);
console.log(globalLet);
console.log(globalConst);

// ● Are they accessible globally?
// ● Yes they are globally accessible, But only var attaches to the window object, let and const do not.

// ================
//  Function Scope
// ================

// ● Create a function and declare variables using var, let and const inside the function.
// ● Try to log all three variables to the console outside the function.

function funcScope(){
    var funcVar = "Var inside function";
    let funcLet = "Let inside function";
    const funcConst = "Const inside function";
}
funcScope()

// console.log(funcVar);     ❌ReferenceError
// console.log(funcLet);     ❌ReferenceError
// console.log(funcConst);   ❌ReferenceError

// ● What do you observe?
// ● Variables declared inside a function are not accessible outside.

// =============
//  Block Scope
// =============

// ● Use an if statement and declare variables using var, let and const inside the block.
// ● Try to log all three variables to the console outside the block.

if(true){
    var ifVar = "Var inside if";
    let ifLet = "Let inside if";
    const ifConst = "Const inside if";
};

console.log(ifVar);
// console.log(ifLet);     ❌ReferenceError
// console.log(ifConst);   ❌ReferenceError

// ● What do you observe?
// ● Var is accessible outside the block, but let and const are not.

// ===================
//  Hoisting with var
// ===================

// ● Write code where you log a var variable before it is declared.

console.log(hoistingVar);
var hoistingVar = "Hoisting with var";

// ● What value do you get?
// ● undefined, because var is hoisted (declared at the top but not assigned yet).

// =============================
//  Hoisting with let and const
// =============================

// ● Write code where you log a let variable before it is declared.
// ● Write code where you log a const variable before it is declared.

// console.log(hoistingLet);    ❌ReferenceError
let hoistingLet = "Hoisting with let";

// console.log(hoistingConst);  ❌ReferenceError
const hoistingConst = "Hoisting with const";

// ● What kind of error do you get?
// ● ReferenceError: Cannot access before initialization (for both let and const).

// ================
//  Re-declaration
// ================


// ● Try to declare the same variable name twice using var, let and const.

var sameNameVar = "First";
var sameNameVar = "Second";
console.log(sameNameVar);           // "Second"

let sameNameLet = "First";
// let sameNameLet = "Second";      ❌SyntaxError

const sameNameConst = "First";
// const sameNameConst = "Second";  ❌SyntaxError

// ● What happens in each case?
// ● var allows re-declaration (last value kept).
// ● let and const do not allow re-declaration (SyntaxError).

// ===============
//  Re-assignment
// ===============

// ● Declare variables using var, let and const and assign them a value. Then reassign them a new value.

var reassignVar = "First";
reassignVar = "Second";         
console.log(reassignVar);       // "Second"

let reassignLet = "First";
reassignLet = "Second";      
console.log(reassignLet);       // "Second"

const reassignConst = "First";
// reassignConst = "Second";    ❌TypeError

// ● What happens in each case?
// ● var and let allows re-assignment (last value kept).
// ● const does not allow re-assignment (TypeError).

// ==========================
//  Temporal Dead Zone (TDZ)
// ==========================

// ● Declare let and const variables inside a block but try to log them before the declaration.

// console.log(TDZLet);    ❌ReferenceError
let TDZLet = "TDZ with let";

// console.log(TDZConst);  ❌ReferenceError
const TDZConst = "TDZ with const";

// ● What error do you get? Why?
// Accessing let or const before declaration. ReferenceError because of the Temporal Dead Zone.

// =================================
//  When to use var, let, and const
// =================================

// ● Write a piece of code to demonstrate a good use case for var, let and const

function forVar() {
    for(var i = 3; i > 0; i--){
        console.log(i)
    }   
}
forVar();
// ● var is function-scoped

for(let i = 0; i <= 3; i++){
    console.log(i)

};
// ● let is block-scoped, changeable

const forConst = ['array', 'object'];
console.log(forConst);
// ● const is block-scoped, cannot be reassigned

// ======================
//  String Interpolation
// ======================

// ● Create variables for a person's first name and last name.
// ● Use a template literal to create a full name string and log it to the console.

const firstName = "Zaid";
const lastName = "Ali";

console.log(`${firstName} ${lastName}`);

// ====================
//  Multi-line Strings
// ====================

// ● Use a template literal to create a multi-line string and log it to the console.

console.log(`He's a YouTuber and comedian.
He was born and raised in Waterloo.
he has lived in Canada for most of his life.`);

// ====================
//  Simple Expressions
// ====================

// ● Create variables for two numbers.
// ● Use a template literal to create a string that includes the sum of the numbers.
// ● Log the string to the console.

let first = 15;
let second = 20;

console.log(`${first} + ${second} = ${first + second}`);

// ================
//  Function Calls
// ================

// ● Create a function that takes two numbers and returns their product.
// ● Use a template literal to call this function inside a string and log the result to the console.

function multiply(a, b) {
    return a * b;
}

console.log(`${multiply(2, 6)}`);

// ============================
//  Creating a Tagged Template
// ============================

// ● Write a simple tag function that takes a template string and logs it.
// ● Use this tag function with a template literal.

function tagged(strings, values) {
console.log(`Strings: ${strings}
Values: ${values}`);
return;
}

let name = "ayesha";
tagged`my name is ${name}`

// ============
//  Formatting
// ============

// ● Write a tag function that formats a string by making it uppercase.
// ● Use this tag function with a template literal.

function formatting(strings, values) {
console.log(`Strings: ${strings}
Values: ${values.toUpperCase()}`);
return;
}

let names = "wania";
formatting`my name is ${names}`

// ===================
//  Conditional Logic
// ===================

// ● Create a variable for the current hour.
// ● Use a template literal to display a different message depending on whether it's morning (before 12 PM) or afternoon (after 12 PM).

let currentHour = new Date().getHours().toLocaleString().includes('PM') ? 'PM' : 'AM';

let message = currentHour < 12 ? 'morning' :
              currentHour < 18 ? 'afternoon' :
              "evening";
              
console.log(`Good ${message}`);

// ================================
//  Loops within Template Literals
// ================================

// ● Create an array of items.
// ● Use a template literal to generate an HTML list (<ul> and <li> elements) from the array and log it to the console.

const list = ['Apple', 'Mango', 'Banana', 'Grapes', 'Watermelon'];

let html = `<ul>\n`

for(let i = 0; i < list.length; i++){

    html += `<li>${list[i]}</li>\n`
};

html += `</ul>`;
console.log(html);

// ====================
//  Escaping Backticks
// ====================

// ● Create a string that includes a backtick character using a template literal.
// ● Log the string to the console.

let string = `this is backticks \``;

console.log(string)

// ==========================
//  Nested Template Literals
// ==========================

// ● Create nested template literals to build a more complex string, such as a nested HTML structure (e.g., a table with rows and cells).
// ● Log the result to the console.

let nestedTL = `<table>
<tr>
<th>Let</th>
<th>Const</th>
</tr>
${`<tr>
<td>flexible</td>
<td>fixed</td>
</tr>
<tr>
<td>block scoped</td>
<td>block scoped</td>
</tr>`}
</table>
`;

console.log(nestedTL);

// ==================
//  Simple Condition
// ==================

// ● Create a variable age.
// ● Use the ternary operator to assign a variable canVote the value "Yes" if age is 18 or older, and "No" otherwise.
// ● Log canVote to the console.

let age = 19;
let canVote = age >= 18 ? "Yes" : "No";

console.log(canVote);

// =============
//  Even or Odd
// =============

// ● Create a variable number.
// ● Use the ternary operator to assign a variable evenOrOdd the value "Even" if number is even, and "Odd" if it's odd.
// ● Log evenOrOdd to the console.

let number = 45;
let evenOrOdd = number % 2 !== 1 ? "Even" : "Odd";

console.log(evenOrOdd);

// ==================
//  Grade Evaluation
// ==================

// ● Create a variable score.
// ● Use the ternary operator to assign a variable grade based on the following conditions:
// ● "A" if score is 90 or above.
// ● "B" if score is 80 or above.
// ● "C" if score is 70 or above.
// ● "D" if score is 60 or above.
// ● "F" otherwise.
// ● Log grade to the console.

let score = 56;
let grade = score >= 90 ? "A+" :
            score >= 80 ? "A" :
            score >= 70 ? "B" :
            score >= 60 ? "C" :
            score >= 50 ? "D" :
            "Fail";

console.log(grade);

// ==============
//  Login Status
// ==============

// ● Create a variable isLoggedIn.
// ● Use the ternary operator and logical operators to assign a variable statusMessage the value "Welcome back!" if isLoggedIn is true, and "Please log in" if isLoggedIn is false.
// ● Log statusMessage to the console.

let isLoggedIn = true;
let statusMessage = isLoggedIn === true ? "Welcome back!" : "Please log in";

console.log(statusMessage);

// ======================
//  Discount Eligibility
// ======================

// ● Create variables isMember and purchaseAmount.
// ● Use the ternary operator and logical operators to assign a variable discount the value 10% of purchaseAmount if isMember is true and purchaseAmount is greater than 100, and 0 otherwise.
// ● Log discount to the console.

let isMember = true;
let purchaseAmount = 240;

let discount = isMember && purchaseAmount > 100 ? purchaseAmount * 0.10 : 0;
console.log(discount);

// =====================
//  Determine Max Value
// =====================

// ● Create a function maxValue(a, b) that returns the larger of the two numbers using the ternary operator.
// ● Call the function with two numbers and log the result.

function maxValue(a, b){
    let larger = a > b ? a : b;
    console.log(larger);
    
};
maxValue(45, 67)

// ==================
//  Greeting Message
// ==================

// ● Create a function greet(name) that returns a greeting message. If name is not provided (or is an empty string), it should return "Hello, guest!", otherwise, it should return "Hello, [name]!".
// ● Call the function with and without a name and log the result.

function greet(name){
    let message = !name ? "Hello Guest" : `Hello ${name}`;
    console.log(message);
    
}
greet()

// ================
//  Mapping Values
// ================

// ● Create an array of numbers.
// ● Use the map method with a ternary operator to create a new array where each number is doubled if it is even and tripled if it is odd.
// ● Log the new array to the console.

const array = [3, 6, 9, 12, 15, 18];

let newArray = array.map(number => (number % 2 === 0) ? number * 2 : number * 3);

console.log(newArray);

// ==================
//  Filtering Values
// ==================

// ● Create an array of strings.
// ● Use the filter method with a ternary operator to create a new array that only includes strings with a length greater than 3.
// ● Log the new array to the console.

const arr = ["ant", "spider", "axe", "wrench", "spinner"];

let newArr = arr.filter(string => (string.length > 3) ? true : false);

console.log(newArr);

// ==================
//  Copying an Array
// ==================


// ● Create an array originalArray with some elements.
// ● Use the spread operator to create a copy of originalArray called copiedArray.
// ● Log both arrays to the console to verify they are the same but not the same reference.

const originalArray = ["apple", "mango", 'banana'];
let copiedArray = [...originalArray];

console.log(originalArray);
console.log(copiedArray);

// ================
//  Merging Arrays
// ================

// ● Create two arrays array1 and array2.
// ● Use the spread operator to create a new array mergedArray that combines the elements of array1 and array2.
// ● Log mergedArray to the console.

const array1 = [1, 2, 3, 4, 5];
const array2 = [6, 7, 8, 9, 10];

let mergedArray = [...array1, ...array2];

console.log(mergedArray);

// =============================
//  Adding Elements to an Array
// =============================


// ● Create an array numbers with some elements.
// ● Use the spread operator to add a new element at the beginning and at the end of the numbers array.
// ● Log the updated array to the console.

const numbers = [2, 3, 4];

let updatedArray = [1, ...numbers, 5];

console.log(updatedArray);

// ===================
//  Copying an Object
// ===================

// ● Create an object originalObject with some key-value pairs.
// ● Use the spread operator to create a copy of originalObject called copiedObject.
// ● Log both objects to the console to verify they are the same but not the same reference.

const originalObject = {name: 'ali', age: 17};

let copiedObject = {...originalObject};

console.log(originalObject);
console.log(copiedObject);

// =================
//  Merging Objects
// =================

// ● Create two objects object1 and object2 with some overlapping keys.
// ● Use the spread operator to create a new object mergedObject that combines the properties of object1 and object2.
// ● Log mergedObject to the console and note which values are retained for the overlapping keys.

const object1 = {brand: 'iphone', model: 'iphone 12 pro', color: 'white'};
const object2 = {mobileNetwork: '5G', model: 'iphone 12 pro max', color: 'black'};

let mergedObject = {...object1, ...object2};

console.log(mergedObject);

// ============================
//  Updating Object Properties
// ============================

// ● Create an object user with properties name, age, and email.
// ● Use the spread operator to create a new object updatedUser that updates the email property and adds a new address property.
// ● Log the updatedUser object to the console.

const user = {name: 'ayesha', age: 20, email: 'example@gmail.com'};

let updatedUser = {...user, email: 'abc123@gmail.com', address: 'karachi, pakistan'};

console.log(updatedUser);

// =====================================
//  Passing Array Elements as Arguments
// =====================================

// ● Create a function sum(a, b, c) that returns the sum of three numbers.
// ● Create an array numbers with three elements.
// ● Use the spread operator to pass the elements of numbers as arguments to the sum function.
// ● Log the result to the console.

const num = [2, 4, 6]

function sum(a, b, c){
    return a + b + c;
}

let result = sum(...num)

console.log(result);

// ===========================
//  Combining Multiple Arrays
// ===========================

// ● Create a function combineArrays that takes any number of arrays as arguments and returns a single array containing all elements.
// ● Use the spread operator inside the function to combine the arrays.
// ● Call the function with multiple arrays and log the result.

const firstArr = ["i"];
const secondArr = ["love"];
const thirdArr = ["javascript"];

function combineArrays(...array){
    let combine = [].concat(...array);
    console.log(combine);
    return;
}
combineArrays(firstArr, secondArr, thirdArr)

// =====================================
//  Rest Parameter with Spread Operator
// =====================================

// ● Create a function multiply that takes a number and any number of additional arguments.
// ● Use the rest parameter to gather the additional arguments into an array and multiply each by the first argument.
// ● Return an array of the results.
// ● Call the function with appropriate arguments and log the result.

function multiply(firstArg, ...restPara){
    return restPara.map(rest => rest * firstArg);
}

let multi = multiply(2, 5, 8, 12);

console.log(multi);

// ========================================
//  Spread Operator with Nested Structures
// ========================================

// ● Create a nested array nestedArray and use the spread operator to create a shallow copy.
// ● Modify the inner arrays in the copied array.
// ● Log both the original and copied arrays to observe the effect of shallow copying.

const nestedArray = [1, 2, [3, 6], 5];
let copiedArr = [...nestedArray];

copiedArr[2][1] = 4

console.log(nestedArray);
console.log(copiedArr);

// ==============
//  Sum Function
// ==============

// ● Create a function sum that uses the rest operator to take any number of arguments.
// ● The function should return the sum of all its arguments.
// ● Call the function with different numbers of arguments and log the results.

function sum(...rest){
    return rest.reduce((acc, curr) => acc + curr, 0);
}

let add = sum(2, 4, 6);

console.log(add);

// ==================
//  Average Function
// ==================

// ● Create a function average that uses the rest operator to take any number of arguments.
// ● The function should return the average of all its arguments.
// ● Call the function with different numbers of arguments and log the results.

function average(...rest){
    let sum = 0

    for(let i = 0; i < rest.length; i++){
        sum += rest[i];
    }
    return sum / rest.length
}

console.log(average(10, 15, 20, 5));

// ================
//  First and Rest
// ================

// ● Create an array numbers with at least 5 elements.
// ● Use array destructuring with the rest operator to assign the first element to a variable first and the remaining elements to a variable rest.
// ● Log first and rest to the console.

const numBers = [4, 7, 9, 2, 6];

let [firstElement, ...restElements] = numBers;

console.log(firstElement);
console.log(restElements);

// ===============
//  Skip and Rest
// ===============

// ● Create an array colors with at least 5 elements.
// ● Use array destructuring with the rest operator to skip the first two elements and assign the remaining elements to a variable remainingColors.
// ● Log remainingColors to the console.

const colors = ['pink', 'purple', 'blue', 'green', 'yellow'];

let [,, ...remainingColors] = colors;

console.log(remainingColors);

// =====================
//  Basic Destructuring
// =====================

// ● Create an object person with properties name, age, email, and address.
// ● Use object destructuring with the rest operator to assign name and email to individual variables, and the remaining properties to a variable rest.
// ● Log the variables to the console.

const person = {naam: 'ali', age: 27, email: 'example@gmail.com', address: 'abc road, karachi'};

let {naam, email, ...rest} = person

console.log(naam);
console.log(email);
console.log(rest);

// ======================
//  Nested Destructuring
// ======================

// ● Create an object student with properties id, name, grades, and info (where info is another object with properties age and major).
// ● Use nested destructuring with the rest operator to extract id, name, and major to individual variables, and the remaining properties to variables.
// ● Log the variables to the console.

const student = {id: 3, nam: 'umar', grade: '8th', info:{age: 16, major: 'computer science'}};

let {id, nam, info:{major, ...restKey}, ...restKeys} = student;

console.log(id);
console.log(nam);
console.log(major);
console.log(restKey);
console.log(restKeys);

// =====================
//  Filter Even Numbers
// =====================

// ● Create a function filterEven that uses the rest operator to take any number of arguments.
// ● The function should return a new array containing only the even numbers.
// ● Call the function with different numbers of arguments and log the results.

function filterEven(...num){
    return num.filter(n => n % 2 === 0)
}

console.log(filterEven(5, 12, 56, 67, 34, 25));

// =========================
//  Combine and Sort Arrays
// =========================

// ● Create a function combineAndSort that uses the rest operator to take any number of arrays.
// ● The function should combine all the arrays into one and return the sorted result.
// ● Call the function with different arrays and log the results.

function combineAndSort(...array){
    let combine = array.flat();

    return combine.sort((a, b) => a - b);
}

console.log(combineAndSort([3, 6, 8], 7, [5, 2]));

// =====================
//  Basic Destructuring
// =====================


// ● Create an array fruits with the elements "apple", "banana", and "cherry".
// ● Use destructuring to assign the first element to a variable firstFruit, the second to secondFruit, and the third to thirdFruit.
// ● Log the variables to the console.

const fruits = ["apple", "banana", "cherry"];

let [firstFruit, secondFruit, thirdFruit] = fruits;

console.log(firstFruit);
console.log(secondFruit);
console.log(thirdFruit);

// ===================
//  Skipping Elements
// ===================

// ● Create an array colors with the elements "red", "green", "blue", "yellow".
// ● Use destructuring to assign the first element to primaryColor and the third element to tertiaryColor.
// ● Log the variables to the console.

const color = ["red", "green", "blue", "yellow"];

let [primaryColor,, tertiaryColor] = color;

console.log(primaryColor);
console.log(tertiaryColor);

// ===============
//  Rest Operator
// ===============

// ● Create an array numbers with the elements 1 through 5.
// ● Use destructuring to assign the first element to firstNumber and the rest of the elements to remainingNumbers.
// ● Log the variables to the console.

const Num = [1, 2, 3, 4, 5];

let [firstNumber, ...remainingNumbers] = Num;

console.log(firstNumber);
console.log(remainingNumbers);

// =====================
//  Basic Destructuring
// =====================

// ● Create an object person with properties name, age, and city.
// ● Use destructuring to assign the properties to variables name, age, and city.
// ● Log the variables to the console.

const persons = {namee: 'sameer', agee: 29, city: 'lahore'};

let {namee, agee, city} = persons

console.log(namee);
console.log(agee);
console.log(city);

// ====================
//  Renaming Variables
// ====================

// ● Create an object car with properties make, model, and year.
// ● Use destructuring to assign the properties to variables carMake, carModel, and carYear.
// ● Log the variables to the console.

const car = {make: "Suzuki", model: "Mehran", year: 2018};

let {make: carMake, model: carModel, year: carYear} = car;

console.log(carMake);
console.log(carModel);
console.log(carYear);

// ================
//  Default Values
// ================

// ● Create an object settings with properties theme and language.
// ● Use destructuring to assign the properties to variables theme and language, and provide a default value of "English" for language.
// ● Log the variables to the console.

const settings = {theme: "red gown"};

let {theme, language = 'English'} = settings

console.log(theme);
console.log(language);

// =================
//  Array of Arrays
// =================

// ● Create an array nestedArray with the elements [1, 2], [3, 4], and [5, 6].
// ● Use nested destructuring to assign the first elements of each sub-array to variables a, b, and c.
// ● Log the variables to the console.

const nestedArr = [[1, 2], [3, 4], [5, 6]];

let [[a], [b], [c]] = nestedArr;

console.log(a);
console.log(b);
console.log(c);

// =========================
//  Object within an Object
// =========================

// ● Create an object profile with properties username, details (which is another object with properties email and address).
// ● Use nested destructuring to assign username, email, and address to variables.
// ● Log the variables to the console.

const profile = {username: 'waqar', details:{emails: 'abc123@gmail.com', address: 'xyz road'}};

let {username, details:{emails, address}} = profile;

console.log(username);
console.log(emails);
console.log(address);

// ===========================
//  Mix of Arrays and Objects
// ===========================

// ● Create an object data with properties id, info (which is an array with elements {name: "Alice"} and {age: 25}).
// ● Use nested destructuring to assign id, name, and age to variables.
// ● Log the variables to the console.

const data = {ids: 9, info: [{naame: "Alice"}, {aage: 25}]};

let {ids, info: [{naame}, {aage}]} = data;

console.log(ids);
console.log(naame);
console.log(aage);

// ==================
//  Array Parameters
// ==================

// ● Create a function printCoordinates that takes an array [x, y] as a parameter.
// ● Use destructuring in the function parameter to extract x and y.
// ● Log x and y inside the function.
// ● Call the function with different coordinates.

function printCoordinates([x, y]){
    console.log(x);
    console.log(y);
    
}
printCoordinates([10, 30])
printCoordinates([40, 80])

// ===================
//  Object Parameters
// ===================

// ● Create a function displayUser that takes an object {name, age} as a parameter.
// ● Use destructuring in the function parameter to extract name and age.
// ● Log name and age inside the function.
// ● Call the function with different user objects.

function displayUser({name, age}){
    console.log(name);
    console.log(age);
    
}
displayUser({name: 'taniya', age: 28})

// =====================
//  List Property Names
// =====================

// ● Create an object book with properties title, author, and year.
// ● Use Object.keys() to get an array of the property names of the book object.
// ● Log the array to the console.

const book = {title: "The Summer I Turned Pretty", author: "Jenny Han", year: 2009};

console.log(Object.keys(book));

// ==================
//  Count Properties
// ==================

// ● Create an object student with properties name, age, grade, and school.
// ● Use Object.keys() to get an array of the property names and determine the number of properties in the student object.
// ● Log the number of properties to the console.

const students = {name: 'musa', age: 19, grade: 10, school: 'agha khan'};

let properties = Object.keys(students);
let count = properties.length;

console.log(`object has ${count} properties: ${properties.join(', ')}`);

// ===================
//  Iterate Over Keys
// ===================

// ● Create an object product with properties name, price, and category.
// ● Use Object.keys() to get an array of the property names and iterate over this array to log each property name and its corresponding value.

const product = {name: "iphone 13", price: 250000, category: "mobile"};

let keys = Object.keys(product);

let nameIterate = keys.forEach(key => 
    console.log(key)
    
)

// ======================
//  List Property Values
// ======================

// ● Create an object movie with properties title, director, year, and genre.
// ● Use Object.values() to get an array of the property values of the movie object.
// ● Log the array to the console.

const movie = {title: "Sultan", director: "Ali Abbas Zafar", year: 2016, genre: "Sport/Action"};

let values = Object.values(movie);

console.log(values);

// ============
//  Sum Values
// ============

// ● Create an object scores with properties math, science, and english, each with numeric values.
// ● Use Object.values() to get an array of the property values and calculate the total sum of the values.
// ● Log the sum to the console.

const scores = {math: 79, science: 72, english: 86};

let value = Object.values(scores);
let addition = value.reduce((acc, curr) => acc + curr, 0);

console.log(addition);

// =====================
//  Iterate Over Values
// =====================

// ● Create an object user with properties username, email, and location.
// ● Use Object.values() to get an array of the property values and iterate over this array to log each value.

const users = {username: "user123", email: "user@gmail.com", location: "karachi"};

let valu = Object.values(users);

let valueIterate = valu.forEach(key => 
    console.log(key)
    
)

// ==============
//  List Entries
// ==============

// ● Create an object car with properties make, model, and year.
// ● Use Object.entries() to get an array of the key-value pairs of the car object.
// ● Log the array to the console.

const cars = {make: "Honda", model: "Civic", year: 2021};

let entries = Object.entries(cars);

console.log(entries);

// =========================
//  Convert Object to Array
// =========================

// ● Create an object person with properties firstName, lastName, and age.
// ● Use Object.entries() to convert the person object into an array of key-value pairs.
// ● Log the array to the console.

const persun = {firstName: "Ali", lastName: "Khan", age: 25};

let pairs = Object.entries(persun);

console.log(pairs);

// ======================
//  Iterate Over Entries
// ======================

// ● Create an object settings with properties theme, notifications, and privacy.
// ● Use Object.entries() to get an array of the key-value pairs and iterate over this array to log each key and value.

const setting = {theme: "dark", notifications: true, privacy: "high"};

let pair = Object.entries(setting);

pair.forEach(([keys, value]) => 
    console.log(`${keys} : ${value}`)
    
)

// =============
//  Filter Keys
// =============

// ● Create an object inventory with properties apples, bananas, oranges, and grapes, each with numeric values.
// ● Use Object.keys() and filter() to get an array of keys where the value is greater than 10.
// ● Log the array to the console.

const inventory = {apples: 5, bananas: 20, oranges: 2, grapes: 12};

let filter = Object.keys(inventory);
let greater = filter.filter(keys => inventory[keys] > 10)

console.log(greater);

// ==================
//  Transform Values
// ==================

// ● Create an object temperatures with properties morning, afternoon, and evening, each with numeric values.
// ● Use Object.entries() to get an array of key-value pairs, then use map() to convert the temperatures from Celsius to Fahrenheit.
// ● Convert the transformed array back to an object.
// ● Log the new object to the console.

const temperatures = {morning: 20, afternoon: 28, evening: 18};

let convert = Object.entries(temperatures).map((keys, values) => {
    return [keys, (values * 9/5) + 32]
});

let transformed = Object.fromEntries(convert);

console.log(transformed);

// ================
//  Key-Value Swap
// ================

// ● Create an object roles with properties admin, editor, and viewer, each with string values.
// ● Use Object.entries() to get an array of key-value pairs, then use map() to swap the keys and values.
// ● Convert the transformed array back to an object.
// ● Log the new object to the console.

const roles = {admin: "Full Access", editor: "edit content", viewer: "Read only"};

let keyValue = Object.entries(roles).map(([key, value]) => [value, key])

let transform = Object.fromEntries(keyValue);

console.log(transform);

// ================
//  Filter and Map
// ================

// ● Create an array numbers with values from 1 to 10.
// ● Write a higher-order function filterAndMap that takes an array, a filter function, and a map function.
// ● Use this function to filter out even numbers and then square the remaining numbers.
// ● Log the resulting array to the console.

const Numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function filterAndMap(arr, filterfunc, mapfunc){
    return arr.filter(filterfunc).map(mapfunc);
}

let resulting = filterAndMap(
    Numbers,
    num => num % 2 !== 0,
    num => num * num
)

console.log(resulting);

// =================
//  Sort and Reduce
// =================

// ● Create an array words with the values "apple", "banana", "cherry", "date".
// ● Write a higher-order function sortAndReduce that takes an array, a sort function, and a reduce function.
// ● Use this function to sort the words alphabetically and then concatenate them into a single string.
// ● Log the resulting string to the console.

const words = ["apple", "date", "cherry", "banana"];

function sortAndReduce(arr, sortfunc, reducefunc){
    return arr.sort(sortfunc).reduce(reducefunc);
}

let resultings = sortAndReduce(
    words,
    (a, b) => a > b ? 1 : -1,
    (acc, curr) => acc + " " + curr
)

console.log(resultings);

// =================
//  Simple Callback
// =================

// ● Write a function greet that takes a name and a callback function.
// ● The greet function should call the callback function with a greeting message.
// ● Write a callback function printGreeting that logs the message to the console.
// ● Call the greet function with a name and the printGreeting callback.

function greet(name, callback){
    let message = `hello ${name}!`
    // callback(message)      ❌ This line is throwing error "callback is not a function"       
    console.log(message);
    
}

function printGreeting(msg){
    console.log(msg);
}

greet('hiba', printGreeting)

// =======================
//  Asynchronous Callback
// =======================

// ● Write a function fetchData that simulates fetching data from a server (use setTimeout to delay execution).
// ● The fetchData function should take a callback function and call it with the data after a delay.
// ● Write a callback function displayData that logs the data to the console.
// ● Call the fetchData function with the displayData callback.

function fetchData(callback){
    console.log("fetching data from server");

    setTimeout(() => {
        fetch('https://jsonplaceholder.typicode.com/users/1')
        .then(response => response.json())
        .then(data => {
            callback(data)
        })
        .catch(error => {
            console.log(error);
            
        })
    },1000)
}

function displayData(data){
    console.log(data);
    
}

fetchData(displayData);

// =======================
//  Simple Arrow Function
// =======================

// ● Convert the following function to an arrow function:
// function add(a, b) {
// return a + b;
// }
// ● Log the result of calling the arrow function with arguments 3 and 5. 

let arrowFunc = (a, b) => a + b;

console.log(arrowFunc(3, 5));

// ===================================
//  Arrow Function with Array Methods
// ===================================

// ● Create an array numbers with values from 1 to 5.
// ● Use the map method and an arrow function to create a new array with each number squared.
// ● Log the resulting array to the console.

const arrNum = [1, 2, 3, 4, 5];

let map = arrNum.map(num => num * num)

console.log(map);

// ================
//  Variable Scope
// ================

// ● Write a function outer that declares a variable x and assigns it a value.
// ● Inside outer, write another function inner that logs x to the console.
// ● Call the inner function from within outer.
// ● Call the outer function to see the result.

function outer(){
    let x = 'inside outer function';

    function inner(){
        console.log(x);
        
    }
    inner()
}
outer()

// =========
//  Closure
// =========

// ● Write a function createCounter that returns another function.
// ● The returned function should increment and log a counter variable that is declared in createCounter.
// ● Create two counters and demonstrate that they maintain independent state.

function createCounter(){
    let count = 0;

    return function(){
        count++;
        console.log(count);
        
    }
}

let counter1 = createCounter();
let counter2 = createCounter();

counter1()
counter2()

counter1()
counter2()

// ===========================
//  Simple Default Parameters
// ===========================

// ● Write a function greet that takes a name and a greeting message with a default value of "Hello".
// ● The function should log the greeting message and the name to the console.
// ● Call the function with and without the greeting message to see both cases.

function greet(name, greetingMessage = "hello"){
    console.log(`${greetingMessage} ${name}`);
    
}
greet('ahaan')
greet('arnav', 'hi')

// =========================================
//  Default Parameters with Other Arguments
// =========================================

// ● Write a function calculateArea that takes width and height with default values of 10 and 5, respectively.
// ● The function should return the area.
// ● Call the function with and without arguments and log the results.

function calculateArea(width = 10, height = 5){
    return width * height;
}

console.log(calculateArea());
console.log(calculateArea(5, 3));

// ================
//  Square Numbers
// ================

// ● Create an array numbers with values [1, 2, 3, 4, 5].
// ● Use map to create a new array where each number is squared.
// ● Log the resulting array to the console.

const numArr = [1, 2, 3, 4, 5];

let squaring = numArr.map(num => num * num)

console.log(squaring);

// ======================
//  Convert to Uppercase
// ======================

// ● Create an array words with values ["apple", "banana", "cherry"].
// ● Use map to create a new array where each word is converted to uppercase.
// ● Log the resulting array to the console.

const word = ["apple", "banana", "cherry"];

let upperCase = word.map((str) => str.toUpperCase());

console.log(upperCase);

// =====================
//  Filter Even Numbers
// =====================

// ● Create an array numbers with values [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].
// ● Use filter to create a new array containing only even numbers.
// ● Log the resulting array to the console.

const evenNum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let filterNum = evenNum.filter((even) => even % 2 !== 1);

console.log(filterNum);

// ===================
//  Filter Long Words
// ===================

// ● Create an array words with values ["apple", "banana", "cherry", "date"].
// ● Use filter to create a new array containing only words with more than 5 characters.
// ● Log the resulting array to the console.

const wordss = ["apple", "banana", "cherry", "date"];

let moreThan5 = wordss.filter((word) => word.length > 5)

console.log(moreThan5);

// =============
//  Log Numbers
// =============

// ● Create an array numbers with values [1, 2, 3, 4, 5].
// ● Use forEach to log each number to the console.

const logNum = [1, 2, 3, 4, 5];

let loop = logNum.forEach((log) => {
    console.log(log);
    
})

// ==================
//  Log Word Lengths
// ==================

// ● Create an array words with values ["apple", "banana", "cherry"].
// ● Use forEach to log the length of each word to the console.

const wordLength = ["apple", "banana", "cherry"];

let length = wordLength.forEach((word) => {
    console.log(`words: ${word}
their length: ${word.length}`);
    
})

// ================
//  Sum of Numbers
// ================

// ● Create an array numbers with values [1, 2, 3, 4, 5].
// ● Use reduce to calculate the sum of the numbers.
// ● Log the result to the console.

const sumNum = [1, 2, 3, 4, 5];

let calculate = sumNum.reduce((acc, curr) => acc + curr, 0);

console.log(calculate);

// =====================
//  Concatenate Strings
// =====================

// ● Create an array words with values ["Hello", "world", "this", "is", "JavaScript"].
// ● Use reduce to concatenate all the words into a single string, separated by spaces.
// ● Log the result to the console.

const join = ["Hello", "world", "this", "is", "JavaScript"];

let concatenate = join.reduce((acc, curr) => acc + ' ' + curr);

console.log(concatenate);

// =======================
//  Check for Even Number
// =======================

// ● Create an array numbers with values [1, 3, 5, 7, 8].
// ● Use some to check if there is at least one even number in the array.
// ● Log the result to the console.

const check = [1, 3, 5, 7, 8];

let even = check.some((number) => number % 2 !== 1);

console.log(even);

// =====================
//  Check for Long Word
// =====================

// ● Create an array words with values ["apple", "banana", "cherry", "date"].
// ● Use some to check if there is at least one word with more than 5 characters.
// ● Log the result to the console.

const long = ["apple", "banana", "cherry", "date"];

let longWord = long.some((word) => word.length > 5);

console.log(longWord);

// ========================
//  Check All Even Numbers
// ========================

// ● Create an array numbers with values [2, 4, 6, 8, 10].
// ● Use every to check if all numbers in the array are even.
// ● Log the result to the console.

const checkAll = [2, 4, 6, 8, 10];

let eveNum = checkAll.every((num) => num % 2 !== 1);

console.log(eveNum);

// ======================
//  Check All Long Words
// ======================

// ● Create an array words with values ["elephant", "giraffe", "hippopotamus"].
// ● Use every to check if all words in the array have more than 5 characters.
// ● Log the result to the console.

const animals = ["elephant", "giraffe", "hippopotamus"];

let allWords = animals.every((word) => word.length > 5);

console.log(allWords);

// ========================
//  Find First Even Number
// ========================

// ● Create an array numbers with values [1, 3, 5, 7, 8].
// ● Use find to get the first even number in the array.
// ● Log the result to the console.

const find = [1, 3, 5, 7, 8];

let one = find.find((number) => number % 2 !== 1);

console.log(one);

// ================
//  Find Long Word
// ================

// ● Create an array words with values ["apple", "banana", "cherry", "date"].
// ● Use find to get the first word with more than 5 characters.
// ● Log the result to the console.

const findWord = ["apple", "banana", "cherry", "date"];

let findLong = findWord.find((word) => word.length > 5);

console.log(findLong);

// =================================
//  Find Index of First Even Number
// =================================

// ● Create an array numbers with values [1, 3, 5, 7, 8].
// ● Use findIndex to get the index of the first even number in the array.
// ● Log the result to the console.

const findIndex = [1, 3, 5, 7, 8];

let firstNum = findIndex.findIndex((number) => number % 2 !== 1);

console.log(firstNum);

// =========================
//  Find Index of Long Word
// =========================

// ● Create an array words with values ["apple", "banana", "cherry", "date"].
// ● Use findIndex to get the index of the first word with more than 5 characters.
// ● Log the result to the console.

const findWordIndex = ["apple", "banana", "cherry", "date"];

let longIndex = findWordIndex.findIndex((word) => word.length > 5);

console.log(longIndex);

// ================
//  Simple Promise
// ================

// ● Write a function delay that returns a promise which resolves after a given number of milliseconds.
// ● Use the delay function to log "Hello, world!" to the console after a delay of 2 seconds.

function delay(ms){
    
    return new Promise((resolves) => {
        setTimeout(resolves, ms)
    })
}

delay(2000).then(() => {
    console.log("Hello, world!")
});

// ===============
//  Promise Chain
// ===============

// ● Write a function fetchData that returns a promise which resolves with some data (e.g., a simple object).
// ● Chain a .then() method to the fetchData promise to log the data to the console.

function fetchdata(){

    return new Promise((resolve) => {
        resolve({name: 'yumna', age: 19, city: 'karachi'})

    })
}
fetchdata().then((data) => {
    console.log(data);

})

// ================
//  Error Handling
// ================

// ● Write a function fetchUserData that returns a promise which resolves with user data (e.g., an object with name and age properties).
// ● Modify the function to reject the promise with an error message if the user data is missing an age property.
// ● Use a .catch() method to handle the error and log an appropriate message to the console.

function fetchUserData(){
    return new Promise((resolves, reject) => {
        const user = {name: 'yaseen', city: 'islamabad'}

        if(user.age){
            resolves(user)

        }else{
            reject("Error: age property is missing")

        }
    })
}
fetchUserData().then((data) => {
    console.log(data);
    
}).catch((error) => {
    console.log(error);
    
})

// ==========================
//  Simulate Network Request
// ==========================

// ● Write a function getWeather that simulates a network request to fetch weather data (use setTimeout).
// ● The function should return a promise that resolves with weather data after 1 second.
// ● Simulate an error scenario where the promise rejects with an error message.
// ● Use .then() and .catch() to handle both success and error cases, logging appropriate messages to the console.

function getWeather(){
    return new Promise((resolve, reject) => {
        const temperature = {temperature: 29, condition: "Sunny", city: "Karachi"}
        
        setTimeout(() => {
            const success = true;

            if(success){
                resolve(temperature);

            }else{
                reject("Error: failed to get data")

            }
        },1000)
    })
}

getWeather().then((data) => {
    console.log(data);
    
}).catch((error) => {
    console.log(error);
    
})

// =======================
//  Simple async Function
// =======================

// ● Write an async function sayHello that uses await to call the delay function (from Task 1) and logs "Hello, world!" to the console after a delay of 2 seconds.

async function sayHello() {
    
    await delay(2000)
    console.log("Hello, world!");
}

sayHello()

// =============================
//  Fetch Data with async/await
// =============================

// ● Write an async function getUserData that uses await to call the fetchUserData function (from Task 2).
// ● Use a try/catch block to handle potential errors and log appropriate messages to the console.

async function getUserData() {
    try{
        const data = await fetchUserData()
        console.log(data);

    }
    catch(error){
        console.log("couldn't recieve data: " + error);
    }
}
getUserData()

// ========================
//  Fetch and Process Data
// ========================

// ● Write a function fetchUser that returns a promise which resolves with user data (e.g., an object with name and age properties).
// ● Write a function fetchPosts that returns a promise which resolves with an array of posts for a given user.
// ● Write an async function getUserAndPosts that uses await to fetch user data and then their posts, logging both to the console.

function fetchUser(){
    return new Promise((resolve) => {
        resolve({id: 1, name: 'ali', age: 22})
    })
}

function fetchPosts(userId){
    return new Promise((resolve) => {
        resolve([
            {id: 101, userId, title: 'async'},
            {id: 102, userId, title: 'and'},
            {id: 103, userId, title: 'await'}
        ])
    })
}

async function getUserAndPosts(){
    try{
        const user = await fetchUser()
        console.log(user);
        
        const posts = await fetchPosts(user.id)
        console.log(posts);
    }
    catch(error){
        console.log(error);   
    }
}
getUserAndPosts()

// ===============================
//  Error Handling in async/await
// ===============================

// ● Modify the fetchUser function to reject the promise with an error if the user data is not found.
// ● Write an async function getUserInfo that uses await to call the fetchUser function and handles potential errors with a try/catch block, logging appropriate messages to the console.

function fetchUser(){

    return new Promise((resolve, reject) => {
        const user = null

        if(user){
            resolve(user)

        }else{
            reject("Error: 404")
        }
    })
}

async function getUserInfo(){
    try{
        const info = await fetchUser()
        console.log(info);
    }
    catch(error){
        console.log('User not found');
        
    }
}
getUserInfo()

// ====================
//  Simulate API Calls
// ====================

// ● Write a function apiCall that simulates an API call and returns a promise which resolves with data after a random delay (use setTimeout and Math.random()).
// ● Write an async function getData that uses await to call apiCall three times in sequence, logging each result to the console.
// ● Use try/catch to handle any errors that may occur during the API calls. 

function apiCall(data){
    return new Promise((resolve, reject) => {
        let delay = Math.floor(Math.random() * 1500) + 500;

        setTimeout(() => {
            if(Math.random() < 0.8){
                resolve(data)

            }else{
                reject('Error: something went wrong')
            }
        }, delay)
    })
}

async function getData(){
    try{
        let firstCall = await apiCall("firstCall");
        console.log("firstCall: " + firstCall);
        
        let secondCall = await apiCall("secondCall");
        console.log("secondCall: " + secondCall);
        
        let thirdCall = await apiCall("thirdCall");
        console.log("thirdCall: " + thirdCall);
        
    }
    catch(error){
        console.log(error);
        
    }
}

getData()
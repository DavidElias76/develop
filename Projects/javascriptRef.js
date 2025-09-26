
// objects and arrays - reference vs copy

//  changing the original value does change the reassigned variable 

let age = 100;
let age2 =  age;
console.log(age);
console.log(age2);

age = 200;
console.log(age) // becomes 200
console.log(age2); // remains 100

let name = 'wes';
let name2 = name;

name = 'wesley';

console.log(name); // becomes wesley
console.log(name2); // remains wes

const players = ['Wes', 'Sarah', 'Ryan', 'Poppy'];

const team = players; 
// the array is the same
console.log(players);
console.log(team);

team[3] = 'lux';// Team is the reference to the array means when updated it will reflect the changes to the original array

console.log(players);
console.log(team);

// make a copy of an array

const team2 = players.slice(); // will take a copy of te original array
team2[2] = 'xuk'

console.log(team2);
console.log(players);

// method 2 use the es6 method
const tema3 = [...players]; // create a copy
tema3[3] = 'heee haaww';
console.log(tema3);

console.log(players); // the  original array is the same

// method 3

const tema4 =  Array.from(players);
tema4[2] =  'cool'

console.log(tema4);
console.log(players) // players array remains the same 

// objects

const person = {
      name: 'Wes Bos',
      age: 80
};

const captain = person;
//we have made a reference to the original object meaning that the original object will be affected with the changes made to te reference
captain.number = 99; 

console.log(person);
console.log(captain);

// make a copy of the object
const captain2 = Object.assign({}, person, {number : 95});
console.log(captain2);
console.log(person); // remain the same without the new property "number" 

// const captain3 = {...person};
// console.log(captain3);

// using the cloneDeep method for both the arrays and objects

const wes = {
    name: 'Wes Bos',
    age: 80,
    social: {
        twitter: '@wesbos',
        facebook: 'wesbos.developer' 
    }
}

const dev =Object.assign({}, wes); // the object assign method only uses the one level and not the deep level
dev.name =  "wesley"

console.log(wes);// remain the same
console.log(dev); // the name property get changed to "wesley" 

// use the cloneDeep method to clone objects at a deeper level





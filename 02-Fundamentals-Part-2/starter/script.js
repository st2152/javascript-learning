'use strict';
/*
let hasDriversLicense = false;
const passTest = true;

if (passTest) hasDriversLicense = true;
if (hasDriversLicense) console.log('i can drive :D');

function logger() {
  console.log('my name is Srini');
}
// calling /running / invoking function
logger();

function fruitProcessor(apples, oranges) {
  console.log(apples, oranges);
  const juice = `jucie with ${apples} apples and ${oranges} oranges`;
  return juice;
}

const appleJuice = fruitProcessor(5, 0);
console.log(appleJuice);

const appleOrngeJuice = fruitProcessor(2, 4);
console.log(appleOrngeJuice);


//Function Declaration
function calcAge1(birthYear, currentYear) {
  const age = currentYear - birthYear;
  return age;
}

const currentAge = calcAge1(1972, 2026);
console.log('currentage : ' + currentAge);

//Function expression -- you can't access before intilization
const calcAge2 = function (birthYear, currentYear) {
  return currentYear - birthYear;
};

const currentage1 = calcAge2(1972, 2026);
console.log('currentAge1 : ' + currentage1);

//Arrow function

const calcAge3 = (birthYear, currentYear) => currentYear - birthYear;

const resultAge3 = calcAge2(1972, 2026);
console.log(resultAge3);


function cutFruitPieces(fruit) {
  return fruit * 4;
}

function fruitProcessor(apples, oranges) {
  const applePiecies = cutFruitPieces(apples);
  const orangePiecies = cutFruitPieces(oranges);
  console.log(apples, oranges);
  const juice = `jucie with ${applePiecies} piecies of apple and ${orangePiecies} piecies of orange`;
  return juice;
}

console.log(fruitProcessor(2, 4));

function calcAge(birthYear) {
  return 2026 - birthYear;
}
const yearsUntilRetirement = function (birthYear, firstName) {
  const age = calcAge(birthYear);
  const retirement = 65 - age;

  if (retirement > 0) {
    console.log(`${firstName} retires in ${retirement} years`);
    return retirement;
  } else {
    console.log(`${firstName} has already retired`);
    return -1;
  }
};

console.log(yearsUntilRetirement(1970, 'srinivas'));
console.log(yearsUntilRetirement(1950, 'srini'));


const calcAverage = (score1, score2, score3) => (score1 + score2 + score3) / 3;

// let scoreDolphins = calcAverage(44, 23, 71);
// let scoreKoalas = calcAverage(65, 54, 49);

let scoreDolphins = calcAverage(85, 54, 41);
let scoreKoalas = calcAverage(23, 34, 27);

console.log('Average Dolphin  : ' + scoreDolphins);
console.log('Average Koalas  : ' + scoreKoalas);

function checkWinner(avgDolphins, avgKoalas) {
  if (avgDolphins >= 2 * avgKoalas) {
    console.log(`Dolphins win 🏆 (${avgDolphins} VS.${avgKoalas})`);
  } else if (avgKoalas >= 2 * avgDolphins) {
    console.log(`Koalas win 🏆 (${avgKoalas} VS.${avgDolphins})`);
  } else {
    console.log('No team wins .....🏆');
  }
}

checkWinner(scoreDolphins, scoreKoalas);

const friends = ['Michael', 'Steven', 'Srini'];
console.log(friends);
console.log(friends.length);
console.log(friends[2]);

const years = new Array(1990, 1995, 1996, 1999, 2021);

console.log(years[4]);

const lastName = 'tadaka';
const srinivas = [lastName, 'srini', 2035 - 1992, 'qe', friends];
console.log(srinivas);
console.log(srinivas.length);

//adds to the last element in the ARRAY
friends.push('srilatha');
//adds as first element in the array
friends.unshift('Ram');
console.log(friends);

//removes last element in the array
friends.pop();
console.log(friends);

// const calcTip = (billValue) =>
//   billValue >= 50 && billValue <= 300 ? billValue * 0.15 : billValue * 0.2;

// console.log(100);

// const bills = [125, 555, 44];

// const tips = [calcTip(bills[0]), calcTip(bills[1]), calcTip(bills[2])];

// const totals = [bills[0] + tips[0], bills[1] + tips[1], bills[2] + tips[2]];

// console.log(bills);
// console.log(tips);
// console.log(totals);
//---------------------------
const calcTip = (billValue) =>
  billValue >= 50 && billValue <= 300 ? billValue * 0.15 : billValue * 0.2;
const bills = [125, 555, 44];
const tips = [];
const totals = [];

// for (let i = 0; i < bills.length; i++) {
//   const tip = calcTip(bills[i]);
//   tips.push(tip);
//   totals.push(bills[i] + tip);
// }

for (const bill of bills) {
  const tip = calcTip(bill);
  tips.push(tip);
  totals.push(bill + tip);
}

console.log(bills);
console.log(tips);
console.log(totals);
//------------------------
*/

const sriniArray = [
  'srini',
  'tadakamalla',
  'quality Engineer',
  2037 - 1991,
  ['Michael', 'Peter', 'steven'],
];

const srini = {
  firstName: 'Srinivas',
  lastName: 'Tadakamalla',
  birthYeah: 1991,
  friends: ['Michael', 'Peter', 'steven'],
  hasDriversLicense: false,
  getSummary: function () {
    return `${srini.firstName} is a ${this.calcAge()}-year old teacher, and he has ${this.hasDriversLicense ? 'a' : 'no'} driver's license`;
  },
  calcAge: function () {
    this.age = 2037 - this.birthYeah;
    return this.age;
  },
};

console.log(srini.calcAge());
console.log(srini.getSummary());

// console.log(
//   `${srini.firstName} has ${srini.friends.length}, and his best friend is called ${srini.friends[0]}`,
// );
// console.log(
//   `${srini.firstName} is a ${age}-year old teacher, and he has a driver's license`,
// );
// const intrestedIn = prompt(
//   'what do you want to know about srini? Choose between firstName,lastName,age,job, and friends',
// );
// if (srini[intrestedIn]) {
//   console.log(srini[intrestedIn]);
// } else {
//   console.log(
//     'worng request! choose between firstName,lastName,age,job, and friends ',
//   );
// }

// for (let rep = 1; rep <= 10; rep++) {
//   console.log(`Lifting weights repetations ${rep} 🏋🏻‍♀️`);
// }

// const sriniArray1 = [
//   'srini',
//   'tadakamalla',
//   'quality Engineer',
//   2037 - 1991,
//   ['Michael', 'Peter', 'steven'],
// ];

// for (let i = 0; i < sriniArray1.length; i++) {
//   console.log(sriniArray1[i]);
// }

const years = [1991, 2007, 1969, 2020];
const ages = [];
for (let i = 0; i < years.length; i++) {
  ages.push(2036 - years[i]);
}
console.log(ages);

console.log('*********writing only strings in to the ARRAY******');

for (let i = 0; i < years.length; i++) {
  if (typeof )
}
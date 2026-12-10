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
*/
const friends = ['Michael', 'Steven', 'Srini'];
console.log(friends);
console.log(friends.length);
console.log(friends[2]);

const years = new Array(1990, 1995, 1996, 1999, 2021);

console.log(years[4]);

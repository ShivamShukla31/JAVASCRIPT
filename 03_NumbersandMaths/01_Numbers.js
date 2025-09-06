const num = 300;
console.log(num);//This was identified as number by the ecma script

const ExplcitNumber = new Number(500);
console.log(ExplcitNumber);//This was explicitly defined by us as number

console.log(ExplcitNumber.toString().length);
console.log(ExplcitNumber.toFixed(2));// To fix the value upto 2 decimal places

const othernum= 284.49396;
console.log(othernum.toPrecision(5))

const hundreds = 1000000;
console.log(hundreds.toLocaleString());//This will convert the string according to the internation comma system for the number
console.log(hundreds.toLocaleString('en-IN'));//This will convert the string according to the internation comma system for the number

console.log(Number.MAX_VALUE)
console.log(Number.MIN_VALUE)
console.log(Number.EPSILON)
console.log(Number.MAX_SAFE_INTEGER)

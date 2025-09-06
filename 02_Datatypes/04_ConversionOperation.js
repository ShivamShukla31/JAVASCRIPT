let score = "33abc"//first try here 33 to then try '33' and at last '33abc to get NaN not a number'

console.log(typeof score);
console.log(typeof(score));

let valueInNumbers = Number(score);
console.log(typeof valueInNumbers);//Conversion happens but the actual value is NaN i.e not a number
console.log(valueInNumbers);

// integer conversion
//"33" => 33
//"33Abc" => NaN
// true => 1; false => 0
// null => 0
// undefined => NaN

// boolean conversion
// 1 => True or 0 => false
// empty "" return 0

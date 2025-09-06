let str1 = "Shivam ";
let str2 = "Samrat";

let str3= str1+str2;
console.log(str3+' Value');//Concatination

console.log(`Heloo My name is ${str1} and my last name is ${str2} `);

const Name = new String('ShivamSamrat')//These characters are stored within String in the form of key value pair 
// i.e 1:'h'

console.log(Name[1]);
console.log(Name.__proto__);//syntax to acces but we can access direclty

console.log(Name.toUpperCase());

console.log(Name.charAt(2));//to check which element is at which number

console.log(Name.indexOf('t'));//to find the index of the character

const newName = Name.substring(0,6);//last index is excluded and cant take negative value
console.log(newName);

const AnotherName = Name.slice(-11,-6);//indexing will be start from the last and start is -6, end is -12
console.log(AnotherName);

const  newNameone = "     Shivam    ";
console.log(newNameone);//this is having the whitespaces
console.log(newNameone.trim());//trim is used to clear the whitespaces

const url = "https://shivam.com/shivam%20samrat"
console.log(url.replace('%20','_'));//this will remove the url enocode with underscore

console.log(url.includes('Shivam'))// this will return a boolean that wheather the string contain this or not

const SpilitName = 'shivam-samrat-shukla';
console.log(SpilitName.split('-'));//to covert the string into array based on the -









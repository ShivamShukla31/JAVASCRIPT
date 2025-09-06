console.log(Math);
console.log(Math.abs(-4));
console.log(Math.round(73.482));
console.log(Math.max(4,18,5));
console.log(Math.min(37,727,82));
console.log(Math.floor(5.83));
console.log(Math.ceil(47.82));

//Play with random
console.log(Math.random());//this will generate a random number bw 0.1 to 0.9
console.log((Math.random()*10)+1);//This is to get the input in bw 1 to 9 but It can also provide the output 0
console.log(Math.floor(Math.random()*10)+1);//This will surely return a random number bw 1 to 9

//what if we want the min number as 10 and maxas 20

const min = 10;
const max = 20;

console.log(Math.floor (Math.random () * (max - min + 1))+ min);

/*Primitive data type*/
const INteger = 58;
const Name = "Shivam";
let symbol = Symbol("Hello");
const isDigit = true;
const bigINt = 34789760548970587n;
const temp = null;
const largestnumbr = undefined;

// console.log(typeof INteger);
// console.log(typeof Name);
// console.log(typeof symbol);
// console.log(typeof isDigit);
// console.log(typeof temp);
// console.log(typeof largestnumbr);

console.table({INteger,Name,symbol,isDigit,bigINt,temp,largestnumbr})

/*Non-Primitive data type*/

//array,objects,function
//Type of all the Non Primitive type is object only function have type of function but it is object function

const ArryList=["ShaktiMan","HAtimTai","NAagraj","Hobo"];

let Myobj= {
    name : "Shivam",
    age : 222,
}

const Myfunction= function(){
    console.log("Hello world");
    
}

console.log(typeof ArryList);
console.log(typeof Myobj);
console.log(typeof Myfunction);

//Stack => Primitive and Heap =>Non-Primitive
//Stack Memory alocate the copy of the data not the real data 
//Heap memory alocate the reference of the values i.e changes are made within the actual one


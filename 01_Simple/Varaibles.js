let Name = "Shivam"// changable outside the scope
const password = 12345;// this varible name cant be assinged to any other now
var EmpId = 2390;// can be overwritten at any time

console.log(Name);
console.log(password);
console.log(EmpId);

if(true){
  let Name = "Samrat"
//password = 'samrat'
  EmpId=832

  console.log(Name);
//console.log(password)will trow error
  console.log(EmpId);
}
EmpId=8321
// const Name = "Samrat"
console.log(EmpId);
console.log(Name);

// Prefer not to use var 
// because of issue in the block scope and function
//Identify the Data type
let a1=25;
console.log('value of a1 is='+a1);
console.log(typeof a1);

let b1="Java Script";
console.log('value of b1 is=',b1);
console.log(typeof b1);

let value=true
console.log('value is=',value);
console.log(typeof value);

let val=null
console.log('value is=',val);
console.log(typeof val);

let c1=123.56
console.log('value of c1 is='+c1,typeof c1);

let int=12345678912345n
console.log("value of int=",int,typeof int);

// i done from this notes but still confuse
let id=Symbol('id');
let id1=Symbol('id')
console.log(typeof id);
console.log( id == id1);


//create variable
let a="Rumana";
let b=123;
let c=false
let d;
let e=null
let f=1234565436n
let g=Symbol('id');
let h={name:'rumana'};
console.log(a,b,c,d,e,f,g,h);


// predict the output

console.log(typeof 100);//number
console.log(typeof "100");//string
console.log(typeof true);//boolen
console.log(typeof undefined);//undefined
console.log(typeof null);//object
console.log(typeof 100n);//bigint

//student information

let Stud_Name='xyz';
let Stud_Age=15;
let Stud_Per=67.45;
let Stud_completedprog=true
let Stud_Grade;

//create two variables:
let userName;
let userEmail=null;

console.log(userName);// undefined
console.log(typeof userName);//undefined
console.log('user email is='+userEmail, typeof userEmail);//user email is=null object

/*
Difference between undefined and null is,
undefined means value not assign to the perticular variable
and null definds that vallue assign to that perticular variable that is empty(null)

username return undefined data type
useremail return object type of data because it contain null value */
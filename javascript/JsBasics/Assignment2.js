
Assignments On Variables
============================


/*output=20, Because here we use var keyword to assign variable 
so to var ,redeclaration and reassignment is possible 
*/
Q1.output: 20
var a = 10;
var a = 20;
console.log(a);

/*output= 20 Because in let keyword reassignment is possible */
Q2.
let a = 10;
    a = 20;
console.log(a);

/*output=error Because in constant redeclaration and 
reinitialization is not possible */
//TypeError: Assignment to constant variable.
Q3.
const a = 10;
      a = 20;
console.log(a);

/*output= undefine, after it assign value to a is 100 but afterwe didnt 
do print so here value is not going to print
var has a global+functional scope so we can define it before 
initialization */
Q4.
console.log(a);
var a = 100;

/*output=error,let is also hoisted but its stays in its TDZ so for
that u have to assign first  */
//ReferenceError: Cannot access 'a' before initialization
Q5.
console.log(a);
let a = 100;

/*output=20,Because its scope is goble+functional
and redeclaration + reassignment possible */
Q6.
var x = 10;
if (true) {
    var x = 20;
}
console.log(x);

/*output=20,10
Because let scop:golbal+block fisrt it assign x=10,
but in different block we can use let again ther it assign x=20,
first block execute so it print 20 then value remain inside bock only so 
out side its value remain same x=10 */

Q7.
let x = 10;

if (true) {
    let x = 20;
    console.log(x);
}
console.log(x);

/*output=Neha,because firstfuctoin is created with name user with
const keayword,then inside we define name 'priyanka' that time it assign 
value 'priyanka 'that perticular in block outer block again
it initialize user.name =neha so here outervalue is giong to print ,but
if we print inside block also so it will create error at runtime
because same variable name cant be use*/
Q8.
const user = {
    name: "Priyanka"
};

user.name = "Neha";
console.log(user.name);


Part 2: Understand Variable Scope
=================================

/*output= var a,b,c are global scope variables
variable a,d,e,f are function scope because here 'a' define
globaly with var keyword so its has functional scope too,but globally 
define variables we can call them into functions too so b,c are
also in function scope 
-block scope d e f */

Q9. Identify the scope of each variable.
var a = 10;
let b = 20;
const c = 30;

function display() {
    var d = 40;
    let e = 50;
    const f = 60;
}
display();
Identify which variables are:
- Global scope variables.
- Function scope variables.
- Block scope variables.

/* output= 200,100 
here fisrt assign a=100 then function created after
we call fisrt test() so it execute so print 200then it 
come out of it out of value assign a is 100 so its print*/

Q10.
let a = 100;
function test() {
    let a = 200;
    console.log(a);
}
test();
console.log(a);
Explain variable shadowing.

/* output=10 then error occure because hear 'a' define use var key word
so its scope is globle+functional so we can call perticular variable
outsice block as well but variable with let/const scope is goble+block
here we cant call them outside block  */

Q11.
function demo() {
    if (true) {
        var a = 10;
        let b = 20;
        const c =30;
    }

    console.log(a);
    console.log(b);
    console.log(c);
}
demo();
Identify which statements execute successfully and which produce errors.


/* output=10,20,30 because variable which identify with 'var' keyword
is accessible any where inside function*/
Q12.
var x = 10;
function outer() {
    var y = 20;
    function inner() {
        var z = 30;
        console.log(x);
        console.log(y);
        console.log(z);
    }

    inner();
}
outer();

Part 3: Find the Error
======================

/* its print a=20 but here error occure because same name of
variable its not possible to identify 
*/
//SyntaxError: Identifier 'a' has already been declared
Q13.Identify and correct the error.


let a = 10;
let a = 20;

console.log(a);
=================

let a = 10;
let a1= 20;

console.log(a);
console.log(a1);


Q14. Identify and correct the error.

// const variable ,we have to assign value while declaring

const name;
name = "Priyanka";

console.log(name);
========================

const name= "Priyanka";

console.log(name);

/*because const scope is block and globle here
outside block its not execute
*/
Q15. Identify and correct the error.


{
    const age = 30;
   
}
console.log(age);

===================
{
    const age = 30;
   console.log(age);
}


/*output= error same variable name cant given */
Q16.Identify and correct the error.
var x = 10;

function test() {
    let x = 20;
    var x = 30;
}

test();

===========================================
var x = 10;

function test() {
    let x1 = 20;
    var x = 30;
    console.log('x1=',x1);
    console.log('x='+x);
    
    
}
console.log('x='+x);
test();


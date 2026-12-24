
console.log("-----Redeclaration & Reinialization---------");

//Var is allowed redeclaration and reinitialization
var id=101;
var id=201;
console.log(id);//201
var id="Jay";
console.log(id);//Jay

//reassignment
id=301;
console.log(id);//301

========================
/*
let : redeclaration is not allowed &
 reassignment is allowed */

 id="Iphone";
console.log(id);//Iphone

// let id=1000;
// console.log(id);//Identifier 'id' has already been declared


console.log("------------");
//let : redeclaration is not allowed &
//  reassignment is allowed

let toolName="Playwright";
//Cannot redeclare block-scoped variable 'toolName'.
//let toolName="Selenium";
//reassignment
toolName="Selenium";
console.log(toolName);//Selenium
toolName="Playwright";
console.log(toolName);//Playwright

=========================
console.log("------------");
/*const : Redeclaration and Reinitialization
 is not allowed*/

const vendorName="Microsoft";
//Cannot redeclare block-scoped variable 'vendorName'.
const vendorName="HP";
//vendorName="Hp";//TypeError: Assignment to constant variable.



console.log("---------scope--------------");

var a=10;//global
let b=10;//global
const t=40;//global
console.log(b);//10
function test2()
{
    let b=20;//block
    console.log(b);//20
    if(true)
    {
        let b=30;//block
        console.log(b);//30
        console.log("value of a=",a);
         const t=20;//block
        console.log(t);//20
    
    }
    console.log(b); //20
       }

test2();
console.log(b);//10
console.log(t);//40
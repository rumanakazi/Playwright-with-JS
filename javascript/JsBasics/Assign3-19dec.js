

Assignments On Operators
=============================
Guess the output?
---------------------
console.log(1 + "2" + 3);//123
console.log(1 + 2 + "3");//33
console.log("5" * true);//5
console.log(10 > 5 > 1);//false
/*note : here first compare 10>5=true
then true>1 i.e=1>1=false logically */


let a = 2;
let b = a++ + ++a;
console.log(a, b);
//a=4,b=6

//==============================
    
let a = 3;
console.log(a++ + a++ + ++a);//13

//======================================
console.log(5 * 2 == "10");//true

//======================================

let x = 1;
let y = ++x + x++ + x;
console.log(x, y);//3,7

//======================================

console.log(10 > 5 && 20 < 30);//true

//=====================================

console.log(null || undefined || "Playwright");//Playwright

=============================
-----------------------------------------------------------------
JavaScript Practice: Type Coercion & Explicit Conversion
===========================================================


let price = "500";
let quantity = "3";
//Calculate the total price.
console.log("Total Amount="+Number(price*quantity));

//Expected Output:1500
====================================


let price = "1000";
let tax = "200";
let p=Number(price);
let t=Number(tax);
//Calculate the final price.
console.log("Total=",p+t );

//Expected Output:1200
======================================


let actual = "100";
let expected = 20;
//What will be the output of:
console.log(actual + expected);//10020
=========================================


let actual = "100";
let expected = 20;
//What will be the output of:
console.log(actual - expected);//80

=========================================


let actualPrice = "100";
let expectedPrice = 100;
//Check the result of:
console.log(actualPrice == expectedPrice);//true
console.log(actualPrice === expectedPrice);//false
==============================


let actualPrice = "500";
let expectedPrice = 500;
console.log(actualPrice === expectedPrice);//false

//Modify the code so that the assertion gives:true

console.log(actualPrice == expectedPrice);

=============================================


let timeout = "30000";
/*Convert it into a number and print:
The value
Its data type

Expected Output:
30000
number*/

let Time= Number(timeout);
console.log(Time);
console.log(typeof Time);

=========================================

let orderId = 12345;
//Convert the order ID into a string and create:ORDER-12345

let orderid=String(orderId);
console.log(typeof orderid);
console.log("ORDER-",orderid);

=======================================

let status = "true";
//Convert this value into an actual Boolean.
let s=Boolean(status);
console.log(s);
console.log(typeof s);

//Expected Output:
//true
//boolean

==================================


let quantity = "5";
//The expected quantity is:
let expectedQuantity = 5;
let q=Number(quantity);
console.log(q);
console.log(q===expectedQuantity);
console.log("the expected quantity is=",q);

===================================

let price = "799";
let quantity = "2";
let discount = "100";
//Calculate:(price × quantity) - discount
let Total=(console.log(Number(price)*Number(quantity)-Number(discount)));
//Expected Output:1498
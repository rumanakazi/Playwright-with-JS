
console.log("---------Arithemetic Operators-----");

let num1=100,num2=5;
console.log(num1+num2);//105

console.log("Addition is: "+num1+num2);
//Addition is: 1005
/* Because here it performe concatenation so write
operations into breckets  */
console.log("Addition is: "+(num1+num2));//Addition is: 105
console.log("Subtarction is: "+(num1-num2));
console.log("Division is: "+(num1/num2));
console.log("Multiplication is: "+(num1*num2));
console.log("Modulus is: "+(num1%num2));


console.log("------Unary Operators---------");

/*
Increment (++)
=====================
1.Preincrement  ++num: num=num+1
------------------------------------
Value wii increment first and then use it


2.PostIncrement  num++: num=num+1
--------------------------------------
Value will be use first and then increment

Decrement (--)
====================
1.Predecrement --num: num=num-1
------------------------------
Value will decrement first and then use it

2.PostDecrement: num--: num=num-1
--------------------------------------
Value will be use first and then decrement
*/


//preincrement
let x=100;
console.log(x);//100
console.log(++x);//101

//postincrement
let y=200;
console.log(y);//200
console.log(y++);//200
console.log(y);//201

//predecrement
let u=300;
console.log(u);//300
console.log(--u);//299

//postdecrement
let w=45;
console.log(w);//45
console.log(w--);//45
console.log(w);//44

let i=89;
let j=i++;
console.log(i);//90
console.log(j);//89

let c=47;
let d=c++;
console.log(c);//48
console.log(d);//47


let p=70;
let q=++p;
console.log(p);//71
console.log(q);//71

======================================
console.log("-------Relational Operators-------");
/*
<,<=,>,>=,!=

Equality
=============
1.loose equality ==
----------------------------
-In loose equality value will coerced(type will convert and then compare) and then value compare
- For edge case it will be true
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality

2.Strict equality ===(recommended)
------------------------------------
Value will compared without any conversion

Test Data
==================
d1=40, h1=6, r1=700, n1=10 r=64 s=65 p=q=71

*/

console.log("Less than < :"+(h1<d1));//true
console.log("Less than equal to <=: "+(p<=q));//true
console.log(r1<d1);//false
console.log("Greater than >: "+(r1>r));//true
console.log("Greater than equal to >=: "+(s>=r));//true
console.log(d1>=s);//false


//loose equality
console.log("100" == 100);//true
//edge case
console.log(undefined == null);//true

console.log("hello" == 100);//false

//strict ===equality
console.log("100" === 100);//false
console.log(undefined === null);//false

console.log("Not equals to !== Or !="+(r!==s));//true
console.log(p!=q);//false

console.log("----------Logical Operators----------");
/*

c1       c2       c1&&c2(AND)   c1||c2(OR)    !c1(NOT)
true    true        true        true          false  
true    false       false       true           false
false   true        false       true            true
false   false       false       false           true

Test Data
==================
d1=40, h1=6, r1=700, n1=10 r=64 s=65 p=q=71
*/

console.log("----&&----");

console.log((p===q)&&(r1>r));//true
console.log((h1<d1)&&(d1>r));//false
console.log((p!=q)&&(p===q));//false
console.log((r===s)&&(d1>q));//false


console.log("----||----");

console.log((p===q)||(r1>r));//true
console.log((h1<d1)||(d1>r));//true
console.log((p!=q)||(p===q));//true
console.log((r===s)||(d1>q));//false

//! (NOT)
console.log(p===q);//true
console.log(!(p===q));//false

console.log(h1>d1);//false
console.log(!(h1>d1));//true

console.log("----Ternary Operator----");
/*
Ternary Operator is short hand for if statment
Syntax
==============
condition?true:false
*/

let age=40;

//ternary operator
(age>=18)?console.log("Adult\nValid age\nValid age"):console.log("Minor");

console.log("----------------------");
let age=12;
if(age>=18)
{
    console.log("Adult");
    console.log("Adult");
    console.log("Adult");
    console.log("Adult");
    
}
else
{
    console.log("Minor");
    
}
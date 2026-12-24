
console.log("-------------Number type------------");
/*
Any numerical data like positive integer or negative integer or decimal digit number
we store as number type

8byte as per number/Js Engine
*/

let num1=100;
console.log(num1);//100
console.log(typeof num1);//number


let salary=89.77;
console.log("Salary is: "+salary);
console.log(typeof salary);//number


let temperature=-8;
console.log("Temparature is :",temperature);
console.log(typeof temperature);//number

//Dynamic behaviour:comment
console.log(num1);//100
num1="Jay";
console.log(num1);//Jay
console.log(typeof num1);//string
=========================================
/*
boolean means true/false value

*/

let isActive=true;
console.log("All Participants are active?: "+isActive);
console.log(typeof isActive);//boolean

let isEmployed=false;
console.log("Is user employed?: "+isEmployed);
console.log(typeof isEmployed);//boolean

=============================================
console.log("---------string Type--------");
/*
String
=============
-collection of characters is called string
- In Js string we use for two purpose
    1.string is primitive data type
    2.string is used as Object

Ways to declare any string
=============================
1.single quoat 'Hello'
2.double quoat "Hello"
3.Template string (Added ES6) backtick `Hello`

Note:
In Javascript we dont have char type to store single character
Everything will be just string 

*/

let fname="Mitali";
console.log("First name is: "+fname);
console.log(typeof fname);//string


let email='mitali@gmail.com';
console.log("Email id is: "+email);
console.log(typeof email);//string


let location=`Us`;
console.log("Location is: ",location);
console.log(typeof location);//string

//template string usecase: API payload
const profile=`My name is Rumana,I have completed Bachlores in
Computer Applications `;

console.log(profile);
console.log(typeof profile);
==============

let cYear=2026;

let jsonPayload=`{
  "name": "Apple MacBook Pro 16",
  "data": {
    "year":${cYear},
    "price": 1849.99,
    "CPU model": "Intel Core i9",
    "Hard disk size": "1 TB"
  }
}`

console.log(jsonPayload);
console.log(typeof jsonPayload);//string

/*output={
  "name": "Apple MacBook Pro 16",
  "data": {
    "year":2026,
    "price": 1849.99,
    "CPU model": "Intel Core i9",
    "Hard disk size": "1 TB"
  }
}
string */
---------------------------
//for fetch value use `${}`

let name='rumana';
let age=35;
let year=`${age}`;
console.log('Data:'+name,year);
=====================
let currentYear=2026;
console.log(`Current year is: ${currentYear}`);//Current year is: 2026
------------------------
Undefined
=============
/* If variable declare without any intialization then value of variable and type of varibale
will be undefined
- In Js default values are not there
*/

let age;
console.log("Age is: "+age);//Age is: undefined
console.log(typeof age);//undefined
-------------------------

//null type
==========
let userAddress=null;
console.log("User address is: "+userAddress);//null
console.log(typeof userAddress);//object

===============
console.log("------------bigInt-------");

//bigInt: for bigint number use n as suffix value
let bigNumber=687687090678789809078999n;
console.log(bigNumber);
console.log(typeof bigNumber);//bigint
-----------------------------------------
console.log(Number.MAX_SAFE_INTEGER);//9007199254740991
let maxSafeIntNumber=9007199254740991n;
console.log("value is: "+maxSafeIntNumber);
console.log(typeof maxSafeIntNumber);//bigint
------------
let num2=90n;
console.log(num2);//90n
console.log(typeof num2);//number--->bigint
==========

console.log(Number.NUM_SAFE_INTEGER);//undefined
let numsafe=1234567673467576354n
console.log(typeof numsafe ,numsafe);
==================



//BigInt Calculations
let n1=100n;
console.log(typeof n1);
let n2=100;
console.log(typeof n2);
let res=n1+n2;//TypeError: Cannot mix BigInt and other types, use explicit conversions
console.log(res);
console.log(typeof res);

=======
Symbol
=========
- Symbol is a primitive data type used to create unique identifiers.
- It is applicable for Object
- To declare unique keys into Js Object we use symbol type

let employee={
  empName:'Sarang',
  empId:687687
}

console.log(employee);
console.log(typeof employee);//object

//application1:(Hr) here I wanted to assign PId=101
employee.pid=101;

//application2 (Payroll) here I wanted to assign PId=201
employee.pid=201;

console.log(employee);
//Symbol type will solve this problem : symbole type will create unique properties for same object
let hrAppID=Symbol("pid");//key1
let payrollAppId=Symbol("pid");//key2

//Syntax to assign symbol type value /to extract values from symbol type variable :objectName[variableName]
employee[hrAppID]=101;
employee[payrollAppId]=201;

----------------------

let student1={
  fname:"Kavitha",
  subject:"Testing"
}


let student2={
  fname:"Kiran",
  subject:"Testing"
}

console.log(student1);
console.log(student2);

//Allocate some unique id to these students
let studentId=Symbol("id");//unique key

student1[studentId]=111;
student2[studentId]=222;

console.log(student1);
console.log(student2);

=========================
======================
/*Object
=========
- Any real time entity which has state and behaviour that is object
- Object is instance of clas
- object is non primitive

How many ways are there in Js to declare an Object
====================================================
1. Object literal : key:value
2. Class level object (ES6)

3. constructor function (ES6)
4. Prototype based object

Note : Object is logical and phisical entity
*/


console.log("-----------Js Object Literal-------");

let user={};
console.log(user);//{}
console.log(typeof user);//

------------------
let person={
    id:101,
    fname:"Jay"
}
// CURD operation
console.log(person);//{ id: 101, fname: 'Jay' }
console.log(typeof person);
console.log(person.id);
person.phno=9876544444;//here we add ph num 
console.log(person);
person.add='pune';
console.log(person);
person.add='mumbai';
delete person.fname;
console.log(person);

=====================





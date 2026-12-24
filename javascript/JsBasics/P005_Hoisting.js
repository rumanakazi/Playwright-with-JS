
//var is full hoisted
console.log(x);//undefined
var x=100;
console.log(x);//100
//==============================
console.log("----let--");

//console.log(y);//ReferenceError: Cannot access 'y' before initialization
let y=200;
console.log(y);//200
//console.log(pi);//ReferenceError: Cannot access 'pi' before initialization
const pi=3.14;
//------------------------------
//calling functions
testRegister();

//testLogin();//ReferenceError: Cannot access 'testLogin' before initialization

//testSearch();//ReferenceError: Cannot access 'testSearch' before initialization
/*function declaration is fully hoisted but 
function expressions are not fully hoisting*/

function testRegister()
{
    console.log("Test register feature....");
    
}

let testLogin=function()
{
console.log("Test login feature.....");

}

let testSearch=()=>{
    console.log("Test search Feature.....");
    
}


testRegister();
testLogin();
testSearch();
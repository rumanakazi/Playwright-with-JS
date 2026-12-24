
/*2.while loop
=================
- It is called entry controlled loop
- When number of iterations are not fixed

secnarios: 
    - Any action where number of steps are not fixed
    - pagination where number of pages are not fixed
    - Dynamic list/options*/

    //print hello statement 5 times

let i=1;
while(i<=5)
{
    console.log("Hello");
    i++;
    
}

console.log("------------");

//sum of digits of number: 123=1+2+3=6
//floor():Returns the greatest integer less than or equal to its numeric argument.
let num=100367780,rem,sum=0;
while(num>0)
{
    rem=num%10;
    num=Math.floor(num/10);
    sum=sum+rem;
}

console.log(sum);
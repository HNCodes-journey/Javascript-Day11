// Q1: Stop at first multiple of 7

//Write a loop from 1 to 100 that:
// .Print each number
// . Stop completely when it finds the first number divisible by 7
 
for(let i = 1; i<101; i++){
     console.log(i);
    if(i%7===0){
        break; 
    }
   
}

//Q2: Skip multiples of 3
/* Write a loop from 1 to 20 that:
-> Skip numbers divisible by 3
-> prints all others
Hint : Use continue
*/

for(let i = 1 ; i<21 ; i++){
    if(i%3 === 0){
        continue;
    }
    console.log(i);
    
}

/* Q3:Print 5 odd numbers only

Write a loop from 1 to 100
-> print only 5 odd numbers then stops the loop
Hint: Use both if,continue and a counter + break

*/
let count = 0;
for(let i =1 ; i<101;i++){
    if(i%2 ===1){
        count++;
         console.log(i);
    }
    if(count===5)
        break;    
}

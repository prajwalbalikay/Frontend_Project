// let fact = 1
// for(let i=1; i<=5; i++){
//     fact*=i;
// }
// console.log(fact)




// let sum = 0
// let i = 1;

// while (i <= 10){
//         sum = sum+i
//     i++;
// }
// console.log("sum of n natural number",sum)

let num = 412
let sum = 0;
let rem = 0
let temp = num
while(num != 0){
    rem = num % 10;
    sum=sum+rem*rem*rem
    num=Math.floor(num/10)
}
if (sum == temp){
    console.log("Armstrong number")
}
else{
    console.log("notArmstrong number ")
}
// var a = 2;
//  let a = prompt("enter your number");
// if (a % 2 === 0) {
//     console.log(`${a} is even`)
// } else {
//     console.log(`${a} is odd`)
// }

// let b = parseInt(prompt("Enter the first number"));
// let c = +(prompt("enter the second number"));
// let d = Number(prompt("Enter the third number"));

// console.log(sum = b + c + d);
// let i=0;
// do {
//     console.log(i)
//     i++;
// } while (i<=10);

let num = Number(prompt("enter the number"))
let fact=1;
 while (num>=1) {
    fact = fact * num;
    num--;
}
console.log(fact)

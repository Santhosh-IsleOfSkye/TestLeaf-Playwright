function factorial(n: number): number {    //n:number is input Type. :number is output type

if (n<0){
    throw new Error ("factorial not computed for negative numbers")
}
let result : number = 1
for (let i=2; i<=n; i++){
 result = result * i
   
}
     return result 
}

console.log(factorial(6))
console.log(factorial(1))
console.log(factorial(2))

try {
    console.log(factorial(-3));
} catch (error) {
    // Show the error without crashing the program
    console.log((error as Error).message);
}

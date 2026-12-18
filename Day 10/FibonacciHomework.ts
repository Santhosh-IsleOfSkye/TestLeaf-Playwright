// Calculates the Fibonacci number at the given position.
function fibonacci(n:number): number{
    // Variable1 holds the first Fibonacci number.
    let variable1 : number = 0
    // Variable2 holds the next Fibonacci number.
    let variable2 : number = 1

    // Repeat n times to move through the Fibonacci sequence.
   for (let i = 0; i < n; i++) {
      // Calculate the sum of the previous two numbers.
      let variable3 : number = variable1 + variable2
       // Move variable1 to the next Fibonacci number.
       variable1 = variable2
       // Move variable2 to the sum just calculated.
       variable2 = variable3
    }
    // Return the Fibonacci number at position n.
    return variable1
}

// Print Fibonacci numbers for different positions.
console.log(fibonacci(0))
console.log(fibonacci(15))
console.log(fibonacci(22))
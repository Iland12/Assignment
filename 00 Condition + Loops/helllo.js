// Assignment

// DAY 2-- CONDITION  + LOOPS (LOTS OF PRACTICE)
// A) PREDICT OUTPUT

// 1. for (let i=0;i<3;i++) setTimeout(()=>console.log(i),0);
for (let i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);

// Output:	0
// 			1
// 			2
//
//
//
// 2. for (var i=0;i<3;i++) setTimeout(()=>console.log(i),0);
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);

// Output:	3
// 			3
// 			3
//
//
//
// 3. console.log(!!"false");
console.log(!!"false");

// Output:	true
// Reason → "false" is true(in Boolean) → so !true → false → !!"false" → true
//
//
//
// 4. console.log(false && "hi");
console.log(false && "hi");

// Output:	true
// Reson → In Logical And the two compare element must be true
//
//
//
// 5. console.log(true || "bye");
console.log(true || "bye");

// Output:	false
// Reason → In Logical Or the one of the two compare element must be true and other is false
//
//
//
//
//
//
//
// B) LOOP ASSIGNMENTS

// 6. Print 1..100, but:
// 	•	multiple of 3 → "Fizz"
// 	•	multiple of 5 → "Buzz"
// 	•	both → "FizzBuzz"
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else {
    console.log("Neither multiple of 3 nor 5 number =", i);
  }
}
//
//
//
// 7. factorial(n) using loop
function factorial(n) {
  let output = 1;
  for (let i = 1; i <= n; i++) {
    output *= i;
  }
  return output;
}
console.log("Factorial =", factorial(10));
//
//
//
// 8. sumToN(n) (1+2+...+n)
function sumToN(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log("Sum =", sumToN(3));
//
//
//
// 9. countDigit(n)
function countDigit(n) {
  n = Math.abs(n);
  let count = 0;
  if (n === 0) return 1;
  for (; n > 0; n = Math.floor(n / 10)) {
    count++;
  }
  return count;
}
console.log(countDigit(5465));
//
//
//
// 10. reverseNumber(n)
function reverseNumber(n) {
  let rev = 0;
  let num = Math.abs(n);

  for (; num > 0; num = Math.floor(num / 10)) {
    let digit = num % 10;
    rev = rev * 10 + digit;
  }

  return n < 0 ? -rev : rev;
}
console.log(reverseNumber(8464));
//
//
//
// 11. isPrime(n)
function isPrime(n) {
  if (n <= 1) {
    return "Invalid number";
  }
  for (let i = 2; i <= Math.floor(n / 2); i++) {
    if (n % i === 0) {
      return "It is not a prime number.";
    }
  }

  return "The given no. is prime.";
}
console.log(isPrime(65));
//
//
//
// 12. Print all primes between 1 and 100
for (let n = 2; n <= 100; n++) {
  let isPrime = true;

  for (let i = 2; i <= Math.floor(n / 2); i++) {
    if (n % i === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    console.log(n);
  }
}
//
//
//
// 13. gcd(a,b)
function gcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}
console.log(gcd(12, 18));
//
//
//
// 14. lcm(a,b)
function lcm(a, b) {
  function gcd(x, y) {
    while (y !== 0) {
      let temp = y;
      y = x % y;
      x = temp;
    }
    return x;
  }

  return (a * b) / gcd(a, b);
}
console.log(lcm(12, 18));
//
//
//
// 15. Pattern Printing (using loops):
// 		•  Triangle of * height n
// 		•  Reverse triangle

// Triangle of * height n
function starTriangle(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      row += "* ";
    }
    console.log(row);
  }
}

starTriangle(5);

// Reverse triangle
function reverseTriangle(n) {
  for (let i = n; i >= 1; i--) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      row += "* ";
    }
    console.log(row);
  }
}

reverseTriangle(5);

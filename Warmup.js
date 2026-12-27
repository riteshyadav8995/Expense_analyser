
console.log(a);

var a = 5;

// console.log(b);

let b = 10;

const original = [1, 2, 3];

const alias = original;

const copy = [...original];

alias[0] = 99;

console.log(original[0], copy[0]);

function makeCounter() {

  let count = 0;

  return () => {
    count++;
    return count;
  };

}

const next = makeCounter();

next();
next();

console.log(next());

console.log(0, '0', 0 == '0');

/* OUTPUT :
  undefined
  99 1
  3
  0 0 true

*/
  
/* REASON:
1. var is hoisted, so a exists before its declaration, but its value is initially undefined.
 2.  alias points to the original array, so modifying it changes the original.
3. copy is a separate array created using the spread operator.
4. counter is called three times, so it returns 3.
5. 0 == '0' is true because loose equality performs type coercion.
*/


// PART B;
/* 
Part B: Uncomment:
console.log(b);

we get:
ReferenceError: Cannot access 'b' before initialization

Reason:let variables have a Temporal Dead Zone (TDZ) before their declaration is initialized

*/
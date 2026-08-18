// Closures is a function that remeamber and can access variable
//  from its outer function even after the outer function has
//  finished executing

function outer(){
    let count = 0;
    function inner(){
        count++;
        console.log(count);
    }
    return inner;
}

const counter = outer();
counter();
counter();

console.log(counter);
console.log(outer);
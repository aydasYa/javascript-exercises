const fibonacci = function(n) {
    if (n < 1 || !Number.isInteger(n)) return "OOPS";
    let previous = 1;
    let current = 1;
    for (let i = 1; i <= n - 2; i++) {
        const next = previous + current;
        previous = current;
        current = next;
    }

    return current;
};

// Do not edit below this line
module.exports = fibonacci;

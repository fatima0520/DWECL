function azar(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(azar(-5, 10));

const readline = require('readline');

// 1. 키보드 입력을 받기 위한 준비
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// 2. 질문을 하고 답을 기다리는 함수 (Promise 사용)
function ask(question) {
    return new Promise((resolve) => rl.question(question, resolve));
}

function fandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
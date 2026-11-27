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

let myPos = 0;
let comPos = 0;
let myMoney = 1000;
let comMoney = 1000;
let round = 0;
let log = ""; //추후에 applog에서 출력받을 예정

//땅 주인 = 0, 나 = 1, 컴퓨터 = 2
let Owner1 = 0;
let Owner2 = 0;
let Owner3 = 0;
let Owner4 = 0;
let Owner5 = 0;
let Owner6 = 0;
let Owner7 = 0;
let Owner8 = 0;
let Owner9 = 0;
let Owner10 = 0;
let Owner11 = 0;
let Owner12 = 0;
let Owner13 = 0;
let Owner14 = 0;
let Owner15 = 0;

function tileName(n) {
    if (n === 0) {
        return "시작";
    } else if (n === 1) {
        return "타이베이";
    } else if (n === 2) {
        return "베이징";
    } else if (n === 3) {
        return "도쿄";
    } else if (n === 4) {
        return "무인도";
    } else if (n === 5) {
        return "싱가포르";
    } else if (n === 6) {
        return "황금열쇠";
    } else if (n === 7) {
        return "상파울로";
    } else if (n === 8) {
        return "시드니";
    } else if (n === 9) {
        return "황금열쇠";
    } else if (n === 10) {
        return "파리";
    } else if (n === 11) {
        return "런던";
    } else if (n === 12) {
        return "세금";
    } else if (n === 13) {
        return "뉴욕";
    } else if (n === 14) {
        return "로마";
    } else {
        return "서울";
    }
}
function tilePrice(n) {
    if (n === 0) {
        return 0;
    } else if (n === 1) {
        return 60;
    } else if (n === 2) {
        return 60;
    } else if (n === 3) {
        return 100;
    } else if (n === 4) {
        return 0;
    } else if (n === 5) {
        return 100;
    } else if (n === 6) {
        return 0;
    } else if (n === 7) {
        return 120;
    } else if (n === 8) {
        return 120;
    } else if (n === 9) {
        return 0;
    } else if (n === 10) {
        return 140;
    } else if (n === 11) {
        return 140;
    } else if (n === 12) {
        return 0;
    } else if (n === 13) {
        return 200;
    } else if (n === 14) {
        return 220;
    } else {
        return 240;
    }
}

function tileToll(n) {
    if (n === 0) {
        return 0;
    } else if (n === 1) {
        return 40;
    } else if (n === 2) {
        return 60;
    } else if (n === 3) {
        return 80;
    } else if (n === 4) {
        return 0;
    } else if (n === 5) {
        return 80;
    } else if (n === 6) {
        return 0;
    } else if (n === 7) {
        return 100;
    } else if (n === 8) {
        return 100;
    } else if (n === 9) {
        return 120;
    } else if (n === 10) {
        return 140;
    } else if (n === 11) {
        return 160;
    } else if (n === 12) {
        return 50;
    } else if (n === 13) {
        return 200;
    } else if (n === 14) {
        return 220;
    } else {
        return 240;
    }
}
function getOwner(n) {
    if (n === 1) {
        return Owner1;
    } else if (n === 2) {
        return Owner2;
    } else if (n === 3) {
        return Owner3;
    } else if (n === 5) {
        return Owner5;
    } else if (n === 7) {
        return Owner7;
    } else if (n === 8) {
        return Owner8;
    } else if (n === 10) {
        return Owner10;
    } else if (n === 11) {
        return Owner11;
    } else if (n === 13) {
        return Owner13;
    } else if (n === 14) {
        return Owner14;
    } else if (n === 15) {
        return Owner15;
    } else {
        return 0;
    }
}
function setOwner(n, who) {
    if (n === 1) {
        Owner1 = who;
    } else if (n === 2) {
        Owner2 = who;
    } else if (n === 3) {
        Owner3 = who;
    } else if (n === 5) {
        Owner5 = who;
    } else if (n === 7) {
        Owner7 = who;
    } else if (n === 8) {
        Owner8 = who;
    } else if (n === 10) {
        Owner10 = who;
    } else if (n === 11) {
        Owner11 = who;
    } else if (n === 13) {
        Owner13 = who;
    } else if (n === 14) {
        Owner14 = who;
    } else if (n === 15) {
        Owner15 = who;
    }
}
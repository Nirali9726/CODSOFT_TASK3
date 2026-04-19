let current = '';
let number = '';
let operator = '';
function pressButton(value){
    current += value;
    document.querySelector('.result').innerText = current;
}
function pressOperator(op){
    number = current;
    operator = op;
    document.querySelector('.exp').innerText = current + ' ' + op;
    current = '';
}
function calculate(){
    let second = parseFloat(current);
    let first = parseFloat(number);
    let ans;

    if(operator === '+'){
        ans = first + second;
    }else if(operator === '-'){
        ans = first - second;
    }else if(operator === 'x'){
        ans = first * second;
    }else if(operator === '/'){
        if(second === 0){
            document.querySelector('.result').innerText = 'Error';
            current = '';
            number = '';
            operator = '';
            return;
        }
        ans = first / second;
    }
    // document.querySelector('.result').innerText = ans;
    document.querySelector('.exp').innerText = number + ' ' + operator + ' ' + current + ' =';
    document.querySelector('.result').innerText = ans;
    current = ans.toString();
    number = '';
    operator = '';
}

function AC() {
    current = '';
    number = '';
    operator = '';
    document.querySelector('.result').innerText = '0';
    document.querySelector('.exp').innerText = '';
}

function del() {
    current = current.slice(0, -1);
    document.querySelector('.result').innerText = current || '0';
}

function toggleSign() {
    if(current !== '') {
        current = (parseFloat(current) * -1).toString();
        document.querySelector('.result').innerText = current;
    }
}
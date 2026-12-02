
function isValid(str) {
    const stack = [];
    const brackets = {
        ')': '(',
        ']': '[',
        '}': '{'
    };

    for (let char of str) {
        if (char === '(' || char === '[' || char === '{') {
            stack.push(char);
        } else {
            if (stack.pop() !== brackets[char]) {
                return false;
            }
        }
    }

    return stack.length === 0;
}

console.log(isValid("()"));     
console.log(isValid("()[]{}")); 
console.log(isValid("(]"));     
console.log(isValid("([)]"));   
console.log(isValid("{[]}"));   
console.log(isValid(""));       

class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let answer;
        let stack = []
        for(let i=0; i<tokens.length; i++) {
            const element = tokens[i]
            const elementNum = Number(element)
            console.log(`elementNum: ${elementNum}`)
            if(element == "+" || element == "-" || element == "*" || element == "/") {
                const x = stack.pop()
                const y = stack.pop()
                console.log(`element: ${element} x: ${x} y: ${y}`)
                let output = 0
                if (element == "+") {
                    output = x + y
                } else if (element == "-") {
                    output = y - x
                } else if (element == "*") {
                    output = x * y
                } else if (element == "/") {
                    output = y / x
                    if (output > 0) {
                        output = Math.floor(output)
                    } else {
                        output = Math.ceil(output)
                    }
                }
                console.log(`output: ${output}`)
                stack.push(output)
            } else {
                console.log(`pushing: ${elementNum}`)
                stack.push(elementNum)
            }
        }
        return stack.pop()
    }
}

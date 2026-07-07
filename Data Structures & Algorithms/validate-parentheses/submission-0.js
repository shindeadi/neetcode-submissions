class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = []
        const closeToOpen = {
            ')' : '(',
            '}' : '{',
            ']' : '['
        }

        for (let i=0; i<s.length; i++) {
            const char = s[i];
            if (closeToOpen[char]) {
                const requiredOpening = closeToOpen[char]
                if (stack.length > 0 && stack[stack.length - 1] == requiredOpening) {
                    stack.pop();
                } else {
                    return false
                }
            } else {
                stack.push(char)
            }
        }
        if (stack.length == 0) {
            return true
        } else {
            return false
        }
    }
}

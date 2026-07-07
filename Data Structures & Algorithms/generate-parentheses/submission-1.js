class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    backtrack(openCount, closeCount, n, stack, result) {
        if (openCount == closeCount && openCount == n) {
            result.push(stack)
        }

        if (openCount < n) {
            this.backtrack(openCount+1, closeCount, n, stack + "(", result)
        }

        if (closeCount < openCount) {
            this.backtrack(openCount, closeCount+1, n, stack + ")", result)
        }
        return result
    }
    generateParenthesis(n) {
        const result = []

        return this.backtrack(0, 0, n, "", result)
    }
}

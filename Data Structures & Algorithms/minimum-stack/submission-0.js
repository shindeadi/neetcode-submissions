class MinStack {
    constructor() {
        this.numStack = []
        this.minNumStack = []
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.numStack.push(val)
        const minimumForThisPosition = this.minNumStack.length ? Math.min(this.minNumStack[this.minNumStack.length-1], val) : val
        this.minNumStack.push(minimumForThisPosition)
    }

    /**
     * @return {void}
     */
    pop() {
        this.numStack.pop()
        this.minNumStack.pop()
    }

    /**
     * @return {number}
     */
    top() {
        return this.numStack[this.numStack.length-1]
        // this.numStack.top()
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.minNumStack[this.minNumStack.length-1]
    }
}

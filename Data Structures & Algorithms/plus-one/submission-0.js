class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits) {
        let carry = 0
        for(let i=digits.length-1; i>=0; i--) {
            let incrementedDigit = digits[i] + 1
            if(incrementedDigit === 10) {
                carry = 1
                digits[i] = 0
            } else {
                carry = 0
                digits[i] = incrementedDigit
                break;
            }
        }
        if(carry) {
            digits.unshift(1)
        }
        return digits
    }
}

class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits) {
        // [1,2,3,4]
        //        5
        /*
        [9,9,9]
        [0, 0]
        */
        let result = []
        let carry = 1;
        for(let i=digits.length-1; i>=0; i--) {
            const nextNum = digits[i] + carry
            if(nextNum >= 10) {
                carry = 1
                result.unshift(nextNum%10)
            } else {
                carry = 0;
                result.unshift(nextNum)
            }
        }
        if(carry) {
            result.unshift(1)
        }
        return result;
    }
}

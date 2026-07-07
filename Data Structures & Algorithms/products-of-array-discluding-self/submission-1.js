class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        /*
            Bruteforce solution:
            2 for loops, still accepted
        */
        /* 
            create prefix product array
            start from left and keep store the mulitiplication
            till that point in the array.
            similarly create postfix array.
        */
        /*
        nums = [1,2,4,6]
        prefix = [undefined, 1, 2, 8]
        postfix = [48,24,6,undefined]
        answer = prefix * postfix
               = [48, 24, 12, 8]
        */
        const prefixProduct = new Array(nums.length).fill(1)
        const postfixProduct = new Array(nums.length).fill(1)
        const answer = new Array(nums.length).fill(1)
        // let prefixProduct = 1;
        for(let i=1; i<nums.length; i++) {
            prefixProduct[i] = nums[i-1] * prefixProduct[i-1]
        }
        for(let i=nums.length-2; i>=0; i--){
            postfixProduct[i] = nums[i+1] * postfixProduct[i+1]
        }
        for(let i=0; i<nums.length; i++) {
            answer[i] = prefixProduct[i] * postfixProduct[i]
        }
        return answer;
    }
}

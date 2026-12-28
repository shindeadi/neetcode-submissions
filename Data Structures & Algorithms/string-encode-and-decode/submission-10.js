class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        /**
         * Input: strs = ["Hello","Worl"]
         * 
         5#:Hello4#:Worl
         1       89 11 15
         ["", Hello, ""]
         */
        let encoded = ''
        for(const str of strs) {
            const strLength = str.length;
            encoded += (strLength + '#:_' + str)
        }
        console.log('encoded', encoded)
        return encoded
    }
    /**
     * SEARCH FOR FOOTREST AFTER SOLVING THIS PROBLEM
     */

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const original = []
        // 5#:_Hello5#:_World
        //  1       9    
        let i = 0;
        while(i<str.length) {
            console.log('i', i)
            let j = i;
            while(str[j] !== '#') j++;
            console.log('j', j)
            const length = Number(str.slice(i, j))
            console.log('length', length)
            // CHECK METHOD TO CONVERT STRING TO NO
            // CHECK DIFFERENT METHODS TO GET SUBSTRING FROM INDEX
            // j+2
            const nextSubStr = str.slice(j+3, j+length+3)
            console.log('nextSubStr', nextSubStr)
            original.push(nextSubStr)
            i = j+length+3;
        }
        return original
    }
}

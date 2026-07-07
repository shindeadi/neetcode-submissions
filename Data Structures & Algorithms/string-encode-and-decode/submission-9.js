class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let result = ''
        for(let str of strs) {
            const strLen = str.length
            result = result + strLen + '#' + str
        }
        console.log('encoded: ', result)
        return result
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        //4#neet4#code4#love3#you
        let current = str
        let i=0, j=0;
        const result = []
        while(i<str.length) {
            while(str[j] != '#') j++;
            console.log('j is: ', j)
            console.log('substring is: ', str.substring(i, j))
            let currentLen = parseInt(str.substring(i, j))
            console.log('currentLen is: ', currentLen)
            i = j+1
            i += currentLen
            result.push(str.substring(j+1, currentLen+j+1))
            j = i;
        }
        return result
    }
}

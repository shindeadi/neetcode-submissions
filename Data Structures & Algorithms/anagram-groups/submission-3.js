class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    getStrCode(str) {
        console.log(`str is: ${str}`)
        let arr = new Array(26).fill(0)
        for(let i=0; i<str.length; i++) {
            let index = str[i].charCodeAt(0) - 'a'.charCodeAt(0)
            console.log(`index is: ${index}`)
            arr[index] = arr[index] + 1
        }
        return arr.join('*')
    }
    groupAnagrams(strs) {
        // act -> 1*0*1*0*0*...*1*0
        // cat -> 1*0*1*0*0*...*1*0

        const strCodeHashMap = new Map();
        // declaring 2d array
        const answer = []
        for(let i=0; i<strs.length; i++) {
            const str = strs[i];
            const strCode = this.getStrCode(str)
            const strCodeArr = strCodeHashMap.get(strCode) || []
            strCodeArr.push(str)
            // console.log(strCodeArr)
            strCodeHashMap.set(strCode,strCodeArr)
        }
        console.log(strCodeHashMap)
        // CHECK BEST PRACTICE ITERATE OVER HASHMAP VALUE
        for(let anagramArr of strCodeHashMap.values()) {
            // console.log(anagramArr)
            answer.push(anagramArr)
        }
        // console.log(answer)
        return answer;
    }
}

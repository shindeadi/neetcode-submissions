class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const result = []
        const anagramMap = new Map()

        for(let str of strs) {
            const arr = new Array(26).fill(0)
            for(let c of str) {
                arr[c.charCodeAt(0)-'a'.charCodeAt(0)] = arr[c.charCodeAt(0)-'a'.charCodeAt(0)] + 1
            }
            const strKey = arr.join('#')
            console.log(strKey)
            const currentValuesForStr = anagramMap.get(strKey) || []
            currentValuesForStr.push(str)
            anagramMap.set(strKey, currentValuesForStr)
        }

        for(let anagram of anagramMap.values()) {
            result.push(anagram)
        }
        return result
    }
}

class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const sortedStringMap = new Map();
        for(const s of strs) {
            // console.log(`s is ${s.split('').sort()}`)
            const sortedStr = s.split('').sort().join('')
            if(!sortedStringMap.has(sortedStr)) {
                const anagramArray = []
                anagramArray.push(s)
                sortedStringMap.set(sortedStr, anagramArray)
            } else {
                const currentAnagramsForS = sortedStringMap.get(sortedStr)
                currentAnagramsForS.push(s)
                sortedStringMap.set(sortedStr, currentAnagramsForS)
            }
        }
        console.log(sortedStringMap.values())
        return Array.from(sortedStringMap.values());
    }
}

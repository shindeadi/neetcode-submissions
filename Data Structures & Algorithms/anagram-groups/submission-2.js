class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     * 
     * ["act","pots","tops","cat","stop","hat"]
     * [1, 0, 1, ...., 1, ..., 0]
     * "10100000010000" = 1
     * \
     * ["bdddddddddd","bbbbbbbbbbc"]
     * 0,1,0,1,000000      0,10,10
     */
    groupAnagrams(strs) {
        const map = {};
        for(let s of strs) {
            const alphabetsArray = new Array(26).fill(0);
            for(let c of s) {
                alphabetsArray[c.charCodeAt(0) - 'a'.charCodeAt(0)] += 1
            }
            const mapOfCharactersInS = alphabetsArray.join(',')
            if (!map[mapOfCharactersInS]) {
                map[mapOfCharactersInS] = []
            }
            const existingAnagrams = map[mapOfCharactersInS]
            existingAnagrams.push(s)
            map[mapOfCharactersInS] = existingAnagrams
        }
        return Object.values(map)
    }
}

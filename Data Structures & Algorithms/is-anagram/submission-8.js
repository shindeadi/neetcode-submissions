class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     * raccar {r: 2 a: 2 c: 2}
     * carcace {c: 3 a: 2 r: 1}
     */
    isAnagram(s, t) {
        if(s.length != t.length) {
            return false;
        }

        const sCharMap = new Map()
        const tCharMap = new Map()

        for(let i=0; i<s.length; i++) {
            sCharMap.set(s[i], (sCharMap.get(s[i]) || 0) + 1)
        }
        for(let i=0; i<t.length; i++) {
            tCharMap.set(t[i], (tCharMap.get(t[i]) || 0) + 1)
        }
        for(let key of sCharMap.keys()) {
            if(!tCharMap.has(key)) {
                return false;
            }

            if (tCharMap.get(key) !== sCharMap.get(key)) {
                return false
            }
        }
        return true;
    }
}

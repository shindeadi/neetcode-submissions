class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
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
            console.log(`sCharMap key: ${key}`)
            if(!tCharMap.has(key)) {
                return false;
            }else {
                console.log(`tCharMap has: ${key}`)
            }

            if (tCharMap.get(key) !== sCharMap.get(key)) {
                return false
            }
        }
        for(let key of tCharMap.keys()) {
            if(!sCharMap.has(key)) {
                return false;
            }

            if (tCharMap.get(key) !== sCharMap.get(key)) {
                return false
            }
        }
        console.log(sCharMap)
        console.log(tCharMap)
        return true;
    }
}

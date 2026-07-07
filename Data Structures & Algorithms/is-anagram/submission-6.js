class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        /*
            Both string need to have same set of characters
            Count of each unique character should be same in
            both the strings
        */
        if (s.length != t.length) {
            return false
        }
        const sMap = new Map()
        const tMap = new Map()
    
        for(let i=0; i<s.length; i++) {
            if (sMap.has(s[i])) {
                let currentCount = sMap.get(s[i])
                sMap.set(s[i], currentCount + 1)
            } else {
                sMap.set(s[i], 1)
            }
        }

        for (let j=0; j<t.length; j++) {
            if (tMap.has(t[j])) {
                 let currentCount = tMap.get(t[j])
                 tMap.set(t[j], currentCount + 1)
            } else {
                tMap.set(t[j], 1)
            }
        }

        for (const [key, value] of sMap) {
            console.log(`key: ${key} value: ${value}`)
            if (!tMap.has(key)) {
                return false
            } else if (tMap.get(key) != value) {
                return false
            }
        }
        return true
        
    }
}

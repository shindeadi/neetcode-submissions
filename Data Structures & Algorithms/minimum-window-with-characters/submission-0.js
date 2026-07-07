class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        if (t.length == 0) {
            return 0
        }
        const tMap = new Map()
        const sMap = new Map()
        let answer = ""
        let have = 0
        let l = 0;

        for(let i=0; i<t.length; i++) {
            const charCount = (tMap.get(t[i]) || 0) + 1
            tMap.set(t[i], charCount)
        }
        console.log(tMap)
        let need = tMap.size

        for(let i=0; i<s.length; i++) {
            if (tMap.has(s[i])) {
                let charCount = (sMap.get(s[i]) || 0) + 1
                // if (!charCount) {
                //     charCount = 1
                //     have += 1
                // } else {
                //     charCount += 1
                // }
                // charCount += 1
                sMap.set(s[i], charCount)
                if (charCount == tMap.get(s[i])) {
                    console.log(`have ++ ${s[i]}`)
                    have += 1
                }
            }

            while (need == have) {
                console.log(`need == have ${need}`)
                const currentValidSubstr = s.substring(l, i+1)
                if (answer == "") {
                    answer = currentValidSubstr
                    console.log(`answer: ${answer}`)
                } else if (currentValidSubstr.length < answer.length) {
                    console.log(`answer: ${answer}`)
                    answer = currentValidSubstr
                }
                if(sMap.has(s[l])) {
                    let lCharCount = sMap.get(s[l])
                     lCharCount -= 1
                    if (lCharCount < tMap.get(s[l])) {
                        // sMap.delete(s[i])
                        have -= 1
                        sMap.set(s[l], lCharCount)
                        console.log(`have-- at index ${l}`)
                    } else {
                        sMap.set(s[l], lCharCount)
                        console.log(`lCharCount ${lCharCount}`)
                    }
                }
                l += 1
            }
        }
        return answer;
    }
}

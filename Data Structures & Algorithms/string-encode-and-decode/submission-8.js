class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     * Input: ["neet","code","love","you"]
     * sizes: [4, 4, 4, 3]
     * res= 4,4,4,3
     * res= 4,4,4,3#needcodeloveyou
     * sizes: [4,4,4,3]

     */
    encode(strs) {
        if(strs.length == 0) {
            return ""
        }
        let encodedStr = ""
        for(const str of strs) {
            encodedStr += str.length + ','
        }
        encodedStr += '#'
        for(const str of strs) {
            encodedStr += str
        }
        return encodedStr
        // return strs.join(UNIQUE_SEPARATOR)
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        if(str == "") {
            return []
        }
        let i=0, decoded = [];
        const sizes = []
        while(str[i] != '#') {
            let currentSize = 0, startInd = i;
            while(str[i] != ',') {
                i++;
            }
            currentSize = parseInt(str.substring(startInd, i+1))
            sizes.push(currentSize)
            i++;
        }
        console.log(`sizes is: ${sizes} i is: ${i}`)
        i++;
        for(const size of sizes) {
            console.log(`size is: ${size} i is: ${i}`)
            const currentStr = str.substring(i, i+size)
            decoded.push(currentStr)
            i += size
        }
        return decoded
    }
}

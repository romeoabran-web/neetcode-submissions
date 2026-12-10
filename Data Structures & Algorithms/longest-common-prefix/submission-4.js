class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        // empty null case
        if (strs.length === 0) return "";
        
        // i represents the length of prefix
        for (let i = 0; i < strs[0].length; i++) {
            // s is each string from the array
            // compare prefix to each word before increasing it
            for (let s of strs) {
                // check if prefix is equal to the word length or certain character
                if (i === s.length || s[i] != strs[0][i]) {
                    // cut off characters to match prefix
                    return s.slice(0, i); 
                }
            }
        }
        
        // if passes return entire starting word
        return strs[0];
    }
}
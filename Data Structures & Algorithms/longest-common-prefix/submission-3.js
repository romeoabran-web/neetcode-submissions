class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        if (strs.length === 0) return "";

        let base = strs[0];
        for (const str of strs) {
            while (!str.startsWith(base)) {
                base = base.slice(0, -1);
                if (base.length === 0) {
                    return "";
                }
            }
        }
        return base;
    }
}

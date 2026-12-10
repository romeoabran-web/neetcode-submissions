class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) {
            return false;
        }
        let s1 = [...s].sort().join('');
        let s2 = [...t].sort().join('');
        if (s1 === s2) {
            return true;
        }

        return false;
    }
}

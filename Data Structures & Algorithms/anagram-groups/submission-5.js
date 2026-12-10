// Time complexity: O(m² n log n)
// hash map keyed by sorted string?
// what is a hasp map
// calculate key, store at the key

class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    
    groupAnagrams(strs) {
        const result = {};
        
        for (let str of strs) {
            // create key of sorted string
            const temp = [...str].sort().join('');
            // check if value is undefined
            if (!result[temp]) {
                // creates new key that is empty (initialises)
                result[temp] = [];
            }
            //store value of string at that key
            result[temp].push(str);
        }

        return Object.values(result);
    }
}
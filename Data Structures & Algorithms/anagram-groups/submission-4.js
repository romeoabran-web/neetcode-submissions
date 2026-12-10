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
            const temp = [...str].sort().join('');
            if (!result[temp]) {
                result[temp] = [];
            }
            result[temp].push(str);
        }

        return Object.values(result);

        // grab one string from array of strings
        // sort by alphabetical order in temp variable
        // go to each object within overall array of objects
        // compare variable to SORTED first item of that array of strings
        // if match then add to array
        // if not make a new array of strings

    }
}
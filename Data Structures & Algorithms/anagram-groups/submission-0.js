class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const result = [];
        
        for (const str of strs) {
            if (result.size = 0) {
                result.push([str]);
            }

            let temp = [...str].sort().join('');
            let match = false;

            for (const sorted of result) {
                if ([...sorted[0]].sort().join('') === temp) {
                    match = true;
                    sorted.push(str);
                }
            }

            if (match === false) {
                result.push([str]);
            }
        }

        return result;
        // grab one string from array of strings
        // sort by alphabetical order in temp variable
        // go to each object within overall array of objects
        // compare variable to SORTED first item of that array of strings
        // if match then add to array
        // if not make a new array of strings

    }
}

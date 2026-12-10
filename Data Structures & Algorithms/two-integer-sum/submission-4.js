class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        // Make array
        const indices = {};
        
        for (let i = 0; i < nums.length; i++) {
            // Each number is an index. and each one gets a value equivalent to its order
            indices[nums[i]] = i;
        }

        for (let i = 0; i < nums.length; i++) {
            // Calc diff
            let diff = target - nums[i];
            // See if diff is stored or not
            if (indices[diff] !== undefined && indices[diff] !== i) {
                return [i, indices[diff]];
         
            }
        }

        return [];
    }
}

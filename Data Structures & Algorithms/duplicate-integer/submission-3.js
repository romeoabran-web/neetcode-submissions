class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        for (let n = 0; n < nums.length; n++) {
            let temp = [...nums].slice(n + 1);
            if (temp.includes(nums[n])) {
                return true;
            }
        }
        return false;
    }
}

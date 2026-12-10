class Solution {
    /**
     * @param {number[]}
     * @return {number[]}
     */

    // max heap solution
    // first element treat as a heap size of 1.

    heapify(nums, size) {
        for(let i = 0; i < size; i++) {
            this.fixUp(nums, i);
        }
    }

    sortArray(nums) {
        this.heapify(nums, nums.length);
        for (let i = nums.length - 1; i > 0; i--) {
            this.swap(nums, 0, i);
            this.fixDown(nums, 0, i);
        }
        return nums;
    }

    fixUp(nums, i) {
        while (i > 0 && nums[i] > nums[Math.floor((i - 1) / 2)]) {
            this.swap(nums, i, Math.floor((i - 1) / 2));
            i = Math.floor((i - 1) / 2);
        }
    }

    fixDown(nums, i, size) {
        while (2 * i + 1 < size) {
            let left = 2 * i + 1;
            let right = left + 1;
            let child = left;
            // check if right within heap
            // check if right is bigger than left
            if (right < size && nums[right] > nums[left]) {
                child = right;
            }
            // number bigger/than equal to child
            if (nums[i] >= nums[child]) break;
            this.swap(nums, i, child);
            i = child;
        }
    }

    swap(nums, child, parent) {
        let temp = nums[child];
        nums[child] = nums[parent];
        nums[parent] = temp;
        return;
    }

}
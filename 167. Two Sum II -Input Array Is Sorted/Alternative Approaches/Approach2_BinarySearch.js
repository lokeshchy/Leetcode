/**
 * Approach 2: Binary Search
 * 
 * Time Complexity: O(n log n) - For each of n elements, binary search takes O(log n)
 * Space Complexity: O(1) - Only uses constant extra space
 * 
 * @param {number[]} numbers - Sorted array of integers (1-indexed)
 * @param {number} target - Target sum to find
 * @return {number[]} - Array with two 1-indexed positions [index1, index2]
 * 
 * DESCRIPTION:
 * This approach uses binary search to find the complement for each element.
 * For each number at index i, we search for its complement (target - numbers[i])
 * in the remaining portion of the array (from i+1 to end) using binary search.
 * 
 * HOW IT WORKS:
 * 1. Iterate through the array
 * 2. For each number at index i, calculate complement = target - numbers[i]
 * 3. Use binary search to find complement in the subarray [i+1, end]
 * 4. If found, return the indices (both +1 for 1-indexing)
 * 
 * PROS:
 * - Uses constant extra space O(1)
 * - Leverages the sorted property with binary search
 * - Good for understanding binary search applications
 * 
 * CONS:
 * - Slower than two-pointer approach (O(n log n) vs O(n))
 * - More complex implementation
 * - Requires understanding of binary search algorithm
 * 
 * EXAMPLE:
 * numbers = [2, 7, 11, 15], target = 9
 * i=0: numbers[0]=2, complement=7, search in [7,11,15]
 *      Binary search: mid=1, numbers[1]=7, found! return [0+1, 1+1] = [1, 2]
 */
var twoSum = function(numbers, target) {
    // Iterate through each element in the array
    for (let i = 0; i < numbers.length; i++) {
        // Calculate the complement needed to reach the target
        // If numbers[i] + complement = target, then complement = target - numbers[i]
        const complement = target - numbers[i];
        
        // Binary search for the complement in the remaining array
        // We search from i+1 to avoid using the same element twice
        let left = i + 1;  // Start searching after current index
        let right = numbers.length - 1;  // Search until end of array
        
        // Binary search loop
        while (left <= right) {
            // Calculate middle index
            const mid = Math.floor((left + right) / 2);
            
            // Check if we found the complement
            if (numbers[mid] === complement) {
                // Found the pair! Return 1-indexed positions
                return [i + 1, mid + 1];  // Convert to 1-indexed
            } 
            // If middle element is less than complement, search right half
            else if (numbers[mid] < complement) {
                left = mid + 1;  // Move left pointer to right half
            } 
            // If middle element is greater than complement, search left half
            else {
                right = mid - 1;  // Move right pointer to left half
            }
        }
        // If complement not found for current number, continue to next iteration
    }
    
    // No solution found (shouldn't happen per problem constraints)
    return [];
};

/*
 * DETAILED EXPLANATION:
 * 
 * The Binary Search approach leverages the sorted property of the array.
 * For each element, we use binary search to efficiently find its complement
 * in the remaining portion of the array.
 * 
 * KEY INSIGHT:
 * Since the array is sorted, we can use binary search to find the complement
 * in O(log n) time instead of linear search which would take O(n) time.
 * 
 * STEP-BY-STEP WALKTHROUGH:
 * 
 * Example 1: numbers = [2, 7, 11, 15], target = 9
 * 
 * Iteration 1 (i=0):
 *   - Current number: numbers[0] = 2
 *   - Complement: 9 - 2 = 7
 *   - Search range: [7, 11, 15] (indices 1 to 3)
 *   - Binary search:
 *     * left=1, right=3, mid=2, numbers[2]=11
 *     * 11 > 7, so search left: right=1
 *     * left=1, right=1, mid=1, numbers[1]=7
 *     * Found! Return [0+1, 1+1] = [1, 2] ✓
 * 
 * Example 2: numbers = [1, 3, 4, 5, 7, 9], target = 12
 * 
 * Iteration 1 (i=0):
 *   - Current number: numbers[0] = 1
 *   - Complement: 12 - 1 = 11
 *   - Search range: [3, 4, 5, 7, 9] (indices 1 to 5)
 *   - Binary search:
 *     * left=1, right=5, mid=3, numbers[3]=5
 *     * 5 < 11, so search right: left=4
 *     * left=4, right=5, mid=4, numbers[4]=7
 *     * 7 < 11, so search right: left=5
 *     * left=5, right=5, mid=5, numbers[5]=9
 *     * 9 < 11, so search right: left=6
 *     * left=6 > right=5, not found, continue
 * 
 * Iteration 2 (i=1):
 *   - Current number: numbers[1] = 3
 *   - Complement: 12 - 3 = 9
 *   - Search range: [4, 5, 7, 9] (indices 2 to 5)
 *   - Binary search:
 *     * left=2, right=5, mid=3, numbers[3]=5
 *     * 5 < 9, so search right: left=4
 *     * left=4, right=5, mid=4, numbers[4]=7
 *     * 7 < 9, so search right: left=5
 *     * left=5, right=5, mid=5, numbers[5]=9
 *     * Found! Return [1+1, 5+1] = [2, 6] ✓
 * 
 * Example 3: numbers = [2, 3, 4, 5, 6], target = 8
 * 
 * Iteration 1 (i=0):
 *   - Current number: numbers[0] = 2
 *   - Complement: 8 - 2 = 6
 *   - Search range: [3, 4, 5, 6] (indices 1 to 4)
 *   - Binary search:
 *     * left=1, right=4, mid=2, numbers[2]=4
 *     * 4 < 6, so search right: left=3
 *     * left=3, right=4, mid=3, numbers[3]=5
 *     * 5 < 6, so search right: left=4
 *     * left=4, right=4, mid=4, numbers[4]=6
 *     * Found! Return [0+1, 4+1] = [1, 5] ✓
 * 
 * Example 4: numbers = [1, 2, 3, 4, 5, 6, 7], target = 9
 * 
 * Iteration 1 (i=0):
 *   - Current number: numbers[0] = 1
 *   - Complement: 9 - 1 = 8
 *   - Search range: [2, 3, 4, 5, 6, 7] (indices 1 to 6)
 *   - Binary search:
 *     * left=1, right=6, mid=3, numbers[3]=4
 *     * 4 < 8, so search right: left=4
 *     * left=4, right=6, mid=5, numbers[5]=6
 *     * 6 < 8, so search right: left=6
 *     * left=6, right=6, mid=6, numbers[6]=7
 *     * 7 < 8, so search right: left=7
 *     * left=7 > right=6, not found, continue
 * 
 * Iteration 2 (i=1):
 *   - Current number: numbers[1] = 2
 *   - Complement: 9 - 2 = 7
 *   - Search range: [3, 4, 5, 6, 7] (indices 2 to 6)
 *   - Binary search:
 *     * left=2, right=6, mid=4, numbers[4]=5
 *     * 5 < 7, so search right: left=5
 *     * left=5, right=6, mid=5, numbers[5]=6
 *     * 6 < 7, so search right: left=6
 *     * left=6, right=6, mid=6, numbers[6]=7
 *     * Found! Return [1+1, 6+1] = [2, 7] ✓
 * 
 * Example 5: numbers = [-5, -3, 0, 2, 4, 7], target = 1
 * 
 * Iteration 1 (i=0):
 *   - Current number: numbers[0] = -5
 *   - Complement: 1 - (-5) = 6
 *   - Search range: [-3, 0, 2, 4, 7] (indices 1 to 5)
 *   - Binary search:
 *     * left=1, right=5, mid=3, numbers[3]=2
 *     * 2 < 6, so search right: left=4
 *     * left=4, right=5, mid=4, numbers[4]=4
 *     * 4 < 6, so search right: left=5
 *     * left=5, right=5, mid=5, numbers[5]=7
 *     * 7 > 6, so search left: right=4
 *     * left=5 > right=4, not found, continue
 * 
 * Iteration 2 (i=1):
 *   - Current number: numbers[1] = -3
 *   - Complement: 1 - (-3) = 4
 *   - Search range: [0, 2, 4, 7] (indices 2 to 5)
 *   - Binary search:
 *     * left=2, right=5, mid=3, numbers[3]=2
 *     * 2 < 4, so search right: left=4
 *     * left=4, right=5, mid=4, numbers[4]=4
 *     * Found! Return [1+1, 4+1] = [2, 5] ✓
 * 
 * WHY BINARY SEARCH WORKS:
 * - The array is sorted in non-decreasing order
 * - Binary search eliminates half of the search space with each comparison
 * - This reduces the search time from O(n) to O(log n) per element
 * 
 * TIME COMPLEXITY BREAKDOWN:
 * - Outer loop: O(n) iterations
 * - Binary search per iteration: O(log n)
 * - Total: O(n) × O(log n) = O(n log n)
 * 
 * SPACE COMPLEXITY:
 * - Only uses a few variables (left, right, mid, complement)
 * - No additional data structures
 * - O(1) constant space
 * 
 * WHEN TO USE:
 * - When you need constant space but can accept O(n log n) time
 * - Good for educational purposes to understand binary search
 * - Not optimal for this problem (two-pointer is better)
 */

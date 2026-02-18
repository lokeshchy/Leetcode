/**
 * Approach 3: Two Pointers (Optimal Solution)
 * 
 * Time Complexity: O(n) - Single pass through the array
 * Space Complexity: O(1) - Only uses constant extra space
 * 
 * @param {number[]} numbers - Sorted array of integers (1-indexed)
 * @param {number} target - Target sum to find
 * @return {number[]} - Array with two 1-indexed positions [index1, index2]
 * 
 * DESCRIPTION:
 * This is the optimal approach that leverages the sorted property of the array.
 * We use two pointers starting from both ends and move them based on the sum
 * compared to the target. This eliminates the need for extra space while
 * maintaining O(n) time complexity.
 * 
 * HOW IT WORKS:
 * 1. Initialize two pointers: left at start (0), right at end (length-1)
 * 2. Calculate sum = numbers[left] + numbers[right]
 * 3. If sum equals target, return the 1-indexed positions
 * 4. If sum < target, move left pointer right (need larger sum)
 * 5. If sum > target, move right pointer left (need smaller sum)
 * 6. Repeat until pointers meet or solution is found
 * 
 * PROS:
 * - Optimal time complexity O(n)
 * - Optimal space complexity O(1)
 * - Simple and elegant code
 * - Leverages sorted property efficiently
 * - Meets the constant space constraint
 * 
 * CONS:
 * - Only works for sorted arrays
 * 
 * EXAMPLE:
 * numbers = [2, 7, 11, 15], target = 9
 * left=0, right=3: sum=2+15=17 > 9, right--
 * left=0, right=2: sum=2+11=13 > 9, right--
 * left=0, right=1: sum=2+7=9 = 9, found! return [0+1, 1+1] = [1, 2]
 */
var twoSum = function(numbers, target) {
    // Initialize two pointers at both ends of the array
    let left = 0;  // Start from the beginning (smallest values)
    let right = numbers.length - 1;  // Start from the end (largest values)
    
    // Continue until pointers meet
    while (left < right) {
        // Calculate the sum of elements at both pointers
        const sum = numbers[left] + numbers[right];
        
        // Check if we found the target sum
        if (sum === target) {
            // Found the pair! Return 1-indexed positions
            return [left + 1, right + 1];  // Convert to 1-indexed
        } 
        // If sum is less than target, we need a larger sum
        // Since array is sorted, moving left pointer right increases the sum
        else if (sum < target) {
            left++;  // Move left pointer to the right (larger number)
        } 
        // If sum is greater than target, we need a smaller sum
        // Since array is sorted, moving right pointer left decreases the sum
        else {
            right--;  // Move right pointer to the left (smaller number)
        }
    }
    
    // No solution found (shouldn't happen per problem constraints)
    return [];
};

/*
 * DETAILED EXPLANATION:
 * 
 * The Two Pointers approach is the optimal solution for this problem.
 * It takes full advantage of the sorted array property to find the solution
 * in a single pass with constant space.
 * 
 * KEY INSIGHT:
 * Since the array is sorted:
 * - Moving the left pointer right increases the sum (we get a larger number)
 * - Moving the right pointer left decreases the sum (we get a smaller number)
 * This allows us to efficiently narrow down to the solution.
 * 
 * STEP-BY-STEP WALKTHROUGH:
 * 
 * Example 1: numbers = [2, 7, 11, 15], target = 9
 * 
 * Step 1: left=0, right=3
 *   - numbers[0]=2, numbers[3]=15
 *   - sum = 2 + 15 = 17
 *   - 17 > 9, so we need a smaller sum → right--
 * 
 * Step 2: left=0, right=2
 *   - numbers[0]=2, numbers[2]=11
 *   - sum = 2 + 11 = 13
 *   - 13 > 9, so we need a smaller sum → right--
 * 
 * Step 3: left=0, right=1
 *   - numbers[0]=2, numbers[1]=7
 *   - sum = 2 + 7 = 9
 *   - 9 = 9, found! Return [0+1, 1+1] = [1, 2] ✓
 * 
 * Example 2: numbers = [1, 3, 4, 5, 7, 9], target = 12
 * 
 * Step 1: left=0, right=5
 *   - numbers[0]=1, numbers[5]=9
 *   - sum = 1 + 9 = 10
 *   - 10 < 12, so we need a larger sum → left++
 * 
 * Step 2: left=1, right=5
 *   - numbers[1]=3, numbers[5]=9
 *   - sum = 3 + 9 = 12
 *   - 12 = 12, found! Return [1+1, 5+1] = [2, 6] ✓
 * 
 * Example 3: numbers = [2, 3, 4, 5, 6], target = 8
 * 
 * Step 1: left=0, right=4
 *   - numbers[0]=2, numbers[4]=6
 *   - sum = 2 + 6 = 8
 *   - 8 = 8, found! Return [0+1, 4+1] = [1, 5] ✓
 * 
 * Example 4: numbers = [1, 2, 3, 4, 5, 6, 7], target = 9
 * 
 * Step 1: left=0, right=6
 *   - numbers[0]=1, numbers[6]=7
 *   - sum = 1 + 7 = 8
 *   - 8 < 9, so we need a larger sum → left++
 * 
 * Step 2: left=1, right=6
 *   - numbers[1]=2, numbers[6]=7
 *   - sum = 2 + 7 = 9
 *   - 9 = 9, found! Return [1+1, 6+1] = [2, 7] ✓
 * 
 * Example 5: numbers = [2, 3, 4, 5, 6, 7, 8], target = 11
 * 
 * Step 1: left=0, right=6
 *   - numbers[0]=2, numbers[6]=8
 *   - sum = 2 + 8 = 10
 *   - 10 < 11, so we need a larger sum → left++
 * 
 * Step 2: left=1, right=6
 *   - numbers[1]=3, numbers[6]=8
 *   - sum = 3 + 8 = 11
 *   - 11 = 11, found! Return [1+1, 6+1] = [2, 7] ✓
 * 
 * Example 6: numbers = [-5, -3, 0, 2, 4, 7], target = 1
 * 
 * Step 1: left=0, right=5
 *   - numbers[0]=-5, numbers[5]=7
 *   - sum = -5 + 7 = 2
 *   - 2 > 1, so we need a smaller sum → right--
 * 
 * Step 2: left=0, right=4
 *   - numbers[0]=-5, numbers[4]=4
 *   - sum = -5 + 4 = -1
 *   - -1 < 1, so we need a larger sum → left++
 * 
 * Step 3: left=1, right=4
 *   - numbers[1]=-3, numbers[4]=4
 *   - sum = -3 + 4 = 1
 *   - 1 = 1, found! Return [1+1, 4+1] = [2, 5] ✓
 * 
 * Example 7: numbers = [1, 2, 3, 4, 5], target = 7
 * 
 * Step 1: left=0, right=4
 *   - numbers[0]=1, numbers[4]=5
 *   - sum = 1 + 5 = 6
 *   - 6 < 7, so we need a larger sum → left++
 * 
 * Step 2: left=1, right=4
 *   - numbers[1]=2, numbers[4]=5
 *   - sum = 2 + 5 = 7
 *   - 7 = 7, found! Return [1+1, 4+1] = [2, 5] ✓
 * 
 * Example 8: numbers = [3, 5, 7, 9, 11, 13], target = 16
 * 
 * Step 1: left=0, right=5
 *   - numbers[0]=3, numbers[5]=13
 *   - sum = 3 + 13 = 16
 *   - 16 = 16, found! Return [0+1, 5+1] = [1, 6] ✓
 * 
 * WHY IT WORKS - PROOF BY CONTRADICTION:
 * 
 * Suppose we have numbers[i] + numbers[j] = target, but our algorithm
 * doesn't find it. This means:
 * 
 * 1. At some point, we must have skipped over one of the indices
 * 2. If we skipped i (moved left past i), then:
 *    - We had sum = numbers[k] + numbers[j] > target (where k < i)
 *    - But numbers[i] > numbers[k] (sorted), so numbers[i] + numbers[j] > target
 *    - Contradiction! numbers[i] + numbers[j] should equal target
 * 
 * 3. If we skipped j (moved right past j), then:
 *    - We had sum = numbers[i] + numbers[k] < target (where k > j)
 *    - But numbers[j] < numbers[k] (sorted), so numbers[i] + numbers[j] < target
 *    - Contradiction! numbers[i] + numbers[j] should equal target
 * 
 * Therefore, the algorithm must find the solution.
 * 
 * TIME COMPLEXITY:
 * - In the worst case, we check each element at most once
 * - Each pointer moves at most n positions
 * - Total operations: O(n)
 * 
 * SPACE COMPLEXITY:
 * - Only uses two pointer variables (left, right)
 * - One variable for sum calculation
 * - Total: O(1) constant space
 * 
 * WHY IT'S OPTIMAL:
 * - Time: O(n) is the best possible (must check at least n-1 elements in worst case)
 * - Space: O(1) meets the problem's constant space constraint
 * - Single pass: No redundant checks or backtracking needed
 * 
 * COMPARISON WITH OTHER APPROACHES:
 * - vs Hash Map: Same O(n) time, but O(1) space vs O(n) space
 * - vs Binary Search: O(n) time vs O(n log n) time, both O(1) space
 * - Winner: Two Pointers is optimal in both time and space!
 */

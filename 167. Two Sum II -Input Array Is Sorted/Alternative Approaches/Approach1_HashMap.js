/**
 * Approach 1: Hash Map
 * 
 * Time Complexity: O(n) - Single pass through the array
 * Space Complexity: O(n) - Hash map stores up to n elements
 * 
 * @param {number[]} numbers - Sorted array of integers (1-indexed)
 * @param {number} target - Target sum to find
 * @return {number[]} - Array with two 1-indexed positions [index1, index2]
 * 
 * DESCRIPTION:
 * This approach uses a hash map to store numbers we've seen along with their indices.
 * For each number, we calculate its complement (target - current number) and check
 * if we've already seen it in the hash map. If found, we return the indices.
 * 
 * HOW IT WORKS:
 * 1. Iterate through the array once
 * 2. For each number, calculate complement = target - numbers[i]
 * 3. Check if complement exists in hash map
 * 4. If found, return the stored index and current index (both +1 for 1-indexing)
 * 5. Otherwise, store current number and its index in the hash map
 * 
 * PROS:
 * - Works for both sorted and unsorted arrays
 * - Single pass through the array
 * - Easy to understand and implement
 * 
 * CONS:
 * - Requires O(n) extra space (violates constant space constraint)
 * - Doesn't leverage the sorted property of the array
 * 
 * EXAMPLE:
 * numbers = [2, 7, 11, 15], target = 9
 * i=0: numbers[0]=2, complement=7, map={}, store 2:0
 * i=1: numbers[1]=7, complement=2, map={2:0}, found! return [0+1, 1+1] = [1, 2]
 */
var twoSum = function(numbers, target) {
    // Create a hash map to store numbers and their indices
    const map = new Map();
    
    // Iterate through the array once
    for (let i = 0; i < numbers.length; i++) {
        // Calculate the complement needed to reach the target
        // If numbers[i] + complement = target, then complement = target - numbers[i]
        const complement = target - numbers[i];
        
        // Check if we've already seen the complement in previous iterations
        if (map.has(complement)) {
            // Found the pair! Return 1-indexed positions
            // map.get(complement) is the index where we saw the complement
            // i is the current index
            return [map.get(complement) + 1, i + 1];  // Convert to 1-indexed
        }
        
        // Store current number and its index for future lookups
        // We store it after checking to ensure we don't use the same element twice
        map.set(numbers[i], i);
    }
    
    // No solution found (shouldn't happen per problem constraints)
    return [];
};

/*
 * DETAILED EXPLANATION:
 * 
 * The Hash Map approach is similar to the classic Two Sum problem solution.
 * It works by maintaining a map of numbers we've encountered so far.
 * 
 * KEY INSIGHT:
 * Instead of checking all previous numbers for each current number (O(n²)),
 * we use a hash map for O(1) lookup time, reducing overall complexity to O(n).
 * 
 * STEP-BY-STEP WALKTHROUGH:
 * 
 * Example 1: numbers = [2, 7, 11, 15], target = 9
 * 
 * Iteration 1 (i=0):
 *   - Current number: numbers[0] = 2
 *   - Complement: 9 - 2 = 7
 *   - Check map: {} (empty, 7 not found)
 *   - Store: map = {2: 0}
 * 
 * Iteration 2 (i=1):
 *   - Current number: numbers[1] = 7
 *   - Complement: 9 - 7 = 2
 *   - Check map: {2: 0} (found 2 at index 0!)
 *   - Return: [0+1, 1+1] = [1, 2] ✓
 * 
 * Example 2: numbers = [1, 3, 4, 5, 7, 9], target = 12
 * 
 * Iteration 1 (i=0):
 *   - Current number: numbers[0] = 1
 *   - Complement: 12 - 1 = 11
 *   - Check map: {} (empty, 11 not found)
 *   - Store: map = {1: 0}
 * 
 * Iteration 2 (i=1):
 *   - Current number: numbers[1] = 3
 *   - Complement: 12 - 3 = 9
 *   - Check map: {1: 0} (9 not found)
 *   - Store: map = {1: 0, 3: 1}
 * 
 * Iteration 3 (i=2):
 *   - Current number: numbers[2] = 4
 *   - Complement: 12 - 4 = 8
 *   - Check map: {1: 0, 3: 1} (8 not found)
 *   - Store: map = {1: 0, 3: 1, 4: 2}
 * 
 * Iteration 4 (i=3):
 *   - Current number: numbers[3] = 5
 *   - Complement: 12 - 5 = 7
 *   - Check map: {1: 0, 3: 1, 4: 2} (7 not found)
 *   - Store: map = {1: 0, 3: 1, 4: 2, 5: 3}
 * 
 * Iteration 5 (i=4):
 *   - Current number: numbers[4] = 7
 *   - Complement: 12 - 7 = 5
 *   - Check map: {1: 0, 3: 1, 4: 2, 5: 3} (found 5 at index 3!)
 *   - Return: [3+1, 4+1] = [4, 5] ✓
 * 
 * Example 3: numbers = [2, 3, 4, 5, 6], target = 8
 * 
 * Iteration 1 (i=0):
 *   - Current number: numbers[0] = 2
 *   - Complement: 8 - 2 = 6
 *   - Check map: {} (empty, 6 not found)
 *   - Store: map = {2: 0}
 * 
 * Iteration 2 (i=1):
 *   - Current number: numbers[1] = 3
 *   - Complement: 8 - 3 = 5
 *   - Check map: {2: 0} (5 not found)
 *   - Store: map = {2: 0, 3: 1}
 * 
 * Iteration 3 (i=2):
 *   - Current number: numbers[2] = 4
 *   - Complement: 8 - 4 = 4
 *   - Check map: {2: 0, 3: 1} (4 not found)
 *   - Store: map = {2: 0, 3: 1, 4: 2}
 * 
 * Iteration 4 (i=3):
 *   - Current number: numbers[3] = 5
 *   - Complement: 8 - 5 = 3
 *   - Check map: {2: 0, 3: 1, 4: 2} (found 3 at index 1!)
 *   - Return: [1+1, 3+1] = [2, 4] ✓
 * 
 * Example 4: numbers = [-5, -3, 0, 2, 4, 7], target = 1
 * 
 * Iteration 1 (i=0):
 *   - Current number: numbers[0] = -5
 *   - Complement: 1 - (-5) = 6
 *   - Check map: {} (empty, 6 not found)
 *   - Store: map = {-5: 0}
 * 
 * Iteration 2 (i=1):
 *   - Current number: numbers[1] = -3
 *   - Complement: 1 - (-3) = 4
 *   - Check map: {-5: 0} (4 not found)
 *   - Store: map = {-5: 0, -3: 1}
 * 
 * Iteration 3 (i=2):
 *   - Current number: numbers[2] = 0
 *   - Complement: 1 - 0 = 1
 *   - Check map: {-5: 0, -3: 1} (1 not found)
 *   - Store: map = {-5: 0, -3: 1, 0: 2}
 * 
 * Iteration 4 (i=3):
 *   - Current number: numbers[3] = 2
 *   - Complement: 1 - 2 = -1
 *   - Check map: {-5: 0, -3: 1, 0: 2} (-1 not found)
 *   - Store: map = {-5: 0, -3: 1, 0: 2, 2: 3}
 * 
 * Iteration 5 (i=4):
 *   - Current number: numbers[4] = 4
 *   - Complement: 1 - 4 = -3
 *   - Check map: {-5: 0, -3: 1, 0: 2, 2: 3} (found -3 at index 1!)
 *   - Return: [1+1, 4+1] = [2, 5] ✓
 * 
 * WHY IT WORKS:
 * - For any number at index i, if its complement exists at index j (where j < i),
 *   we would have stored it in the map during iteration j
 * - When we encounter the complement in the map, we know we've found the pair
 * - The order doesn't matter because we check before storing, ensuring we don't
 *   use the same element twice
 * 
 * SPACE COMPLEXITY NOTE:
 * In the worst case, we might store all n elements in the map before finding
 * the solution, leading to O(n) space complexity. This violates the problem's
 * constraint of using only constant extra space, but it's a valid approach
 * for understanding the problem and works well for unsorted arrays.
 */

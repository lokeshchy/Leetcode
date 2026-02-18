# Solution: Two Sum II - Input Array Is Sorted

## Problem Overview

Given a **1-indexed** sorted array of integers `numbers` and a `target` value, we need to find two distinct numbers that add up to the target. The key constraints are:

- The array is already sorted in non-decreasing order
- We must return 1-indexed positions (not 0-indexed)
- Solution must use only constant extra space
- There is exactly one solution

---

## Approach: Two Pointers

The solution uses a **two-pointer technique** that leverages the sorted nature of the array. This approach:

1. Uses two pointers starting from both ends of the array
2. Compares the sum of elements at both pointers with the target
3. Moves pointers based on whether the sum is less than, greater than, or equal to the target
4. Returns the 1-indexed positions when the target sum is found

---

## Algorithm Explanation

### Step-by-Step Process:

1. **Initialize pointers**: 
   - `left` starts at index 0 (beginning)
   - `right` starts at index `numbers.length - 1` (end)

2. **Iterate while pointers haven't crossed**:
   - Calculate `sum = numbers[left] + numbers[right]`
   - If `sum === target`: Return `[left + 1, right + 1]` (1-indexed)
   - If `sum < target`: Increment `left` (need a larger sum)
   - If `sum > target`: Decrement `right` (need a smaller sum)

3. **Why this works**:
   - Since the array is sorted, moving `left` right increases the sum
   - Moving `right` left decreases the sum
   - This allows us to efficiently narrow down to the solution

### Key Insight:

The sorted property allows us to use the two-pointer technique. If the sum is too small, we need a larger number (move left pointer right). If the sum is too large, we need a smaller number (move right pointer left). This eliminates the need for a hash map or nested loops.

---

## Code Walkthrough

```javascript
/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(numbers, target) {
    // Step 1: Initialize two pointers
    let left = 0;
    let right = numbers.length - 1;
    
    // Step 2: Search for the target sum
    while (left < right) {
        // Calculate current sum
        const sum = numbers[left] + numbers[right];
        
        // Found the target sum
        if (sum === target) {
            return [left + 1, right + 1];  // Return 1-indexed positions
        }
        // Sum is too small, need larger number
        else if (sum < target) {
            left++;  // Move left pointer right
        }
        // Sum is too large, need smaller number
        else {
            right--;  // Move right pointer left
        }
    }
};
```

---

## Example Walkthrough

### Example 1: `numbers = [2,7,11,15]`, `target = 9`

| Step | left | right | numbers[left] | numbers[right] | sum | Action |
|------|------|-------|---------------|----------------|-----|--------|
| 1 | 0 | 3 | 2 | 15 | 17 | sum > target, right-- |
| 2 | 0 | 2 | 2 | 11 | 13 | sum > target, right-- |
| 3 | 0 | 1 | 2 | 7 | 9 | **Found!** → `[1, 2]` |

**Result:** `[1, 2]` ✓

### Example 2: `numbers = [2,3,4]`, `target = 6`

| Step | left | right | numbers[left] | numbers[right] | sum | Action |
|------|------|-------|---------------|----------------|-----|--------|
| 1 | 0 | 2 | 2 | 4 | 6 | **Found!** → `[1, 3]` |

**Result:** `[1, 3]` ✓

### Example 3: `numbers = [-1,0]`, `target = -1`

| Step | left | right | numbers[left] | numbers[right] | sum | Action |
|------|------|-------|---------------|----------------|-----|--------|
| 1 | 0 | 1 | -1 | 0 | -1 | **Found!** → `[1, 2]` |

**Result:** `[1, 2]` ✓

---

## Complexity Analysis

### Time Complexity: **O(n)**
- We iterate through the array at most once
- Each element is visited at most once by each pointer
- In the worst case, we check all elements once
- Overall: O(n) where n is the length of the array

### Space Complexity: **O(1)**
- We only use a constant amount of extra space:
  - Two pointer variables (`left`, `right`)
  - One variable for the sum calculation
- No additional data structures are created
- This satisfies the constraint of using only constant extra space

---

## Alternative Approaches

### Approach 1: Hash Map

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

This approach uses a hash map to store seen numbers and their indices, similar to the classic Two Sum problem.

**Implementation:**
```javascript
/**
 * Approach 1: Hash Map
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(numbers, target) {
    const map = new Map();
    
    for (let i = 0; i < numbers.length; i++) {
        const complement = target - numbers[i];
        
        if (map.has(complement)) {
            return [map.get(complement) + 1, i + 1];  // 1-indexed
        }
        
        map.set(numbers[i], i);
    }
    
    return [];
};
```

**Pros:**
- Works for unsorted arrays too
- Single pass through the array
- Easy to understand

**Cons:**
- Requires O(n) extra space (violates the constant space constraint)
- Doesn't leverage the sorted property of the array

**File:** `Alternative Approaches/Approach1_HashMap.js`

---

### Approach 2: Binary Search

**Time Complexity:** O(n log n)  
**Space Complexity:** O(1)

For each element, use binary search to find its complement.

**Implementation:**
```javascript
/**
 * Approach 2: Binary Search
 * 
 * Time Complexity: O(n log n)
 * Space Complexity: O(1)
 * 
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(numbers, target) {
    for (let i = 0; i < numbers.length; i++) {
        const complement = target - numbers[i];
        let left = i + 1;
        let right = numbers.length - 1;
        
        // Binary search for complement
        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            
            if (numbers[mid] === complement) {
                return [i + 1, mid + 1];  // 1-indexed
            } else if (numbers[mid] < complement) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    
    return [];
};
```

**Pros:**
- Uses constant extra space
- Leverages sorted property with binary search
- Good for understanding binary search applications

**Cons:**
- Slower than two-pointer approach (O(n log n) vs O(n))
- More complex implementation

**File:** `Alternative Approaches/Approach2_BinarySearch.js`

---

### Approach 3: Two Pointers (Optimal Solution)

**Time Complexity:** O(n)  
**Space Complexity:** O(1) ✓ **Best solution**

This is the optimal approach that leverages the sorted array property.

**Implementation:**
```javascript
/**
 * Approach 3: Two Pointers (Optimal)
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(numbers, target) {
    let left = 0;
    let right = numbers.length - 1;
    
    while (left < right) {
        const sum = numbers[left] + numbers[right];
        
        if (sum === target) {
            return [left + 1, right + 1];  // 1-indexed
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }
    
    return [];
};
```

**Pros:**
- Optimal time complexity O(n)
- Optimal space complexity O(1)
- Simple and elegant code
- Leverages sorted property efficiently

**Cons:**
- Only works for sorted arrays

**File:** `Alternative Approaches/Approach3_TwoPointers.js`

---

## Approach Comparison

| Approach | Time Complexity | Space Complexity | Code Complexity | Best For |
|----------|----------------|------------------|-----------------|----------|
| Hash Map | O(n) | O(n) | Low | Unsorted arrays |
| Binary Search | O(n log n) | O(1) | Medium | Educational purposes |
| Two Pointers | O(n) ✓ | O(1) ✓ | Low | Sorted arrays (optimal) |

---

## Key Takeaways

1. **Two-pointer technique** is optimal for sorted arrays
2. **Sorted property** allows us to eliminate half the search space with each comparison
3. **Constant space** requirement is satisfied by the two-pointer approach
4. **1-indexed return** requires adding 1 to 0-indexed positions
5. The solution handles edge cases like negative numbers and duplicate values correctly

---

## Edge Cases Handled

- ✅ Array with two elements: Works correctly
- ✅ Negative numbers: Handled correctly (e.g., `[-1, 0]` with target `-1`)
- ✅ Large numbers: Works within constraint limits
- ✅ Duplicate values: Handled correctly (pointers won't overlap due to `left < right`)
- ✅ Target at array boundaries: Works correctly

---

## Why Two Pointers Works

The two-pointer technique works because:

1. **Sorted array property**: Since the array is sorted, we know:
   - Moving `left` right increases the sum
   - Moving `right` left decreases the sum

2. **Greedy approach**: At each step, we make the optimal move:
   - If sum is too small → increase it by moving left pointer right
   - If sum is too large → decrease it by moving right pointer left

3. **No backtracking needed**: We never need to reconsider previous positions because:
   - If `numbers[left] + numbers[right] < target`, then `numbers[left] + numbers[any index < right]` will also be less than target
   - If `numbers[left] + numbers[right] > target`, then `numbers[any index > left] + numbers[right]` will also be greater than target

This guarantees we find the solution in a single pass.

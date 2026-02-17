# Solution: Valid Palindrome

## Problem Overview

Given a string `s`, we need to determine if it is a palindrome after:
- Converting all uppercase letters to lowercase
- Removing all non-alphanumeric characters (keeping only letters and numbers)

A palindrome reads the same forward and backward.

---

## Approach: Two Pointers

The solution uses a **two-pointer technique** to efficiently check if the string is a palindrome without creating a new filtered string. This approach:

1. Uses two pointers starting from both ends of the string
2. Skips non-alphanumeric characters by moving pointers inward
3. Compares characters at both pointers after converting to lowercase
4. Returns `false` if any mismatch is found, `true` if all comparisons pass

---

## Algorithm Explanation

### Step-by-Step Process:

1. **Convert to lowercase**: Convert the entire string to lowercase to handle case-insensitive comparison
2. **Initialize pointers**: 
   - `front` starts at index 0 (beginning)
   - `back` starts at index `s.length - 1` (end)
3. **Iterate while pointers haven't met**:
   - Skip non-alphanumeric characters at `front` by incrementing it
   - Skip non-alphanumeric characters at `back` by decrementing it
   - Compare characters at both pointers
   - If they don't match, return `false`
   - Move both pointers inward
4. **Return true**: If all comparisons passed, the string is a palindrome

### Key Insight:

Instead of filtering the string first (which would require O(n) extra space), we process characters on-the-fly by skipping non-alphanumeric characters during the comparison phase.

---

## Code Walkthrough

```javascript
var isPalindrome = function(s) {
    // Step 1: Convert entire string to lowercase
    s = s.toLowerCase();
    
    // Step 2: Define allowed characters (alphanumeric only)
    let allowed = "abcdefghijklmnopqrstuvwxyz0123456789";
    
    // Step 3: Initialize two pointers
    let front = 0;
    let back = s.length - 1;
    
    // Step 4: Compare characters from both ends
    while (front < back) {
        // Skip non-alphanumeric characters from the front
        if (!allowed.includes(s[front])) {
            front++;
            continue;
        }
        
        // Skip non-alphanumeric characters from the back
        if (!allowed.includes(s[back])) {
            back--;
            continue;
        }
        
        // Compare characters at both pointers
        if (s[front] !== s[back]) {
            return false;  // Not a palindrome
        }
        
        // Move both pointers inward
        front++;
        back--;
    }
    
    // All comparisons passed
    return true;
};
```

---

## Example Walkthrough

### Example 1: `"A man, a plan, a canal: Panama"`

After converting to lowercase: `"a man, a plan, a canal: panama"`

| Step | front | back | s[front] | s[back] | Action |
|------|-------|------|----------|---------|--------|
| 1 | 0 | 30 | 'a' | 'a' | Match, move both |
| 2 | 1 | 29 | ' ' | 'a' | Skip ' ', front++ |
| 3 | 2 | 29 | 'm' | 'a' | Match, move both |
| 4 | 3 | 28 | 'a' | 'm' | Match, move both |
| 5 | 4 | 27 | 'n' | 'a' | Match, move both |
| ... | ... | ... | ... | ... | ... |
| Final | - | - | - | - | All matched → `true` |

Filtered string: `"amanaplanacanalpanama"` ✓ Palindrome

### Example 2: `"race a car"`

After converting to lowercase: `"race a car"`

| Step | front | back | s[front] | s[back] | Action |
|------|-------|------|----------|---------|--------|
| 1 | 0 | 8 | 'r' | 'r' | Match, move both |
| 2 | 1 | 7 | 'a' | 'a' | Match, move both |
| 3 | 2 | 6 | 'c' | 'c' | Match, move both |
| 4 | 3 | 5 | 'e' | ' ' | Skip ' ', back-- |
| 5 | 3 | 4 | 'e' | 'a' | **Mismatch!** → `false` |

Filtered string: `"raceacar"` ✗ Not a palindrome

---

## Complexity Analysis

### Time Complexity: **O(n)**
- We iterate through the string at most once
- Each character is visited at most once by each pointer
- `includes()` check is O(1) for a fixed-size string of 36 characters
- Overall: O(n) where n is the length of the string

### Space Complexity: **O(1)**
- We only use a constant amount of extra space:
  - Two pointer variables (`front`, `back`)
  - One string variable for allowed characters (fixed size)
  - The input string is modified in-place (lowercase conversion)
- No additional data structures are created

---

## Alternative Approaches

### Approach 1: Filter then Compare

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

This approach first filters the string to keep only alphanumeric characters, then checks if the filtered string equals its reverse.

**Implementation:**
```javascript
/**
 * Approach 1: Filter then Compare
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    // Step 1: Filter the string to keep only alphanumeric characters
    // Convert to lowercase and remove non-alphanumeric characters
    let filtered = s
        .toLowerCase()
        .split('')
        .filter(char => {
            return (char >= 'a' && char <= 'z') || (char >= '0' && char <= '9');
        })
        .join('');
    
    // Step 2: Check if the filtered string is a palindrome
    // Compare the filtered string with its reverse
    let reversed = filtered.split('').reverse().join('');
    
    return filtered === reversed;
};
```

**Pros:**
- Simple and easy to understand
- Clean separation of filtering and comparison logic

**Cons:**
- Requires O(n) extra space for the filtered string
- Multiple passes through the string (filtering + reversing)

**File:** `Solutions/Approach1_FilterThenCompare.js`

---

### Approach 2: Regular Expression

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

Similar to Approach 1, but uses regular expressions for more concise filtering.

**Implementation:**
```javascript
/**
 * Approach 2: Regular Expression
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    // Step 1: Use regex to remove all non-alphanumeric characters
    // Convert to lowercase and replace non-alphanumeric with empty string
    let filtered = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    // Step 2: Check if the filtered string is a palindrome
    // Compare the filtered string with its reverse
    let reversed = filtered.split('').reverse().join('');
    
    return filtered === reversed;
};
```

**Pros:**
- Very concise code
- Leverages built-in regex functionality
- Easy to read and maintain

**Cons:**
- Still requires O(n) extra space
- Regex operations can be slightly slower than manual filtering

**File:** `Solutions/Approach2_RegularExpression.js`

---

### Approach 3: Two Pointers (Optimal Solution)

**Time Complexity:** O(n)  
**Space Complexity:** O(1) ✓ **Best space complexity**

This is the optimal approach that processes characters on-the-fly without creating additional strings.

**Implementation:**
```javascript
/**
 * Approach 3: Two Pointers (Optimal Space)
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    // Step 1: Convert entire string to lowercase
    s = s.toLowerCase();
    
    // Step 2: Define allowed characters (alphanumeric only)
    let allowed = "abcdefghijklmnopqrstuvwxyz0123456789";
    
    // Step 3: Initialize two pointers
    let front = 0;
    let back = s.length - 1;
    
    // Step 4: Compare characters from both ends
    while (front < back) {
        // Skip non-alphanumeric characters from the front
        if (!allowed.includes(s[front])) {
            front++;
            continue;
        }
        
        // Skip non-alphanumeric characters from the back
        if (!allowed.includes(s[back])) {
            back--;
            continue;
        }
        
        // Compare characters at both pointers
        if (s[front] !== s[back]) {
            return false;  // Not a palindrome
        }
        
        // Move both pointers inward
        front++;
        back--;
    }
    
    // All comparisons passed
    return true;
};
```

**Pros:**
- Optimal space complexity O(1)
- Single pass through the string
- No additional string creation needed
- Efficient for large inputs

**Cons:**
- Slightly more complex logic
- Requires careful pointer management

**File:** `Solutions/Approach3_TwoPointers.js`

---

## Approach Comparison

| Approach | Time Complexity | Space Complexity | Code Complexity | Best For |
|----------|----------------|------------------|-----------------|----------|
| Filter then Compare | O(n) | O(n) | Low | Readability |
| Regular Expression | O(n) | O(n) | Low | Concise code |
| Two Pointers | O(n) | O(1) ✓ | Medium | Space efficiency |

---

## Key Takeaways

1. **Two-pointer technique** is efficient for palindrome problems
2. **In-place processing** avoids creating new strings, saving space
3. **Case-insensitive comparison** is handled by converting to lowercase upfront
4. **Character validation** is done on-the-fly rather than pre-filtering
5. The solution handles edge cases like empty strings and strings with only non-alphanumeric characters

---

## Edge Cases Handled

- ✅ Empty string: Returns `true` (empty string is a palindrome)
- ✅ String with only spaces/special characters: Returns `true` (empty after filtering)
- ✅ Single character: Returns `true`
- ✅ All uppercase letters: Handled by lowercase conversion
- ✅ Mixed case with special characters: Handled correctly

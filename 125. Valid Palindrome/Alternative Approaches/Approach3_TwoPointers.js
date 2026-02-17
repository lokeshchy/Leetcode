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

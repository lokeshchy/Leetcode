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

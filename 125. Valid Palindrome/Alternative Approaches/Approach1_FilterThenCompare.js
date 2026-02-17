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

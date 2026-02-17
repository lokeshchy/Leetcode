/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    s = s.toLowerCase();
    let allowed = "abcdefghijklmnopqrstuvwxyz0123456789";

    let front = 0;
    let back = s.length - 1;

    while (front < back) {
        if (!allowed.includes(s[front])) {
            front++;
            continue;
        }
        if (!allowed.includes(s[back])) {
            back--;
            continue;
        }
        if (s[front] !== s[back]) {
            return false;
        }

        front++;
        back--;
    }
    return true;
};
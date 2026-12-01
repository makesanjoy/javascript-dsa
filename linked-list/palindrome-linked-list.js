// Approach 1: Array + Two Pointers
var isPalindromeArray = function(head) {
    let curr = head;
    const arr = [];

    while (curr) {
        arr.push(curr.val);
        curr = curr.next;
    }

    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        if (arr[left] !== arr[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
};

// Approach 2: Slow and Fast Pointers + In-place Reversal
var isPalindrome = function(head) {
    let fast = head;
    let slow = head;

    // Find the middle
    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    // Skip the middle node for odd-length lists
    if (fast !== null) {
        slow = slow.next;
    }

    // Reverse the second half
    let prev = null;
    let curr = slow;

    while (curr) {
        let next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }

    // Compare both halves
    let left = head;
    let right = prev;

    while (right) {
        if (right.val !== left.val) {
            return false;
        }

        right = right.next;
        left = left.next;
    }

    return true;
};

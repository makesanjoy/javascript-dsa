# 234. Palindrome Linked List

**Problem:** [LeetCode #234](https://leetcode.com/problems/palindrome-linked-list/)

## Approach: Array + Two Pointers

A singly linked list does not support backward traversal. Converting node values into an array allows comparison from both ends using two pointers.

## JavaScript solution

```js
var isPalindrome = function(head) {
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
```

## Example

```text
Input:  1 → 2 → 2 → 1
Array:  [1, 2, 2, 1]

1 === 1
2 === 2

Output: true
```

## Time and space complexity

| Complexity | Value | Reason |
| --- | --- | --- |
| Time | O(n) | Traversal and comparison |
| Auxiliary space | O(n) | Stores node values |

## Key learnings

- Applying array-based algorithms to linked lists.
- Two-pointer palindrome verification.
- Early termination when values differ.
- The original linked list remains unchanged.

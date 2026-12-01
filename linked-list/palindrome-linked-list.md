# 234. Palindrome Linked List

**Problem:** [LeetCode #234](https://leetcode.com/problems/palindrome-linked-list/)

## Approach 1: Array + Two Pointers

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

## Approach 2: Slow and Fast Pointers + In-place Reversal

1. Find the middle using slow and fast pointers.
2. Skip the middle node if the list has an odd number of nodes.
3. Reverse the second half in-place.
4. Compare both halves using two pointers.

### Optimized JavaScript solution

```js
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
```

### Example

```text
Original: 1 → 2 → 3 → 2 → 1 → null

Middle: 3
Skip middle: 2 → 1 → null
Reversed second half: 1 → 2 → null

Comparison:
1 === 1
2 === 2

Output: true
```

### Time and space complexity

Let n be the number of nodes.

| Operation | Time | Auxiliary space |
| --- | --- | --- |
| Find middle | O(n/2) | O(1) |
| Skip middle | O(1) | O(1) |
| Reverse second half | O(n/2) | O(1) |
| Compare both halves | O(n/2) | O(1) |
| **Total** | **O(n)** | **O(1)** |

Time complexity: O(n/2 + n/2 + n/2) = O(n). Constant factors are omitted in asymptotic analysis.

Auxiliary space complexity: O(1), because only a fixed number of pointers are used, regardless of the linked list's size.

### Comparison of approaches

| Approach | T(n) | S(n) | Modifies input |
| --- | --- | --- | --- |
| Array + Two Pointers | O(n) | O(n) | No |
| In-place reversal | O(n) | O(1) | Yes |
| In-place reversal + Skip middle | O(n) | O(1) | Yes |

### Edge cases

| Input | Output |
| --- | --- |
| `[1]` | `true` |
| `[1, 1]` | `true` |
| `[1, 2]` | `false` |
| `[1, 2, 1]` | `true` |
| `[1, 2, 2, 1]` | `true` |
| `[1, 2, 3, 1]` | `false` |

### Key learnings

- Finding the middle using slow and fast pointers.
- Detecting odd and even-length linked lists.
- In-place linked list reversal.
- Updating node references using `.next`.
- Reducing auxiliary space from O(n) to O(1).
- Skipping unnecessary comparisons.

**Limitation:** This implementation modifies the original linked list. Restoring it requires reversing the second half again (including when a mismatch is found).

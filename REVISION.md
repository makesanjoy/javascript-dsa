# Practice and Revision Guide

Use this checklist to revisit problems without consulting the solution. The goal is to explain the invariant, implement the approach, and justify the complexity.

## Array practice

| Problem | Technique | Self-check |
| --- | --- | --- |
| [Largest Element](arrays/largest-element.md) | Single-pass tracking | Does the initialization work for all-negative input? |
| [Remove Duplicates — 26](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) | Read/write pointers | What does `k` represent after each iteration? |
| [Move Zeroes — 283](https://leetcode.com/problems/move-zeroes/) | Read/write pointers | Why is overwriting safe, and is order preserved? |
| [Merge Sorted Array — 88](https://leetcode.com/problems/merge-sorted-array/) | Backward pointers | Why must the destination be filled from the end? |
| [Rotate Array — 189](https://leetcode.com/problems/rotate-array/) | Rotation / reversal | What is the complexity of repeated shifting versus reversal? |
| [Two Sum — 1](https://leetcode.com/problems/two-sum/) | Hash map | Why check for the complement before inserting? |
| [Range Sum Query — 303](https://leetcode.com/problems/range-sum-query-immutable/) | Prefix sum | Why is the answer `prefix[right + 1] - prefix[left]`? |
| [Maximum Subarray — 53](https://leetcode.com/problems/maximum-subarray/) | Kadane's algorithm | When should a new subarray start instead of extending the previous one? |
| [Maximum Average Subarray I — 643](https://leetcode.com/problems/maximum-average-subarray-i/) | Fixed-size sliding window | Why does the sliding loop start at `k`, and why is the outgoing index `i - k`? |
| [Maximum Number of Vowels — 1456](https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/) | Fixed-size sliding window | Why must the outgoing character be checked when the window slides? |
| [Minimum Size Subarray Sum — 209](https://leetcode.com/problems/minimum-size-subarray-sum/) | Variable-size sliding window | Why can each element enter and leave the window at most once? |

## String practice

| Problem | Technique | Self-check |
| --- | --- | --- |
| [Longest Substring Without Repeating Characters — 3](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | Variable-size sliding window + Map | Why must `left` never move backward? |

## Sorting practice

| Algorithm | Technique | Self-check |
| --- | --- | --- |
| [Bubble Sort](sorting/bubble-sort.md) | Adjacent comparison and swapping | Why does early exit improve best-case time to O(n)? |
| [Selection Sort](sorting/selection-sort.md) | Minimum element selection and swapping | Why does it take O(n²) time even on sorted input, and how does it minimize swaps? |
| [Merge Sort](sorting/merge-sort.md) | Divide and Conquer + Two Pointers | Why is time O(n log n), space O(n), and how does <= maintain stability? |

## Linked list practice

| Problem | Technique | Self-check |
| --- | --- | --- |
| [Design Linked List — 707](https://leetcode.com/problems/design-linked-list/) | Traversal and pointer rewiring | Why stop at index - 1, preserve the next link, and update size exactly once? |
| [Palindrome Linked List — 234](https://leetcode.com/problems/palindrome-linked-list/) | Array + two pointers / slow-fast pointers + reversal | Why does copying values cost O(n) space? How does fast detect odd length, why compare until right is null, and how can the original list be restored? |

See [Linked List Interview Patterns](linked-list/linked-list-patterns.md) for related exercises.

## Review checklist

- [ ] Solve the problem again without looking at the previous implementation.
- [ ] Test empty or minimal inputs when allowed, duplicates, negatives, and boundary indices as applicable.
- [ ] Explain the key invariant or state tracked by the algorithm.
- [ ] State the time complexity and **auxiliary** space complexity.
- [ ] Identify one related problem where the same technique applies.

See the [Array Patterns guide](arrays/array-patterns.md) to compare techniques before attempting unfamiliar problems.

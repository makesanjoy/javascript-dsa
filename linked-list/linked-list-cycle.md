# 141. Linked List Cycle

[LeetCode — Easy](https://leetcode.com/problems/linked-list-cycle/) · [JavaScript implementation](linked-list-cycle.js)

## Problem

Given the `head` of a singly linked list, determine whether the list contains a cycle.

A cycle exists when following `next` references eventually reaches a previously visited node instead of terminating at `null`.

## Example

```text
3 → 2 → 0 → -4
    ↑         |
    └─────────┘
```

Input: `head = [3,2,0,-4]`, `pos = 1`

Output: `true`

The tail points back to the node at index 1, creating a cycle. When `pos = -1`, the tail points to `null`, meaning there is no cycle.

`pos` describes the test case and is not passed to the function.

## Approach — Hash Set

Use a JavaScript `Set` to track visited node references.

1. Initialize an empty Set and start at `head`.
2. Check whether the current node already exists in the Set.
3. If visited, return `true` because a cycle exists.
4. Otherwise, add the node and advance to `curr.next`.
5. If traversal reaches `null`, return `false`.

The Set stores **node references**, not node values. Two different nodes can contain the same value without forming a cycle.

## Complexity Analysis

| Complexity | Value | Explanation |
|---|---|---|
| Time | O(n) | Each distinct node is visited at most once; Set operations take O(1) expected time |
| Auxiliary space | O(n) | The Set can store up to n node references |

Here, `n` is the number of distinct nodes reachable from `head`.

## Edge Cases

- Empty list (`head = null`) → `false`
- Single node pointing to `null` → `false`
- Single node pointing to itself → `true`
- Multiple nodes with repeated values but no cycle → `false`
- Tail pointing to an earlier node → `true`

## Optimized Approach — Floyd's Cycle Detection

Floyd's Cycle Detection Algorithm uses two pointers moving at different speeds to determine whether a linked list contains a cycle.

- `slow` moves one node at a time.
- `fast` moves two nodes at a time.
- If both pointers meet, a cycle exists.
- If the fast pointer reaches the end, no cycle exists.

### Dry Run

Input: `head = [3,2,0,-4]`, `pos = 1`

```text
3 → 2 → 0 → -4
    ↑         |
    └─────────┘
```

| Iteration | Slow | Fast |
|---|---:|---:|
| Initial | 3 | 2 |
| 1 | 2 | -4 |
| 2 | 0 | 0 |

Both pointers meet at the same node. Therefore, the function returns `true`.

### Why It Works

Inside a cycle, the fast pointer gains one node on the slow pointer during each iteration. Eventually, both pointers meet.

Without a cycle, the fast pointer reaches the end of the list.

### Important Implementation Details

- Handle an empty list before accessing `head.next`.
- Initialize `fast = head.next` because the loop checks pointer equality before moving them.
- Check `fast === null || fast.next === null` before advancing the fast pointer.
- Compare node references, not node values.

### Complexity Analysis

| Approach | Time | Auxiliary Space |
|---|---|---|
| Hash Set | O(n) | O(n) |
| Floyd's Cycle Detection | O(n) | O(1) |

**Time — O(n):** The pointers either reach the end or meet within a linear number of steps.

**Auxiliary space — O(1):** Only two pointer variables are required, regardless of the number of nodes.

### Conclusion

Floyd's Cycle Detection is the preferred approach for linked list cycle detection because it achieves linear time and constant auxiliary space without modifying the original list.

## Key Learnings

- Use a Set to detect repeated node references.
- Compare node identity rather than node values.
- Cyclic lists never reach `null` during ordinary traversal.
- A Set provides a straightforward solution, while slow/fast pointers reduce auxiliary memory.

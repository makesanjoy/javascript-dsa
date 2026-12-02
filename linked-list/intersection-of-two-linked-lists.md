# 160. Intersection of Two Linked Lists

**Problem:** [LeetCode #160](https://leetcode.com/problems/intersection-of-two-linked-lists/)

## Problem

Given the heads of two singly linked lists, return the node where they intersect. Return `null` if no intersection exists.

Two lists intersect when they share the **same node reference**, not merely the same value.

## Approach — Hash Set

1. Create a `Set` to store nodes from list B.
2. Traverse list B and add each node reference to the Set.
3. Traverse list A and check whether each node exists in the Set.
4. Return the first matching node.
5. If no matching node exists, return `null`.

## JavaScript Solution

```javascript
var getIntersectionNode = function(headA, headB) {
    const store = new Set();

    while (headB) {
        store.add(headB);
        headB = headB.next;
    }

    while (headA) {
        if (store.has(headA)) {
            return headA;
        }
        headA = headA.next;
    }

    return null;
};
```

## Example

```text
List A: 4 → 1 ↘
                8 → 4 → 5 → null
List B: 5 → 6 → 1 ↗

Output: Node with value 8
```

The node containing `8` and all subsequent nodes are shared between both lists.

The Set contains references to nodes from list B. When list A reaches the shared node `8`, `store.has(headA)` returns `true`.

## Time and Auxiliary Space Complexity

Let:

- `m` = number of nodes in list A
- `n` = number of nodes in list B

| Complexity | Value | Explanation |
|---|---|---|
| Time | O(m + n) | Traverse list B once and list A at most once |
| Auxiliary space | O(n) | Store up to n node references from list B |

Set insertion and lookup take O(1) expected time per operation.

## Edge Cases

- Both lists empty → `null`
- One list empty → `null`
- No common node → `null`
- Intersection at the first node → return the shared head
- Intersection at the last node → return the shared tail
- Different nodes containing identical values → no intersection based on values alone

## Key Learnings

- JavaScript `Set` can store object references.
- `Set.has(node)` checks node identity, not just its value.
- Hash Sets provide fast expected-time lookups.
- The algorithm does not modify the linked lists.
- An optimized two-pointer approach can reduce auxiliary space to O(1), while maintaining O(m + n) time.

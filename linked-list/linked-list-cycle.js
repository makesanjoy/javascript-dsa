// Approach 1: Hash Set
// Time: O(n) | Auxiliary Space: O(n)

var hasCycleWithSet = function(head) {
    const seenNodes = new Set();
    let curr = head;

    while (curr !== null) {
        if (seenNodes.has(curr)) {
            return true;
        }

        seenNodes.add(curr);
        curr = curr.next;
    }

    return false;
};

// Approach 2: Floyd's Cycle Detection
// Time: O(n) | Auxiliary Space: O(1)

var hasCycle = function(head) {
    if (!head) return false;

    let slow = head;
    let fast = head.next;

    while (slow !== fast) {
        if (fast === null || fast.next === null) {
            return false;
        }

        slow = slow.next;
        fast = fast.next.next;
    }

    return true;
};

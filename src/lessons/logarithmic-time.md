# 🔍 O(log n): Logarithmic Time

An algorithm is said to have **O(log n)** time complexity if its execution time grows **logarithmically** with the size of the input data. This usually happens in algorithms that **"divide and conquer"** the problem.

## 🌟 Common O(log n) Operations
*   **Binary Search:** Finding an element in a **sorted** list.
*   **Searching in a Balanced Binary Search Tree (BST):** `tree.find(target)`

```python
def binary_search(arr, target):
    # This is incredibly fast!
    low = 0
    high = len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
```

## 🧠 Why is it O(log n)?
With each step of the algorithm, we **eliminate half** of the remaining elements. This means even if the input size `n` doubles, the algorithm only takes **one** extra step to finish. This makes it incredibly efficient for large data sets.

---

### 💡 Interview Tip:
If an interviewer gives you a **sorted** array, they are often hinting at a **binary search** solution. This is a common way to optimize from O(n) to O(log n).

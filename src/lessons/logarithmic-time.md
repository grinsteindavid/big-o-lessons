# 🔍 O(log n): Logarithmic Time (The Speed Demon)

In computer science, **O(log n)** is the benchmark for high-performance algorithms. It means the time taken to run an algorithm grows logarithmically with the size of the input.

## 🛠️ The "Divide and Conquer" Strategy
Imagine searching for a word in a dictionary. You don't read page 1, then page 2, etc. (that's O(n)). You flip to the middle, decide if the word is in the first half or second half, and repeat. This is **O(log n)**.

```python
# ⚡ Visual Trace (Eliminate half at each step)
# Input Size: 8 (Log2(8) = 3) -> 3 Steps
# Input Size: 16 (Log2(16) = 4) -> 4 Steps
# Input Size: 1,000,000,000 (Log2(1B) = 30) -> 30 Steps!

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
With each step of the algorithm, we **eliminate half** of the remaining search space. This is the hallmark of logarithmic time. If you double the input size, you only add **one** extra step to the process.

---

## 💾 Space Complexity of O(log n)
An algorithm has O(log n) space complexity if it uses an amount of memory that grows logarithmically with the input. This is common in recursive algorithms that use the "Divide and Conquer" approach.

```python
def binary_search_recursive(arr, target, low, high):
    if low > high:
        return -1
    mid = (low + high) // 2
    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        return binary_search_recursive(arr, target, mid + 1, high)
    else:
        return binary_search_recursive(arr, target, low, mid - 1)
```

---

### 💡 Interview Tip:
If an interviewer gives you a **sorted** input, they are almost certainly testing your ability to write an **O(log n)** binary search or a similar "Divide and Conquer" strategy.
Always ask yourself: **"Can I cut the problem in half?"** If so, you're almost certainly in O(log n) territory.

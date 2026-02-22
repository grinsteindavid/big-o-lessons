# 🔍 O(log n): Logarithmic Time

An algorithm is **O(log n)** if its execution time grows logarithmically with the size of the input. This is the "Speed Demon" of complexities!

## 🛠️ Real-World Example: Fast Dictionary Search
Imagine searching for a word in a printed dictionary (the physical book). You don't read page 1, then page 2, etc. (that's O(n)). You flip to the middle, decide if the word is in the first half or second half, and repeat.

```python
# ⚡ Visual Trace (Eliminate half at each step)
# Input: [1, 2, 3, 4, 5, 6, 7, 8] target: 7
# Step 1: Range [1-8], Mid: 4, 4 < 7 -> Go Right
# Step 2: Range [5-8], Mid: 6, 6 < 7 -> Go Right
# Step 3: Range [7-8], Mid: 7, 7 = 7 -> FOUND!
# Log(8) = 3 steps total.

def search_contact(phone_book, contact_name):
    low = 0
    high = len(phone_book) - 1

    while low <= high:
        mid = (low + high) // 2
        if phone_book[mid] == contact_name:
            return mid
        elif phone_book[mid] < contact_name:
            low = mid + 1
        else:
            high = mid - 1
    
    return -1 # Not found

# Usage
sorted_book = ['Adam', 'Charlie', 'Eve', 'Frank', 'Zoe']
print(search_contact(sorted_book, 'Eve')) # O(log n)
```

## 🧠 Why is it O(log n)?
With each step, we **eliminate half** of the remaining input. This is why Binary Search is so powerful. If you double the size of the input, the algorithm only takes **one** extra step to finish.

---

### 💡 Interview Tip:
If an interviewer gives you a **sorted** input, they are almost certainly testing your ability to write an **O(log n)** binary search or a similar "Divide and Conquer" strategy.

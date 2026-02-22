# 📏 O(n): Linear Time

An algorithm is said to have **O(n)** time complexity if its execution time grows **linearly** with the size of the input data.

## 🌟 Common O(n) Operations
*   **Iterating Through an Array:** `for x in arr:`
*   **Searching in a List (Unsorted):** `if target in arr:`
*   **Copying an Array:** `arr2 = arr[:]`
*   **Summing/Averaging a List:** `sum(arr)`

```python
def sum_all_elements(arr):
    total = 0
    for x in arr: # Runs n times
        total += x
    return total
```

## 🧠 Why is it O(n)?
If `n` (the size of the input) doubles, the execution time also **doubles**. If it triples, the time **triples**. We have to "touch" or "visit" every element in the input exactly once.

---

### 💡 Interview Tip:
If you find yourself using a single `for` loop, you're almost always in O(n) territory. This is a very efficient and common target for optimizing from slower algorithms like O(n²).

# 🐢 O(n²): Quadratic Time

An algorithm is said to have **O(n²)** time complexity if its execution time grows **quadratically** with the size of the input data.

## 🌟 Common O(n²) Operations
*   **Nested Loops:** `for x in arr: for y in arr:`
*   **Naive Algorithms:** Bubble Sort, Selection Sort, Insertion Sort
*   **Cross-Reference Checks:** `if x in arr: for x in other_arr:`

```python
def check_for_duplicates(arr):
    for i in range(len(arr)): # Runs n times
        for j in range(i + 1, len(arr)): # Also runs up to n times
            if arr[i] == arr[j]: # Total: n * n
                return True
    return False
```

## 🧠 Why is it O(n²)?
If the size of the input `n` doubles, the execution time will **quadruple** (2² = 4). If the input triples, the time will increase by **nine times** (3² = 9). This makes O(n²) very slow for large data sets.

---

### 💡 Interview Tip:
If you find yourself using a nested `for` loop, you're almost always in O(n²) territory. This is a very common target for optimizing to an O(n) or O(n log n) solution.
In your technical interview, always try to "optimize" out of nested loops!
---
**Now go practice your exercises and master these patterns!**

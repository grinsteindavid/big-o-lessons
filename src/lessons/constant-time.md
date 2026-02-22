# ⚡ O(1): Constant Time

An algorithm is said to have **O(1)** time complexity if its execution time is the **same**, regardless of the size of the input data.

## 🌟 Common O(1) Operations
*   **Indexing an Array:** `arr[0]`
*   **Accessing a Hash Map/Dictionary:** `dict['key']`
*   **Pushing/Popping from a Stack:** `stack.append(5)` or `stack.pop()`
*   **Basic Arithmetic:** `x + y` or `x * y`

```python
def get_middle_element(arr):
    # This takes the same time for 10 elements or 10 billion elements.
    mid_index = len(arr) // 2
    return arr[mid_index]
```

## 🧠 Why is it O(1)?
The computer can directly jump to the memory address of any array index or dictionary key. It doesn't need to "search" or iterate through the data.

---

### 💡 Interview Tip:
If you can solve a problem using a **Hash Map**, you can often turn an O(n) solution into an O(1) solution for lookups. This is the most common way to optimize algorithms in technical interviews!

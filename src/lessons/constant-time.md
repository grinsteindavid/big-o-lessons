# ⚡ O(1): Constant Time (The Gold Standard)

In computer science, **O(1)** is the highest level of algorithmic efficiency. It means the time taken to run an algorithm does not depend on the input size.

## 🛠️ The "Direct Address" Concept
Imagine a locker room with 1,000 lockers. If you have the key for locker #500, you don't need to check lockers 1-499. You jump directly to #500. This is **O(1)**.

```python
# 🔍 Visual Trace (Direct Memory Access)
# [Input Size: 1 Million] -> Jump to Address -> [Output: 1 Step]

def get_constant_result(data_structure):
    # These are all O(1) in Python
    first = data_structure[0]      # List indexing
    value = data_structure.get('a') # Dict lookup
    size = len(data_structure)     # Size attribute (pre-calculated)
    return first, value, size
```

## 🧠 Why is it O(1)?
Python's built-in dictionaries and sets are implemented as **Hash Tables**. A hash table uses a "Hash Function" to turn a key into a specific memory address. No matter how many millions of items you have, the math to calculate that address takes the same amount of time.

---

## 💾 Space Complexity of O(1)
An algorithm has O(1) space complexity if it uses a constant amount of memory.

```python
def swap(a, b):
    temp = a # O(1) space: only one extra variable
    a = b
    b = temp
    return a, b
```

---

### 💡 Interview Tip:
If your code has a `for` loop, it is **not** O(1). If you use a `while` loop that doesn't depend on the input size, it **could** be O(1).
If an interviewer asks for "constant time lookup," they almost always mean **"Use a Set or a Dictionary."**

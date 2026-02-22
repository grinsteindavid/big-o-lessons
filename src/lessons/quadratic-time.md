# 🐢 O(n²): Quadratic Time (The Slow Lane)

In computer science, **O(n²)** is the hallmark of slow algorithms. It means the time taken to run an algorithm grows quadratically with the size of the input.

## 🛠️ The "Cartesian Product" Pattern
Imagine you are at a party with `n` people. If you want to find all potential handshake pairs, you must check every person against every other person. This is **O(n²)**.

```python
# 🔁 Visual Trace (Nested Loops)
# [Input Size: 10] -> [100 Steps]
# [Input Size: 100] -> [10,000 Steps]
# [Input Size: 1,000] -> [1,000,000 Steps]
# Total steps: n * n = n²

def generate_pairs(data):
    pairs = []
    for x in data: # Runs n times
        for y in data: # Runs n times FOR EACH x
            pairs.append((x, y)) # Total: n * n
    return pairs
```

## 🧠 Why is it O(n²)?
Because for every element added to the input list, the algorithm has to visit **every other element again**. If you double the size of the input, the time **quadruples**. If you triple it, it increases **ninefold**.

---

## 💾 Space Complexity of O(n²)
An algorithm has O(n²) space complexity if it creates a structure that grows quadratically with the input.

```python
def create_multiplication_table(n):
    # This creates a 2D list of size n * n.
    # Therefore, space complexity is O(n²).
    return [[i * j for j in range(n)] for i in range(n)]
```

---

### 💡 Interview Tip:
If your solution has **nested loops**, you're almost certainly in O(n²) territory. This is the first thing an interviewer will ask you to optimize.
Always start by identifying your nested loops and asking: **"Can I optimize this with a single pass (O(n)) or a sorted approach (O(n log n))?"**
---
**Now go practice your exercises and master these patterns!**

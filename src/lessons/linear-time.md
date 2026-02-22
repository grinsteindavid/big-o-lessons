# 📏 O(n): Linear Time (The Workhorse)

In computer science, **O(n)** is the baseline for algorithms. If you have to process `n` elements, you must visit them all.

## 🛠️ The "Single Pass" Pattern
Imagine you are a teacher checking `n` exam papers. You must pick up each paper, grade it, and put it down. This is **O(n)**.

```python
# 📈 Visual Trace (Direct Correlation)
# [Input Size: 10] -> [10 Steps]
# [Input Size: 1,000] -> [1,000 Steps]
# ...One step per element...

def process_data(data):
    total = 0
    for x in data: # Runs n times
        total += x
    return total

# Common O(n) patterns:
# - Finding an element in an unsorted list
# - Summing, averaging, or mapping a list
# - Reversing a string or list
```

## 🧠 Why is it O(n)?
Because the execution time grows at a constant rate relative to the input. If you double the input, you double the time.

---

## 💾 Space Complexity of O(n)
An algorithm has O(n) space complexity if it creates a new structure that grows with the input.

```python
def double_elements(data):
    # This creates a NEW list of size n.
    # Therefore, space complexity is O(n).
    return [x * 2 for x in data]
```

---

### 💡 Interview Tip:
If you have multiple `for` loops that are **not** nested, the complexity is still **O(n)**. For example, O(n + n + n) is just O(3n), which we simplify to O(n) by dropping the constant.
Always ask yourself: **"Can I do this in ONE pass (O(n)) or do I need multiple passes (O(n))?"** One pass is always more efficient, even if both are O(n).

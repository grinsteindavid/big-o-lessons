# 🐢 O(n²): Quadratic Time

An algorithm is **O(n²)** if its execution time grows as the square of the input size. In interviews, this is the "No-No" zone for large data sets!

## 🛠️ Real-World Example: Cross-Referencing Pairs
Imagine a social network app where you want to find all potential friend pairs that have at least one common friend.

```python
# 🔁 Visual Trace (Nested Loops)
# Input: [A, B, C]
# Step 1: user1 = A, user2 = [B, C] -> 2 calls
# Step 2: user1 = B, user2 = [A, C] -> 2 calls
# Step 3: user1 = C, user2 = [A, B] -> 2 calls
# Total steps: 3 * 2 = 6 (n * (n-1)) ~ n²

def generate_friendship_matrix(users):
    matrix = []
    for user1 in users: # Runs n times
        row = []
        for user2 in users: # Runs n times FOR EACH user1
            if user1 != user2:
                row.append(f"{user1} + {user2}") # Total: n * n
            else:
                row.append(None)
        matrix.append(row)
    
    return matrix

# Usage
users = ['User1', 'User2', 'User3', 'User4']
print(generate_friendship_matrix(users)) # O(n²)
```

## 🧠 Why is it O(n²)?
Because for every element added to the input list, the algorithm has to visit **every other element again**. It's O(n * n). If you double the size of the input, the time **quadruples**. If you triple it, it increases **ninefold**.

---

### 💡 Interview Tip:
If your solution has **nested loops**, you're almost certainly in O(n²) territory. Always start by identifying your nested loops and asking: **"Can I optimize this with a single pass (O(n)) or a sorted approach (O(n log n))?"**
---
**Now go practice your exercises and master these patterns!**

# 🎓 The Ultimate Guide to Big O Notation

Big O notation is a mathematical notation that describes the limiting behavior of a function when the argument tends towards a particular value or infinity. In computer science, it is used to classify algorithms according to how their run time or space requirements grow as the input size grows.

## 📏 The Three Golden Rules of Big O
To calculate Big O like a senior engineer, you must follow these three rules:

1.  **Worst Case is King:** We always describe the "upper bound." If a search takes 1 step (best case) but could take `n` steps (worst case), it is **O(n)**.
2.  **Drop the Constants:** O(2n) is simply **O(n)**. O(500) is simply **O(1)**. We care about the *shape* of the growth, not the exact number.
3.  **Drop Non-Dominant Terms:** If an algorithm is O(n² + n), we drop the `+ n` and call it **O(n²)** because as `n` becomes 1 million, the `n²` term completely dwarfs the `n` term.

---

## 💾 Time vs. Space Complexity
An interview solution isn't just about speed; it's about balance.

*   **Time Complexity:** How many operations does the CPU perform?
*   **Space Complexity:** How much extra memory (RAM) does the algorithm allocate?

### Example:
- **O(1) Space:** You use a few variables regardless of input size.
- **O(n) Space:** You create a new list or dictionary that grows with the input.

---

## 📊 The Growth Chart
| Notation | Name | Speed |
| :--- | :--- | :--- |
| **O(1)** | Constant | Instant |
| **O(log n)** | Logarithmic | Very Fast |
| **O(n)** | Linear | Fast |
| **O(n log n)** | Linearithmic | Decent (Standard for Sorting) |
| **O(n²)** | Quadratic | Slow (Avoid if n > 10,000) |
| **O(2ⁿ)** | Exponential | Terrible (Brute Force) |
| **O(n!)** | Factorial | Impossible (Travel. Salesman) |

---

### 💡 Interview Tip:
If you propose a solution, the interviewer's first follow-up will almost always be: *"What's the time and space complexity?"* Be ready to justify your answer using the three rules above.

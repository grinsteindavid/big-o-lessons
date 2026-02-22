# 🎓 Introduction to Big O Notation

Big O notation is the language we use for talking about how long an algorithm takes to run (time complexity) or how much memory it uses (space complexity). It is essential for writing efficient code and is a core part of technical interviews at companies like Google, Meta, and Amazon.

## 🚀 Why Big O?
As developers, we don't care about the *exact* time an algorithm takes (which depends on the hardware). Instead, we care about how the **execution time scales** as the **input size (n) grows**.

## 📊 The Big O Hierarchy (from fastest to slowest)
1.  **O(1)** - Constant Time
2.  **O(log n)** - Logarithmic Time
3.  **O(n)** - Linear Time
4.  **O(n log n)** - Linearithmic Time (e.g., Merge Sort)
5.  **O(n²)** - Quadratic Time
6.  **O(2ⁿ)** - Exponential Time

## 🔍 Key Rule: Focus on the Worst Case
When we talk about Big O, we almost always mean the **worst-case scenario**. This ensures our application remains performant even under the heaviest loads.

---

### 💡 Interview Tip:
If an interviewer asks "What is the Big O?", they are testing your ability to predict how your solution will perform as data scales. Always start by identifying the **input (n)** and then trace how many times you process that input.

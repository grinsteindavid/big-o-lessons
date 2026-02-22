# 📏 O(n): Linear Time

An algorithm is **O(n)** if its execution time grows at a constant rate with the size of the input. In interviews, this is the "Bread and Butter" of complexity.

## 🛠️ Real-World Example: Single Pass Data Processing
Consider a data pipeline processing a stream of real-time stock prices. You want to find the **Max Profit** you could have made from a single purchase and sale in one pass.

```python
# 📈 Visual Trace (Time grows with n)
# Input: [7, 1, 5, 3, 6, 4]
# Step 1: price=7, min_p=7, max_pr=0
# Step 2: price=1, min_p=1, max_pr=0
# Step 3: price=5, min_p=1, max_pr=4
# ...One step per element...

def get_max_profit(prices):
    min_price = float('inf')
    max_profit = 0

    for price in prices: # Single loop runs exactly 'n' times
        min_price = min(min_price, price)
        max_profit = max(max_profit, price - min_price)
    
    return max_profit

# Usage
prices = [7, 1, 5, 3, 6, 4]
print(get_max_profit(prices)) # O(n)
```

## 🧠 Why is it O(n)?
Because for every element added to the input list, the algorithm does exactly one (or a fixed number) more unit of work. There are no "skips" (like in O(log n)) and no "re-visits" (like in O(n²)).

---

### 💡 Interview Tip:
The "Single Pass" pattern is a common goal in coding challenges. If your solution uses multiple loops, check if they can be combined into one O(n) pass. One loop is always faster than two!

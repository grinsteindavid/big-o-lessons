# ⚡ O(1): Constant Time

An algorithm is **O(1)** if its execution time remains flat regardless of input size. In interviews, this usually involves **Direct Memory Access** or **Hashing**.

## 🛠️ Real-World Example: Fast Metadata Lookup
Imagine you are building a high-frequency trading platform. You need to verify a user's permissions instantly.

```python
# 🔍 Visual Trace (Execution Time: Constant)
# [101] -> |HASH FUNCTION| -> Address: 0x55
# No searching, just direct access!

def check_permission(user_id, permissions_registry):
    # Dictionary/Hash Map lookups are O(1) on average
    if user_id in permissions_registry:
        return permissions_registry[user_id].get('can_trade', False)
    return False

# Usage
registry = {101: {'can_trade': True}, 102: {'can_trade': False}}
print(check_permission(101, registry)) # O(1)
```

## 🧠 The "Magic" of O(1)
It's O(1) because a Hash Map uses a mathematical function to calculate the **exact memory address** of the data. The computer doesn't "look" through the list; it "jumps" straight to the answer.

---

### 💡 Interview Tip:
If your solution is O(n), ask yourself: **"Can I use a Hash Map (Dictionary) or a Set to make this O(1)?"** This is the #1 optimization pattern in tech interviews.

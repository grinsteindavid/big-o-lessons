# 🚀 Phase 2 Plan: Visualizations & Interactive Assessment

## Objective
To transform AlgoUniversity from a lesson/exercise platform into a high-fidelity visualization tool where users can see Big O growth in real-time and test their knowledge via interactive quizzes.

## Tech Stack Additions
- **Visualization:** `recharts` (React-friendly, highly performant for line charts).
- **Icons:** `lucide-react` for enhanced UI feedback.
- **State Management:** React Context or simple hooks for quiz state.

---

## 🏗️ Action Items

### 1. Interactive Complexity Graphs
- [ ] **Install Recharts:** `npm install recharts`.
- [ ] **BigOChart Component:** 
    - Create a reusable chart component that plots `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, and `O(n²)`.
    - Implement a **Live Slider** for `n` (Input size) that highlights the "Step Count" on each curve as the user slides.
    - Add a "Focus Mode" to toggle specific curves on/off for better comparison.

### 2. Advanced Implementations & Comparisons
- [ ] **The "Efficiency Face-off" Page:**
    - **Fibonacci:** Side-by-side execution of Naive Recursion (O(2ⁿ)) vs. Memoized (O(n)).
    - **Search:** Linear Search vs. Binary Search on the same data set.
    - **Hash Tables:** Show O(1) average lookup vs. O(n) worst-case collision.
- [ ] **Side-by-Side Complexity Table:** A component displaying Time (Best/Average/Worst) and Space complexity for common algorithms.

### 3. Interactive Quiz System
- [ ] **Quiz Component:**
    - Create a "Quick Quiz" section at the end of each lesson.
    - **Question Types:** Code snippet analysis ("What is the Big O of this nested loop?").
    - **Instant Feedback:** Green/Red highlights with a technical explanation of why the answer is correct/incorrect.
- [ ] **Progress Tracking:** Simple local storage to track which quiz questions the user has mastered.

### 4. UI/UX Refinement
- [ ] **Responsive Design:** Ensure the Monaco editor and Recharts graphs scale correctly on smaller screens.
- [ ] **Dark/Light Mode:** Implement a theme toggle for a better late-night study experience.

---

## 📈 Success Metrics
- Users can visually identify why O(n²) is dangerous for `n > 1000`.
- Users can correctly identify complexity in 3 different code-snippet quiz patterns.
- Side-by-side comparisons demonstrate the power of memoization in real-time.

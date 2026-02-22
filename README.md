# 🎓 AlgoUniversity: Big O & Python Trainer

An interactive, client-side web application designed to help developers master Big O notation and Python through hands-on exercises and expert-grade lessons, specifically tailored for technical interview preparation.

## 🚀 Features

-   **Interactive Lessons:** Deep dives into O(1), O(n), O(log n), and O(n²) with space complexity analysis and "The Three Golden Rules" of Big O.
-   **Modern Code Visualization:** VS Code-like code blocks with syntax highlighting and visual execution traces.
-   **In-Browser Python Execution:** Run Python code directly in your browser using **Pyodide** (WebAssembly), no backend required!
-   **Real-Time Exercise Runner:** Test your solutions against multiple test cases with immediate feedback and performance hints.
-   **Interview Tips:** Integrated hints and strategies to help you optimize your code for real-world technical interviews.
-   **Comprehensive Testing:** A robust suite of 11+ unit and integration tests verifying data integrity and UI behavior.

## 🛠️ Tech Stack

-   **Frontend:** React 19 (TypeScript) + Vite 8
-   **Routing:** React Router 7
-   **Styling:** Vanilla CSS
-   **Markdown:** `react-markdown` + `react-syntax-highlighter`
-   **Code Editor:** `@monaco-editor/react`
-   **Python Engine:** `pyodide` (WASM)
-   **Testing:** `vitest` + `react-testing-library`

## 📦 Getting Started

### Prerequisites
-   Node.js (LTS version)
-   npm or pnpm

### Installation
1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the App
Start the development server:
```bash
npm run dev
```
Visit `http://localhost:5173` to start learning!

## 🧪 Testing

The project uses Vitest for fast, reliable testing.

### Run all tests:
```bash
npm test
```

### Run tests in watch mode:
```bash
npx vitest
```

## 📂 Project Structure

-   `src/lessons/`: Markdown content and lesson metadata.
-   `src/exercises/`: Exercise specifications, starter code, and test cases.
-   `src/pages/`: Main application views (Home, Lessons, Exercises).
-   `src/components/`: Reusable UI components.
-   `src/utils/`: Pyodide loader and other helpers.
-   `src/test/`: Comprehensive test suite.

## 🤝 Contributing

Contributions are welcome! Feel free to add more lessons or exercises to help others master Big O.

---
**Happy Coding! 🚀**

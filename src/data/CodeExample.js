export const codeExamples = {
  "App.jsx": `
        import { useEffect, useState } from "react";

        function App() {
        const [count, setCount] = useState(0);

        useEffect(() => {
            console.log("Component mounted");
        }, []);

        return (
            <div style={{ padding: "2rem" }}>
            <h1>React Starter</h1>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
            </div>
        );
        }

        export default App;
    `,
  "Hero.jsx": `
        function App() {
        const [count, setCount] = useState(0);

        useEffect(() => {
            console.log("Component mounted");
        }, []);

        return (
            <div style={{ padding: "2rem" }}>
            <h1>React Starter</h1>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
            </div>
        );
        }

        export default App;
    `,
  "Navbar.jsx": `
        useEffect(() => {
            console.log("Component mounted");
        }, []);

        return (
            <div style={{ padding: "2rem" }}>
            <h1>React Starter</h1>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
            </div>
        );
        }

        export default App;
    `,
};

export const floatingCards = {
  "App.jsx": {
    bgColor: "bg-blue-500/20",
    iconColor: "text-blue-400",
    textColor: "text-blue-200",
    contentColor: "text-blue-300",
    icon: "AI",
    title: "Smart Completion",
    content: "AI-Powered code sugestions in real-time",
  },
  "Hero.jsx": {
    bgColor: "bg-purple-500/20",
    iconColor: "text-purple-400",
    textColor: "text-purple-200",
    contentColor: "text-purple-300",
    icon: "AA",
    title: "Auto Animation",
    content: "Dynamic typing effects generated automatically.",
  },
  "Navbar.jsx": {
    bgColor: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    textColor: "text-emerald-200",
    contentColor: "text-emerald-300",
    icon: "SS",
    title: "Smart Search",
    content: "Intelligent code search across your project",
  },
};

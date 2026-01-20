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
  "Navbar.jsx": `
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
};

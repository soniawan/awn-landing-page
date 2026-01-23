export const codeExamples = {
  "App.jsx": `
    import { AwnAI, NeuralProvider } from "@awn-ai/sdk";
    import { Layout } from "./components/Layout";

    export default function App() {
        const engine = AwnAI.initialize({
            mode: "high-performance",
            autoDebug: true,
        });

        return (
            <NeuralProvider engine={engine}>
                <Layout>
                    <HeroSection />
                    <Metrics monitor={engine.stats} />
                </Layout>
            </NeuralProvider>
        );
    }
  `,
  "Hero.jsx": `
    import { Motion, GradientText } from "awn-ui-lib";

    export const Hero = () => {
        return (
            <section className="container-grid">
                <Motion.Div initial={{ opacity: 0, y: 20 }}>
                    <GradientText from="blue" to="purple">
                        Future of Coding
                    </GradientText>
                    <p>Awn AI automates your logic patterns.</p>

                    <div className="flex gap-4 mt-6">
                        <ActionButton type="primary">Generate App</ActionButton>
                        <ActionButton type="outline">Live Preview</ActionButton>
                    </div>
                </Motion.Div>
            </section>
        );
    };
    `,
  "Navbar.jsx": `
    import React, { useState } from "react";
    import { Logo, UserMenu } from "./shared";

    const Navbar = () => {
        const [scrolled, setScrolled] = useState(false);

        window.onscroll = () => setScrolled(window.scrollY > 50);

        return (
            <nav>
                <Logo brand="Awn" color="dynamic" />
                <div className="nav-links">
                    {["Features", "Pricing", "Docs"].map((item) => (
                    <a key={item} href="#"}>
                        {item}
                    </a>
                    ))}
                </div>
                <UserMenu status="authorized" />
            </nav>
        );
    };

    export default Navbar;
    `,
};

export const floatingCards = {
  "App.jsx": {
    bgColor: "bg-blue-500/20",
    iconColor: "text-blue-400",
    textColor: "text-blue-200",
    contentColor: "text-blue-300",
    icon: "SC",
    title: "Smart Completion",
    content:
      "Automatically transform your code snippets into fluid, professional typing animations.",
  },
  "Hero.jsx": {
    bgColor: "bg-purple-500/20",
    iconColor: "text-purple-400",
    textColor: "text-purple-200",
    contentColor: "text-purple-300",
    icon: "AA",
    title: "Auto Animation",
    content:
      "Transform static code into fluid, high-impact typing sequences for professional demonstrations.Dynamic typing effects generated automatically.",
  },
  "Navbar.jsx": {
    bgColor: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    textColor: "text-emerald-200",
    contentColor: "text-emerald-300",
    icon: "SS",
    title: "Smart Search",
    content:
      "Navigate massive codebases with ease using intent-based discovery that understands what you're looking for.",
  },
};

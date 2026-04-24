import appStyles from "./App.module.css";

const STORYBOOK_URL =
  import.meta.env.VITE_STORYBOOK_URL ?? "http://localhost:6010";

function App() {
  return (
    <div className={appStyles.layout}>
      <header className={appStyles.header}>
        <p className={appStyles.title}>PODS AI WGMI</p>
        <p className={appStyles.sub}>
          Workspace shell — open Storybook for components and patterns.
        </p>
        <a
          className={appStyles.cta}
          href={STORYBOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Storybook
        </a>
      </header>
    </div>
  );
}

export default App;

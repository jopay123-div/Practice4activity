import { useEffect } from 'react';
import './HomePage.css'; // Import the separate CSS file

const HomePage = () => {
  useEffect(() => {
    document.title = 'Home';
  }, []);

  return (
    <div className="homepage-container">
      <header className="hero-section">
        <h1>React Concepts Overview</h1>
        <p className="subtitle">Mastering the fundamentals of modern web development</p>
      </header>
      
      <div className="concept-grid">
        <section className="concept-card">
          <div className="icon">💡</div>
          <h3>Conditional Rendering</h3>
          <p>Render different UI elements based on state or props using ternary operators or logical AND (&&) for dynamic interfaces.</p>
        </section>

        <section className="concept-card">
          <div className="icon">🔄</div>
          <h3>useEffect</h3>
          <p>The Swiss Army knife of React Hooks. Use it for side effects like data fetching, subscriptions, or updating the <code>document.title</code>.</p>
        </section>

        <section className="concept-card wide">
          <div className="icon">🗺️</div>
          <h3>Routing Components</h3>
          <div className="routing-list">
            <div className="list-item"><strong>BrowserRouter:</strong> The root provider that connects your app to the browser URL.</div>
            <div className="list-item"><strong>Routes & Route:</strong> The matching engine that decides which component to show for a specific path.</div>
            <div className="list-item"><strong>Link & Outlet:</strong> The tools for seamless navigation and nested layout rendering.</div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;

import { useState } from 'react';
import Button from './components/Button/Button';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="app">
      <h1>Reusable Button Component</h1>
      <p className="subtitle">
        One <code>&lt;Button /&gt;</code> component, reused with different props.
      </p>

      <section>
        <h2>Variants</h2>
        <div className="row">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="outline">Outline</Button>
        </div>
      </section>

      <section>
        <h2>Sizes</h2>
        <div className="row">
          <Button size="small">Small</Button>
          <Button size="medium">Medium</Button>
          <Button size="large">Large</Button>
        </div>
      </section>

      <section>
        <h2>With icons and states</h2>
        <div className="row">
          <Button icon="💾">Save</Button>
          <Button icon="🗑️" variant="danger">Delete</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      <section>
        <h2>Interactive counter</h2>
        <p className="count">Count: {count}</p>
        <div className="row">
          <Button icon="➕" onClick={() => setCount(count + 1)}>Add</Button>
          <Button icon="➖" variant="secondary" onClick={() => setCount(count - 1)}>
            Subtract
          </Button>
          <Button variant="outline" onClick={() => setCount(0)} disabled={count === 0}>
            Reset
          </Button>
        </div>
      </section>

      <section>
        <h2>Full width</h2>
        <Button fullWidth size="large" onClick={() => alert('Submitted!')}>
          Submit
        </Button>
      </section>
    </main>
  );
}

export default App;

import { useState, use } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { create } from 'iiif-hss/client';

const client = create('http://localhost:5173/iiif', {
  ws: true,
  onChangeFile() {
    console.log('file changed');
    if (import.meta.hot) {
      import.meta.hot.invalidate();
    }
  }
})

const stores = client.getStores();

const m = client.getManifests();

function App() {
  const [count, setCount] = useState(0)

  const allStores = use(stores);
  const wunder = use(m);


  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React + Hono</h1>

      <pre>
        {JSON.stringify(wunder, null, 2)}
      </pre>
      <pre>
        {JSON.stringify(allStores, null, 2)}
      </pre>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
    </>
  )
}

export default App

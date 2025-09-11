import { useState } from 'react';
import './App.css';
import Card from './component/card';
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1 className="bg-amber-600 text-black p-6 rounded">Tailwind Test</h1>
      <Card username="Vijay" btnText="Click Me"/>
      <Card/>
    </>
  );
}


export default App;

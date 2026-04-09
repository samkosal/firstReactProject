import './App.css'
import FunFactCard from './FunFactCard';

function App() {
  return (
    <div>
      <h1>Fun Facts</h1>
      <FunFactCard fact="I have visited more than 10 countries." />
      <FunFactCard fact="I started programming in middle school." />
      <FunFactCard fact="I can solve a Rubik's cube." />
      <FunFactCard fact="My first computer was a hand-me-down from 2008." />
      <FunFactCard fact="I have a cat named Pixel." />
    </div>
  );
}

export default App;
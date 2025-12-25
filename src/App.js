import logo from './logo.svg';
import './App.css';
let name = "Ammar"
function App() {
  return (
    <>
    <nav>
      <li>home</li>
      <li>about</li>
    </nav>
    <div className="continer">
      <h1>Hello {name}</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
    </div>
    </>
    
    
  );
}

export default App;

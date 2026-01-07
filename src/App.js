import { useContext } from 'react';
import './App.css';
import { ThemeContext } from './context/ThemeContext';
import NavBar from './component/NavBar';
import Home from './component/Home';


function App() {
  const {theme} = useContext(ThemeContext);

  return (
    <div className={theme}>
     <NavBar />
     <Home />
    </div>
  );
}

export default App;

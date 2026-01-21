import Sidebar from './layouts/Sidebar';
import { Outlet } from 'react-router';
import './App.css';

function App() {

  return (
    <div className="capital-mind">
      <Sidebar />
      <main>
        <Outlet/>
      </main>
    </div>
  )
}

export default App

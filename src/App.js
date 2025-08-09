import logo from './logo.svg';
import './App.css';
import RootRoutes from './routes/RootRoutes';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <>
    <ToastContainer/>
    <RootRoutes/>
    </>
  );
}

export default App;

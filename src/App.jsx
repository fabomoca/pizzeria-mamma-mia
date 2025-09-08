import Register from './components/Register';
import Login from './components/Login';
import Navbar from './components/Navbar';

function App() {
  return (
    <>
      <Navbar/>
      <Register />
      <hr className="my-5" />
      <Login />
    </>
  );
}

export default App;

import logo from './logo.svg';
import './App.css';
import { Route, BrowserRouter, Routes } from 'react-router';
import { Home } from './pages/Home';
import { Provider } from 'react-redux';
import { store } from './store/store';

function App() {
  return (
    <>
      <Provider store={store}>
      <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home/>} />
        </Routes>
      </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;

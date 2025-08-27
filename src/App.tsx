import { memo } from 'react';
import Header from './components/header/Header';
import { Route, Routes } from 'react-router-dom';
import Like from './pages/Like/Like';
import Card from './pages/card/Card';
import Home from './pages/Home/Home';

const App = () => {
  return (
    <div className="App">
      <h2>
        <Header/>

        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/saralanganlar' element={<Like/>}/>
          <Route path='/savat' element={<Card/>}/>
        </Routes>
      </h2>
    </div>
  );
};

export default memo(App);
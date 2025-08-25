
import './App.css'
import Login from './pages/login'
import Signup from './pages/register'
import {BrowserRouter as Router,Routes,Route} from 'react-router'
function App() {
  return (
    <main className='h-full w-full'>
      <Router>
        <Routes>
          <Route path='/' element={<h1>Home Page</h1>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
        </Routes>
      </Router>
    </main>
  )
}

export default App

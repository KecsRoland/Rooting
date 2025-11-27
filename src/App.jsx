import { Routes, Route , Link, NavLink} from 'react-router-dom'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Post } from './pages/Post'
import { Comment } from './pages/Comment'
import './App.css'

export const App = () => {
    return (
        <>
            <nav className='navbar navbar-expand-sm navbar-light bg-dark bg-darken'>
                <div className='container-fluid'>
                    <NavLink to="/" className="navbar-brand text-white">Kommentek és Posztok</NavLink>
                
                    <button className='navbar-toggler' type='button' data-bs-toggle='collapse' data-bs-target='#navbarNav' aria-controls='navbarNav' aria-expanded='false' aria-label='Toggle navigation'>
                        <span className='navbar-toggler-icon'></span>
                    </button>
                    <div className='collapse navbar-collapse' id='navbarNav'>
                        <ul className='navbar-nav nav nav-pills mb-2 mb-lg-0'>
                            <li className='nav-item'>
                                <NavLink to="/" className={({isActive}) => "nav-link text-white" + (isActive ? ' active' : '')}>Kommentek</NavLink>
                            </li>
                            <li className='nav-item'>
                                <NavLink to="/about" className={({isActive}) => "nav-link text-white" + (isActive ? ' active' : '')}>Posztok</NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/about" element={<About/>} />
                <Route path="/post/:postId" element={<Post/>} />
                <Route path="/comment/:commentId" element={<Comment/>} />
            </Routes>
        </>
    )
}

export default App

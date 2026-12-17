import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { logout } from '../features/authSlice'
import { useNavigate,Link } from 'react-router-dom'

const Navbar = () => {

    const user = useSelector((s) => s.auth.user)
    const token = useSelector((s) => s.auth.token)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () =>{
        dispatch(logout())
        navigate('/login')
    } 

  return (
    <nav>
        <div>
            <h1>Festiva</h1>

            <div>
                <Link to="/">Home</Link>

                {
                    user && token ? (
                        <div>
                            <h1>Welcome,<span>{user.username}</span></h1>

                            {
                                 user.role == 'admin'
                                ? <Link to="/admin">Add Events</Link>
                                : <Link to="/student">Registered Events</Link>
                            }
                            
                            <button onClick={handleLogout}>Logout</button>
                        </div>
                    ):(
                        <div>
                            <Link to="/login">Login</Link>
                            <Link to="/register">Register</Link>
                        </div>
                    )
                }
            </div>
        </div>
    </nav>
  )
}

export default Navbar

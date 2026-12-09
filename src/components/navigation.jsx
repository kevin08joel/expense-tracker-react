import './navigation.css'
import {Link} from 'react-router'

function Navbar(){
    return(
        <nav className="navbar">
            <Link to="/dashboard">DASHBOARD</Link>
            <Link to="/history">HISTORY</Link>
            <Link to="/analysis">ANALYSIS</Link>
        </nav>
    )
}
export default Navbar
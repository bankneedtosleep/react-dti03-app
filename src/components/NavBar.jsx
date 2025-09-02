import { Link } from 'react-router-dom'
function NavBar() {
  return (
    <div style={{textAlign: "center", textDecoration: "none"}}> 
        
        <Link style={{textDecoration: "none"}} to="/">Home </Link> |
        <Link style={{textDecoration: "none"}} to="/about">About </Link> |
        <Link style={{textDecoration: "none"}} to="/contact">Contact </Link> |
        <Link style={{textDecoration: "none"}} to="/user/register">Register </Link> |
        <Link style={{textDecoration: "none"}} to="/sau/iot/gallery">Gallery </Link> |
        <hr />
    </div>
  )
}

export default NavBar
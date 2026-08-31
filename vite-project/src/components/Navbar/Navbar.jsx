import './Navbar.css'

function NavBar({name = "Name MISSING",}){
  return (
    <nav id="top-navbar">
      <a href="/">Home</a>
      <a href="/about-us">About Us</a>
      <a href="/money-pit">Investment Opportunities</a>
      <a href="/the-fine-print">Terms of Service</a>
    </nav>
  )
}

export default NavBar

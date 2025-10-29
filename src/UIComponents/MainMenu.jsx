import { NavLink } from "react-router-dom"

const MainMenu = () => {
  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <span> | </span>
      <NavLink to="/about">About</NavLink>
    </nav>
  )
}

export default MainMenu

import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <h2>Creative Showcase</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </div>
    </nav>
  );
}

import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>HireFlow</h2>

      <ul>
        <li>
          <Link to="/">Dashboard</Link>
        </li>

        <li>
          <Link to="/">Jobs</Link>
        </li>

        <li>
          <Link to="/">
            Applications
          </Link>
        </li>

        <li>
          <Link to="/">Profile</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
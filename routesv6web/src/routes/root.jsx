import { Outlet, Link } from "react-router-dom";

export default function Root() {
  return (
    <>
      <div id="sidebar">

        <nav>
          <ul>
            <li>
              <Link to="name">Seu Nome</Link>
            </li>

            <li>
              <Link to="contacts/2">Seu Amigo</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div id="detail">
        <Outlet />
      </div>
    </>
  );
}
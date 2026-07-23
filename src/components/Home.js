import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div>
        <h1>Item List</h1>

        <ul>
          <li>
            <Link to="/items/1">item1</Link>
          </li>

          <li>
            <Link to="/items/2">item2</Link>
          </li>

          <li>
            <Link to="/items/3">item3</Link>
          </li>
        </ul>
    </div>
    )
}

export default Home;
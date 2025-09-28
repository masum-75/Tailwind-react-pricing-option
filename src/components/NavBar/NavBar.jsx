import React, { useState } from "react";
import NavigationData from "./NavigationData";
import { Menu, X } from "lucide-react";

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const links = NavigationData.map((route) => (
    <li className="px-4  lg:mr-10 hover:bg-amber-400" key={route.id}>
      <a href={route.path}>{route.name}</a>
    </li>
  ));

  return (
    <nav className="flex items-center justify-between mx-8 p-4 mt-4">
      <span className="flex" onClick={() => setOpen(!open)}>
        {open ? (
          <X className="md:hidden"></X>
        ) : (
          <Menu className="md:hidden"></Menu>
        )}
        <ul
          className={`md:hidden absolute duration-1000 text-black
             ${open ? 'top-15' : '-top-40'}
              bg-amber-200`}
        >
          {links}
        </ul>
        <h1 className="ml-4">My Navbar</h1>
      </span>
      <ul className="md:flex hidden">{links}</ul>

      <button className="">Sign in</button>
    </nav>
  );
};

export default NavBar;

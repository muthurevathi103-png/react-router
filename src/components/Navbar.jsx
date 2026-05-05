import { NavLink } from "react-router-dom";

const Navbar = () => {

  const navlinks = [
    { id: 1, name: "Home", ref: "/" },
    { id: 2, name: "About", ref: "/about" },
    { id: 3, name: "Users", ref: "/users" },
    { id: 4, name: "Dashboard", ref: "/dashboard" },
  ];

  return (
    <nav className='bg-gray-600 shadow-md text-white p-6'>
      <div className='max-w-6xl mx-auto flex justify-between items-center'>
        
        <div className='text-xl font-bold'>Router</div>

        <ul className='flex gap-6'>
          {
            navlinks.map((data) => (
              <li key={data.id}>
                <NavLink
                  to={data.ref}
                  className={({ isActive }) =>
                    isActive
                      ? "text-yellow-300 font-semibold border-b-2 border-yellow-300"
                      : "hover:text-gray-300"
                  }
                >
                  {data.name}
                </NavLink>
              </li>
            ))
          }
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;
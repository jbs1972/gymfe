import { useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";

const Sidebar = () => {
  const [memberMenuOpen, setMemberMenuOpen] = useState(false);

  return (
    <div className="w-56 min-h-screen bg-slate-100 border-r border-gray-300 shadow-md">
      <ul className="p-4 font-medium text-slate-700">
        <li className="mb-4">
          <Link to="/" className="block hover:text-blue-600">
            Dashboard
          </Link>
        </li>

        {/* Members Parent Menu */}

        <li className="mb-4">
          <button
            onClick={() => setMemberMenuOpen(!memberMenuOpen)}
            className="flex justify-between items-center w-full hover:text-blue-600"
          >
            <span>Members</span>

            {memberMenuOpen ? (
              <FaChevronDown size={12} />
            ) : (
              <FaChevronRight size={12} />
            )}
          </button>

          {memberMenuOpen && (
            <ul className="mt-2 ml-4 border-l border-gray-300 pl-3">
              <li className="mb-2">
                <Link
                  to="/members/profile"
                  className="hover:text-blue-600 text-sm"
                >
                  Member Profile
                </Link>
              </li>
            </ul>
          )}
        </li>

        <li>
          <Link to="/about" className="block hover:text-blue-600">
            About
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;

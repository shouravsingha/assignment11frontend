import React, { useContext } from "react";
import {
    FiHome,
    FiUsers,
    FiDroplet,
    FiDollarSign,
    FiUser,
    FiPlusCircle,
    FiArrowLeft,
} from "react-icons/fi";
import { NavLink, Link } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";
import { signOut } from "firebase/auth";
import auth from "../../Firebase/Firebase.config";

const Aside = () => {
    const baseClass =
        "flex items-center gap-4 px-4 py-3 rounded-lg transition cursor-pointer";
    const activeClass = "bg-white/10 text-white";
    const inactiveClass = "hover:bg-white/10 text-slate-200";

    const { role } = useContext(AuthContext);

    const handleLogout = () => {
        signOut(auth);
    };

    return (
        <aside
            className="
        sticky top-0
        h-screen
        w-20 md:w-64
        bg-slate-900
        text-slate-100
        flex flex-col
      "
        >
            {/* Logo */}
            <div className="h-16 flex items-center px-5 gap-2 text-lg font-semibold">
                <span>🩸</span>
                <span className="hidden md:block">BloodCare</span>
            </div>

            {/* Menu */}
            <nav className="flex-1 mt-6 space-y-1 px-2 overflow-y-auto">
                <NavLink
                    to="/dashboard"
                    end
                    className={({ isActive }) =>
                        `${baseClass} ${isActive ? activeClass : inactiveClass}`
                    }
                >
                    <FiHome className="text-xl" />
                    <span className="hidden md:inline text-sm font-medium">
                        Dashboard
                    </span>
                </NavLink>

                {role === "Admin" && (
                    <NavLink
                        to="/dashboard/all-users"
                        className={({ isActive }) =>
                            `${baseClass} ${isActive ? activeClass : inactiveClass}`
                        }
                    >
                        <FiUsers className="text-xl" />
                        <span className="hidden md:inline text-sm font-medium">
                            All Users
                        </span>
                    </NavLink>
                )}

                <NavLink
                    to="/dashboard/blood-requests"
                    className={({ isActive }) =>
                        `${baseClass} ${isActive ? activeClass : inactiveClass}`
                    }
                >
                    <FiDroplet className="text-xl" />
                    <span className="hidden md:inline text-sm font-medium">
                        Blood Requests
                    </span>
                </NavLink>

                <NavLink
                    to="/dashboard/funding"
                    className={({ isActive }) =>
                        `${baseClass} ${isActive ? activeClass : inactiveClass}`
                    }
                >
                    <FiDollarSign className="text-xl" />
                    <span className="hidden md:inline text-sm font-medium">
                        Funding
                    </span>
                </NavLink>

                {role === "Donor" && (
                    <NavLink
                        to="/dashboard/createdonation"
                        className={({ isActive }) =>
                            `${baseClass} ${isActive ? activeClass : inactiveClass}`
                        }
                    >
                        <FiPlusCircle className="text-xl" />
                        <span className="hidden md:inline text-sm font-medium">
                            Create Donation
                        </span>
                    </NavLink>
                )}

                <div className="my-4 h-px bg-slate-700" />

                <NavLink
                    to="/dashboard/myprofile"
                    className={({ isActive }) =>
                        `${baseClass} ${isActive ? activeClass : inactiveClass}`
                    }
                >
                    <FiUser className="text-xl" />
                    <span className="hidden md:inline text-sm font-medium">
                        My Profile
                    </span>
                </NavLink>

                <button
                    onClick={handleLogout}
                    className={`${baseClass} ${inactiveClass} w-full`}
                >
                    <FiUser className="text-xl" />
                    <span className="hidden md:inline text-sm font-medium">
                        Logout
                    </span>
                </button>
            </nav>

            {/* 🔽 Back to Home */}
            <div className="p-2 border-t border-slate-700">
                <Link
                    to="/"
                    className={`${baseClass} ${inactiveClass}`}
                >
                    <FiArrowLeft className="text-xl" />
                    <span className="hidden md:inline text-sm font-medium">
                        Back to Home
                    </span>
                </Link>
            </div>
        </aside>
    );
};

export default Aside;

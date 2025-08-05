// components/UserDropdown.jsx
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { FaCog as SettingsIcon, FaSignOutAlt as LogoutIcon, FaUser as UserIcon } from 'react-icons/fa';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


export const UserDropdown = ({ user }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <div className="relative inline-block">
            <div
                className="flex items-center cursor-pointer"
                onMouseEnter={() => setIsOpen(true)}
            >
                <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-black flex items-center justify-center text-white">
                    <FontAwesomeIcon icon={faUser} className={`text-yellow-400 w-5 h-4`} />
                </div>
                {/* <span className="ml-2">{user?.name || ""}</span> */}
            </div>

            {isOpen && (
                <div
                    className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50"
                    onMouseEnter={() => setIsOpen(true)}
                    onMouseLeave={() => setIsOpen(false)}
                >
                    <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center">
                        <UserIcon className="w-4 h-4 mr-2" />
                        Profile
                    </div>
                    <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center">
                        <SettingsIcon className="w-4 h-4 mr-2" />
                        Settings
                    </div>
                    <div className="border-t border-gray-200"></div>
                    <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                    >
                        <LogoutIcon className="w-4 h-4 mr-2" />
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
};

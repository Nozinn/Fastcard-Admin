import React from "react";
import useDarkMode from "../../useDarkMode";
import logo from "../../../public/Logo.svg";
import { Bell, Folder, House, Logs, Search, Tag, Sun, Moon } from "lucide-react";
import { Avatar } from "@mui/material";
import { NavLink, Outlet } from "react-router-dom";
import IconButton from '@mui/material/IconButton'
import LightModeIcon from '@mui/icons-material/LightMode'
import DarkModeIcon from '@mui/icons-material/DarkMode'
const Layout = () => {
  	const [theme, toggleTheme] = useDarkMode()


  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-[#1C2536] px-10 py-4 flex justify-between items-center">
        {/* Лого + поиск */}
        <div className="flex items-center gap-32">
          <img src={logo} alt="logo" className="h-10" />
          <div className="flex items-center gap-3 bg-transparent px-3 py-1 rounded-md">
            <Search className="text-gray-300" size={18} />
            <input
              type="search"
              placeholder="Search..."
              className="bg-transparent outline-none text-white placeholder:text-gray-400 w-40"
            />
          </div>
        </div>

        {/* Правая часть */}
        <div className="flex items-center gap-4">
          {/* Dark mode toggle */}
          <div className='text-black'>
					<IconButton
						className='dark:invert'
						onClick={toggleTheme}
						sx={{
							width: '45px',
							height: '45px',
							bgcolor: 'transparent',
							'&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' },
						}}
					>
						{theme === 'dark' ? (
							<LightModeIcon sx={{ fontSize: 24 }} />
						) : (
							<DarkModeIcon sx={{ fontSize: 24 }} />
						)}
					</IconButton>
				</div>
          <Bell className="text-gray-300" />
          <Avatar sx={{ bgcolor: "pink" }}>N</Avatar>

          <select className="text-white bg-[#1C2536] border-none focus:ring-0 outline-none rounded">
            <option>Nozina Bozorova</option>
            <option>Sabrina Sultonova</option>
          </select>
        </div>
      </header>

      {/* Main */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="bg-[#1C2536] w-[18%] h-[180] overflow-y-auto">
          <div className="w-[100%] flex flex-col gap-[8px] p-[30px]">
                        <NavLink
                            to="/dashboard"
                            className={({ isActive }) =>
                                `h-[50px] w-[100%] rounded-[4px] flex items-center pl-[16px] gap-[16px] transition duration-200 ${isActive
                                    ? 'bg-white text-black'
                                    : 'text-white hover:bg-white hover:text-black active:bg-white active:text-black'
                                }`
                            }
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                            </svg>
                            Dashboard
                        </NavLink>

                        <NavLink
                            to="/users"
                            className={({ isActive }) =>
                                `h-[50px] w-[100%] rounded-[4px] flex items-center pl-[16px] gap-[16px] transition duration-200 ${isActive
                                    ? 'bg-white text-black'
                                    : 'text-white hover:bg-white hover:text-black active:bg-white active:text-black'
                                }`
                            }
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                            </svg>
                            Users
                        </NavLink>

                        <NavLink
                            to="/products"
                            className={({ isActive }) =>
                                `h-[50px] w-[100%] rounded-[4px] flex items-center pl-[16px] gap-[16px] transition duration-200 ${isActive
                                    ? 'bg-white text-black'
                                    : 'text-white hover:bg-white hover:text-black active:bg-white active:text-black'
                                }`
                            }
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
                            </svg>
                            Products
                        </NavLink>
<NavLink
                            to="/categories"
                            className={({ isActive }) =>
                                `h-[50px] w-[100%] rounded-[4px] flex items-center pl-[16px] gap-[16px] transition duration-200 ${isActive
                                    ? 'bg-white text-black'
                                    : 'text-white hover:bg-white hover:text-black active:bg-white active:text-black'
                                }`
                            }
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
                            </svg>
                            Other
                        </NavLink>
                    </div>

        </aside>

        {/* Контент */}
        <main className="w-[82%] p-6 dark:bg-gray-800 dark:text-white bg-gray-50 ">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;

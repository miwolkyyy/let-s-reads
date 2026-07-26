import { FaBookOpen } from "react-icons/fa";
function Navbar() {
  return (
    <>
      <div className="relative w-screen">
        <div className="navbar h-fit bg-base-300 w-full shadow-sm px-4 py-3 fixed top-0 left-0 z-50">
          <a href="#home" className="btn bg-transparent border-none shadow-none text-xl text-base-200 flex items-center gap-1 hover:bg-transparent hover:border-none">
            let's reads <FaBookOpen />
          </a>
        </div>
      </div>
    </>
  );
}

export default Navbar;

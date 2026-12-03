import { Button } from "./ui/button";
import Profile from "./Profile";
function Navbar({ username }) {
  return (
    <>
      <nav className="bg-purple-200 dark:bg-gray-800 px-4 py-4 ring shadow-xl ring-gray-900/5">
        <h1>NavBar ({username})</h1>
        
      </nav>
      <Profile username={username} />
    </>
  );
}

export default Navbar;

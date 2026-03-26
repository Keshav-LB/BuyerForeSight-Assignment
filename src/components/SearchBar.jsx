import { Search } from "lucide-react";
import "./SearchBar.css";

const SearchBar = ({ onSearch }) => {
  return (
    <div className="search-box">
        <Search size={18} className="icon" />    
        <input
        type="text"
        placeholder="Search by name or email..."
        onChange={(e) => onSearch(e.target.value)}
        />
    </div>
  );
};

export default SearchBar;
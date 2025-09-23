import { useState } from "react";
import { motion } from "framer-motion";

const SearchTurf = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchTerm.trim());
  };

  return (
    <motion.form
      onSubmit={handleSearch}
      className="flex w-full max-w-xl ml-auto mb-8 gap-2"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <input
        type="text"
        placeholder="Search for turfs..."
        className="input input-bordered w-full rounded-lg border-2 border-green-300 focus:border-green-500 focus:ring-4 focus:ring-green-200 bg-white shadow-md transition-all duration-300"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        aria-label="Search for turfs"
      />
      <motion.button
        type="submit"
        className="btn bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg shadow-lg hover:from-emerald-600 hover:to-green-500 transition-transform duration-300 px-6"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Search turfs"
      >
        Search
      </motion.button>
    </motion.form>
  );
};

export default SearchTurf;

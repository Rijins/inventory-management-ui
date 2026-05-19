
import { FaSearch } from 'react-icons/fa'

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className='bg-slate-900 border border-slate-800 mt-6 p-4 rounded-2xl flex items-center gap-4'>

      <FaSearch className='text-slate-400 text-xl' />

      <input
        type='text'
        placeholder='Search products...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className='bg-transparent outline-none text-white w-full text-lg'
      />

    </div>
  )
}

export default SearchBar
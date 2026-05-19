import { FaBoxes } from 'react-icons/fa'

const Navbar = () => {
  return (
    <div className='bg-slate-900 border border-slate-800 px-8 py-5 rounded-2xl flex justify-between items-center shadow-lg'>

      <div className='flex items-center gap-3'>
        <FaBoxes className='text-3xl text-blue-400' />

        <div>
          <h1 className='text-2xl font-bold text-white'>
            Inventory Dashboard
          </h1>

          <p className='text-slate-400 text-sm'>
            Manage products easily
          </p>
        </div>
      </div>

      <button className='bg-blue-500 hover:bg-blue-600 transition-all duration-300 text-white px-5 py-2 rounded-xl'>
        Dashboard
      </button>

    </div>
  )
}

export default Navbar
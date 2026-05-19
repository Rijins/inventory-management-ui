import { FaEdit, FaTrash } from 'react-icons/fa'

const ProductCard = ({
  product,
  deleteProduct,
  editProduct
}) => {

  return (
    <div className='bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg hover:scale-[1.02] transition-all duration-300'>

      <div className='flex justify-between items-start'>

        <div>
          <h2 className='text-2xl font-bold text-white'>
            {product.name}
          </h2>

          <p className='text-slate-400 mt-3'>
            Category: {product.category}
          </p>

          <p className='text-slate-400'>
            Quantity: {product.quantity}
          </p>

          <p className='text-slate-400'>
            Price: ₹{product.price}
          </p>
        </div>

        {
          product.quantity < 5 && (
            <span className='bg-red-500 text-white px-3 py-1 rounded-full text-sm'>
              Low Stock
            </span>
          )
        }

      </div>

      <div className='flex gap-4 mt-6'>

        <button
          onClick={() => editProduct(product)}
          className='bg-blue-500 hover:bg-blue-600 transition-all duration-300 text-white px-4 py-2 rounded-xl flex items-center gap-2'
        >
          <FaEdit /> Edit
        </button>

        <button
          onClick={() => deleteProduct(product.id)}
          className='bg-red-500 hover:bg-red-600 transition-all duration-300 text-white px-4 py-2 rounded-xl flex items-center gap-2'
        >
          <FaTrash /> Delete
        </button>

      </div>

    </div>
  )
}

export default ProductCard
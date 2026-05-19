const ProductForm = ({
  formData,
  handleChange,
  handleSubmit,
  editing
}) => {

  return (
    <div className='bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg'>

      <h2 className='text-2xl font-bold text-white mb-6'>
        {editing ? 'Update Product' : 'Add Product'}
      </h2>

      <form
        onSubmit={handleSubmit}
        className='flex flex-col gap-4'
      >

        <input
          type='text'
          name='name'
          placeholder='Product Name'
          value={formData.name}
          onChange={handleChange}
          className='bg-slate-800 text-white p-4 rounded-xl outline-none border border-slate-700'
          required
        />

        <input
          type='text'
          name='category'
          placeholder='Category'
          value={formData.category}
          onChange={handleChange}
          className='bg-slate-800 text-white p-4 rounded-xl outline-none border border-slate-700'
          required
        />

        <input
          type='number'
          name='price'
          placeholder='Price'
          value={formData.price}
          onChange={handleChange}
          className='bg-slate-800 text-white p-4 rounded-xl outline-none border border-slate-700'
          required
        />

        <input
          type='number'
          name='quantity'
          placeholder='Quantity'
          value={formData.quantity}
          onChange={handleChange}
          className='bg-slate-800 text-white p-4 rounded-xl outline-none border border-slate-700'
          required
        />

        <button className='bg-blue-500 hover:bg-blue-600 transition-all duration-300 text-white p-4 rounded-xl font-semibold text-lg'>
          {editing ? 'Update Product' : 'Add Product'}
        </button>

      </form>

    </div>
  )
}

export default ProductForm
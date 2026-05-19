import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

import Navbar from '../components/Navbar'
import DashboardStats from '../components/DashboardStats'
import SearchBar from '../components/SearchBar'
import ProductForm from '../components/ProductForm'
import ProductCard from '../components/ProductCard'

import {
  addProductAPI,
  getProductsAPI,
  deleteProductAPI,
  updateProductAPI
} from '../services/allApi'

const Home = () => {

  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(false)
  const [editId, setEditId] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: ''
  })

  useEffect(() => {
    getAllProducts()
  }, [])

  const getAllProducts = async () => {

    try {

      const result = await getProductsAPI()

      if (result.status === 200) {
        setProducts(result.data)
      }

    } catch (err) {
      console.log(err)
    }

  }

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      if (editing) {

        const result = await updateProductAPI(
          editId,
          formData
        )

        if (result.status === 200) {

          toast.success('Product Updated')

          setEditing(false)
          setEditId(null)

        }

      } else {

        const result = await addProductAPI(
          formData
        )

        if (result.status === 201) {
          toast.success('Product Added')
        }

      }

      getAllProducts()

      setFormData({
        name: '',
        category: '',
        price: '',
        quantity: ''
      })

    } catch (err) {

      console.log(err)

    }

  }

  const deleteProduct = async (id) => {

    try {

      const result = await deleteProductAPI(id)

      if (result.status === 200) {

        toast.success('Product Deleted')

        getAllProducts()

      }

    } catch (err) {

      console.log(err)

    }

  }

  const editProduct = (product) => {

    setEditing(true)

    setEditId(product.id)

    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      quantity: product.quantity
    })

  }

  const filteredProducts = products.filter(item =>
    item.name?.toLowerCase()
      .includes(search.toLowerCase())
  )

  return (

    <div className='min-h-screen bg-slate-950 p-5'>

      <Navbar />

      <DashboardStats products={products} />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6'>

        <div>

          <ProductForm
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            editing={editing}
          />

        </div>

        <div className='lg:col-span-2'>

          {
            filteredProducts.length === 0 ? (

              <div className='bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center text-slate-400'>
                No Products Found
              </div>

            ) : (

              <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>

                {
                  filteredProducts.map(product => (

                    <ProductCard
                      key={product.id}
                      product={product}
                      deleteProduct={deleteProduct}
                      editProduct={editProduct}
                    />

                  ))
                }

              </div>

            )
          }

        </div>

      </div>

    </div>

  )
}

export default Home
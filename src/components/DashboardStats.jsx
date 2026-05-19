import {
  FaBoxOpen,
  FaExclamationTriangle,
  FaRupeeSign,
  FaLayerGroup
} from 'react-icons/fa'

const DashboardStats = ({ products }) => {

  const totalProducts = products.length

  const lowStock = products.filter(
    item => item.quantity < 5
  ).length

  const totalValue = products.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  const stats = [
    {
      title: 'Total Products',
      value: totalProducts,
      icon: <FaBoxOpen />,
      color: 'text-blue-400'
    },
    {
      title: 'Low Stock',
      value: lowStock,
      icon: <FaExclamationTriangle />,
      color: 'text-red-400'
    },
    {
      title: 'Categories',
      value: [...new Set(
        products.map(item => item.category)
      )].length,
      icon: <FaLayerGroup />,
      color: 'text-green-400'
    },
    {
      title: 'Inventory Value',
      value: `₹${totalValue}`,
      icon: <FaRupeeSign />,
      color: 'text-yellow-400'
    }
  ]

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-6'>

      {
        stats.map((item, index) => (
          <div
            key={index}
            className='bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg'
          >
            <div className='flex justify-between items-center'>

              <div>
                <p className='text-slate-400'>
                  {item.title}
                </p>

                <h2 className='text-3xl font-bold text-white mt-2'>
                  {item.value}
                </h2>
              </div>

              <div className={`text-4xl ${item.color}`}>
                {item.icon}
              </div>

            </div>
          </div>
        ))
      }

    </div>
  )
}

export default DashboardStats
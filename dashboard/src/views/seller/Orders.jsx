import React,{useEffect, useState} from 'react'
import Search from '../components/Search'
import Pagination from '../Pagination'
import { FaEye } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { get_seller_orders } from '../../store/Reducers/OrderReducer'

const Orders = () => {

    const dispatch = useDispatch()
    const [currentPage, setCurrentPage] =useState(1)
    const [searchValue, setSearchValue] = useState('')
    const [parPage, setParPage] = useState(5)

    const { myOrder,totalOrder } = useSelector(state => state.order)
    const { userInfo } = useSelector(state => state.auth)

    useEffect(() => {
        const obj = {
            parPage: parseInt(parPage),
            page: parseInt(currentPage),
            searchValue,
            sellerId: userInfo._id
        }
    
        dispatch(get_seller_orders(obj))
      },[searchValue,currentPage,parPage])
  return (
    <div className='px-2 lg:px-7 pt-5'> 
        <h1 className='text-[#000000] font-semibold text-lg mb-3'>Orders</h1>
        <div className='w-full p-4 bg-[#6a5fdf] rounded-md'>
            <Search setSearchValue={setSearchValue} searchValue={searchValue} setParPage={setParPage} />
            <div className='relative overflow-x-auto mt-5'>
                <table className='w-full text-sm text-left text-[#d0d2d6]'>
                    <thead className='text-sm text-[#d0d2d6] uppercase border-b border-slate-700'>
                    <tr>
                        <th scope='col' className='py-3 px-4'>Order Id</th>
                        <th scope='col' className='py-3 px-4'>Price</th>
                        <th scope='col' className='py-3 px-4'>Payment Status</th>
                        <th scope='col' className='py-3 px-4'>Order Status</th>
                        <th scope='col' className='py-3 px-4'>Date</th>
                        <th scope='col' className='py-3 px-4'>Active</th>
                    </tr>
                    </thead>
                    <tbody>
                        {
                            myOrder.map((d,i) =>
                            <tr key={i}>
                                <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>#{d._id}</td>
                                <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>${d.price}</td>
                                <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{d.payment_status}</td>
                                <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{d.delivery_status}</td>
                                <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{d.date}</td>
                                <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>
                                    <div className='flex justify-start items-center gap-4'>
                                        <Link to={`/seller/dashboard/orders/details/${d._id}`} className='p-[6px] bg-green-500 rounded hover:shadow-lg hover:shadow-green-500/50'><FaEye /></Link>
                                    </div>
                                </td>
                            </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>
            {
                totalOrder <= parPage ? '' : <div className='w-full bottom-4 right-4 justify-end flex  items-center mt-4'>
                <Pagination 
                    pageNumber={currentPage} 
                    setPageNumber={setCurrentPage} 
                    totalItem={totalOrder}
                    parPage={parPage}
                    showItem={3}
                />
            </div>
            }
            
        </div>
    </div>
  )
}

export default Orders
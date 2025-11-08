import React,{useState,useEffect} from 'react'
import { FaEdit } from 'react-icons/fa'
import { FaImage, FaTrash } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import Pagination from '../Pagination'
import {IoMdCloseCircle} from 'react-icons/io'
import { useDispatch, useSelector } from 'react-redux'
import { PropagateLoader } from 'react-spinners'
import { overrideStyle } from '../../utils/utils'
import toast from 'react-hot-toast'
import { categoryAdd,messageClear,get_category } from '../../store/Reducers/categoryReducer'
import Search from './../components/Search';

const Category = () => {

    const dispatch = useDispatch()
    
    const [currentPage, setCurrentPage] =useState(1)
    const [searchValue, setSearchValue] = useState('')
    const [parPage, setParPage] = useState(5)
    const [show, setShow] = useState(false)
    const [imageShow,setImage] = useState('')

    const  { loader,errorMessage,successMessage,categorys }  = useSelector(state => state.category)

    const [state,setState] = useState({
        name: '',
        image: ''
    })

    const imageHandel = (e) => {
        let files = e.target.files
        if(files.length > 0) {
            setImage(URL.createObjectURL(files[0]))
            setState({
                ...state,
                image : files[0]
            })
        }
    } 
    
    const add_category = (e) => {
        e.preventDefault()
        dispatch(categoryAdd(state))
    }

    useEffect(() => {
        if(errorMessage) {
          toast.error(errorMessage)
          dispatch(messageClear())
          
        }
        if(successMessage) {
          toast.success(successMessage)
          dispatch(messageClear())
          setState({
            name : '',
            image : ''
          })
          setImage('')
        }
    },[errorMessage,successMessage])

    useEffect(() =>{
        const obj = {
            parPage: parseInt(parPage),
            page: parseInt(currentPage),
            searchValue
        }
        dispatch(get_category(obj))
    },[searchValue,currentPage,parPage])

  return (
    <div className='px-2 lg:px-7 pt-5'>
        <div className='flex lg:hidden justify-between items-center mb-5 p-4 bg-[#6a5fdf] rounded-md'>
            <h1 className='text-[#d0d2d6] font-semibold text-lg'>Category</h1>
            <button onClick={() => setShow(true)} className='bg-red-500 shadow-lg hover:shadow-red-500/40 px-4 py-2 cursor-pointer
             text-white rounded-sm text-sm'>Add</button>
        </div>
        <div className='flex flex-wrap w-full'>
            <div className='w-full lg:w-7/12'>
                <div className='w-full p-4 bg-[#6a5fdf] rounded-md'>
                    <Search setParPage={setParPage} setSearchValue={setSearchValue} searchValue={searchValue}/>
                    <div className='relative overflow-x-auto'>
                        <table className='w-full text-sm text-left text-[#d0d2d6]'>
                            <thead className='text-sm text-[#d0d2d6] uppercase border-b border-slate-700'>
                            <tr>
                                <th scope='col' className='py-3 px-4'>No</th>
                                <th scope='col' className='py-3 px-4'>Image</th>
                                <th scope='col' className='py-3 px-4'>Name</th>
                                <th scope='col' className='py-3 px-4'>Active</th>
                            </tr>
                            </thead>
                            <tbody>
                                {
                                    categorys.map((d,i) =>
                                    <tr key={i}>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{i+1}</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>
                                            <img className='w-[45px] h-[45px]' src={d.image} alt='img' />
                                        </td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{d.name}</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>
                                            <div className='flex justify-start items-center gap-4'>
                                                <Link className='p-[6px] bg-yellow-500 rounded hover:shadow-lg hover:shadow-yellow-500/50'><FaEdit /></Link>
                                                <Link className='p-[6px] bg-red-500 rounded hover:shadow-lg hover:shadow-red-500/50'><FaTrash /></Link>
                                            </div>
                                        </td>
                                    </tr>
                                    )
                                }
                            </tbody>
                        </table>
                    </div>
                    <div className='w-full bottom-4 right-4 justify-end flex  items-center mt-4'>
                        <Pagination 
                            pageNumber={currentPage} 
                            setPageNumber={setCurrentPage} 
                            totalItem={50}
                            parPage={parPage}
                            showItem={3}
                        />
                    </div>
                </div>
            </div>
            <div className={`w-[320px] lg:w-5/12 translate-x-100 lg:relative lg:right-0 fixed
                 ${show ? 'right-0' : '-right-[340px]'} z-50 top-0 transition-all duration-500`}>
                <div className='w-full pl-5'>
                    <div className='bg-[#6a5fdf] h-screen lg:h-auto px-3 py-2 lg:rounded-md text-[#d0d2d6]'>
                        <div className='flex justify-between items-center mb-4 lg:mb-0'>
                            <h1 className='text-[#d0d2d6] font-semibold text-xl w-full mb-4 text-center'>Add Category</h1>
                            <div onClick={() => setShow(false)} className='block lg:hidden'>
                                <IoMdCloseCircle />
                            </div>
                        </div>
                        <form onSubmit={add_category}>
                            <div className='flex flex-col w-full gap-1 mb-3'>
                                <label htmlFor='name' >Category Name</label>
                                <input defaultValue={state.name} onChange={(e) => setState({...state,name : e.target.value})} type='text' id='name' className='px-4 py-2 focus:border-indigo-500 outline-none
                                bg-[#ffffff] border border-slate-700 rounded-md text-[#000000]' name='category_name' placeholder='Category Name' />
                            </div>
                            <div>
                                <label htmlFor='image' className='flex hover:border-red-500 w-full border-[#d0d2d6] justify-center items-center flex-col h-[238px] cursor-pointer border border-dashed'>
                                    {
                                        imageShow ? <img className='w-full h-full' src={imageShow} /> : <>
                                            <span><FaImage /></span>
                                            <span>Select Image</span>
                                        </>

                                    }
                                </label>
                                <input onChange={imageHandel} type='file' name='image' id='image' className='hidden' />
                                <div className='mt-4'>
                                    <button disabled={loader ? true : false} className='bg-red-800  w-full hover:shadow-red-300/50 hover:shadow-lg text-white rounded-md px-7 py-2 mb-3'>
                                        {
                                            loader ? <PropagateLoader cssOverride={overrideStyle} color='white' /> : 'Add Category'
                                        }      
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Category
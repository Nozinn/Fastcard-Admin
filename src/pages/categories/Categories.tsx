import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteCategory, getCategory } from '../../reducers/categorySlice'
import { Link } from 'react-router-dom'
import { Button } from '@mui/material'
import Search from '../../components/Search'

const Categories = () => {
	const { categoryData } = useSelector(state => state.category)
	const dispatch = useDispatch()
	const [search, setSearch] = useState('')

	const filterCategoryData = Array.isArray(categoryData)
		? categoryData.filter(elem =>
				elem.categoryName.toLowerCase().includes(search.toLowerCase())
		  )
		: []

	useEffect(() => {
		dispatch(getCategory())
	}, [dispatch])

	return (
		<div className='p-[40px]'>
			<div className='flex justify-between items-center'>
				<div className='flex items-center gap-6'>
					<Link to={'categories'}>
						<p className='text-[20px] py-[5px] px-[15px] text-blue-800 bg-blue-200 rounded-[6px]'>
							Categories
						</p>
					</Link>
					<Link to={'brands'}>
						<p className='text-[20px] py-[5px] px-[15px]  text-gray-700 hover:text-blue-800 hover:bg-blue-200 rounded-[6px] transition'>
							Brands
						</p>
					</Link>
					<Link to={'banners'}>
						<p className='text-[20px] py-[5px] px-[15px] text-gray-700 hover:text-blue-800 hover:bg-blue-200 rounded-[6px] transition'>
							Banners
						</p>
					</Link>
				</div>
				<Button variant='contained'>+ Add new</Button>
			</div>

			<div className='py-[50px]'>
				<Search value={search} onChange={e => setSearch(e.target.value)} />
			</div>

			<div className='grid grid-cols-5 gap-[50px]'>
				{filterCategoryData.map(el => (
					<div
						key={el.id}
						className='p-[20px] rounded-[5px] border dark:border-none dark:bg-[#1C2536] dark:shadow-2xl border-gray-300 '
					>
						<div className='flex justify-between items-start '>
							<img
								src={`http://37.27.29.18:8002/images/${el.categoryImage}`}
								alt='CategoryImage'
								className='w-[100px] h-[100px] object-cover rounded'
							/>
							<div className='grid grid-cols-1 gap-[10px]'>
								<button className='cursor-pointer active:scale-95 text-[#1E5EFF] transition mt-2'>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='currentColor'
									className='size-6'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10'
									/>
								</svg>
							</button>
							<button
								onClick={() => dispatch(deleteCategory(el.id))}
								className='text-red-500 cursor-pointer active:scale-95 transition'
							>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='currentColor'
									className='size-6'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0'
									/>
								</svg>
							</button>
							</div>
						</div>
						<h3 className='text-lg font-medium mt-[20px]'>{el.categoryName}</h3>
					</div>
				))}
			</div>
		</div>
	)
}

export default Categories

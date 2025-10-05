import { Button, Checkbox, TablePagination } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Search from '../../components/Search'
import iconEdit from '../../assets/color.svg'
import iconDelete from '../../assets/Vector (6).svg'
import { useDispatch, useSelector } from 'react-redux'
import { deleteProducts, getProducts } from '../../reducers/productSlice'

const Products = () => {
	const label = { inputProps: { 'aria-label': 'Checkbox demo' } }
	const { productData } = useSelector((state: any) => state.products)
	const dispatch = useDispatch()
	const [search, setSearch] = useState('')
	const [page, setPage] = useState(0)
	const [rowsPerPage, setRowsPerPage] = useState(5)

	const handleChangePage = (event: unknown, newPage: number) => {
		setPage(newPage)
	}

	const handleChangeRowsPerPage = (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		setRowsPerPage(parseInt(event.target.value, 10))
		setPage(0)
	}

	useEffect(() => {
		dispatch(getProducts())
	}, [dispatch])

	console.log('productData', productData)

	// Access the products array from productData
	const products = productData?.products || []

	return (
		<div className='px-[40px] py-[40px]'>
			<div className='flex justify-between items-center'>
				<h1 className='text-[45px] font-bold'>Products</h1>
				<Button variant='contained'> + Add to cart</Button>
			</div>
			<div className='flex items-center justify-between mt-[45px]'>
				<div>
					<Search
						value={search}
						onChange={(e: any) => setSearch(e.target.value)}
					/>
					{/* <Select/> */}
				</div>
				<div className='flex items-center gap-[13px]'>
					<div className='py-[12px] px-[14px] border rounded-[7px] border-gray-300 cursor-pointer'>
						<img src={iconEdit} alt='icon' />
					</div>
					<div className='py-[12px] px-[14px] border rounded-[7px] border-gray-300 cursor-pointer'>
						<img src={iconDelete} alt='icon' />
					</div>
				</div>
			</div>

			<div>
				<table className='min-w-full mt-[40px]  dark:bg-[#1C2536]'>
					<thead className='text-[#5A607F] text-[17px] border-b-2 border-[#d5d7e6] dark:border-gray-600'>
						<tr>
							<th className='px-6 py-3 text-left'>
								<div className='flex items-center text-left'>
									<Checkbox {...label} defaultChecked />
									<p>Product</p>
								</div>
							</th>
							<th className='px-6 py-3 text-center'>Inventory</th>
							<th className='px-6 py-3 text-center'>Category</th>
							<th className='px-6 py-3 text-center'>Price</th>

							<th className='px-6 py-3 text-left'>Actions</th>
						</tr>
					</thead>
					<tbody className='mt-[30px] dark:border-gray-600  dark:bg-[#1C2536]'>
						{products
							?.filter(elem =>
								elem.productName.toLowerCase().includes(search.toLowerCase())
							).slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
							.map(elem => {
								return (
									<tr
										key={elem.id}
										className='bg-[#FAFAFA] border-b-2 border-gray-200  dark:border-gray-600  dark:bg-[#1C2536]'
									>
										<td className='px-6 py-4 text-left'>
											<div className='flex items-center'>
												<Checkbox {...label} defaultChecked />
												<img
													src={`http://37.27.29.18:8002/images/${elem.image}`}
													alt='image'
													className='w-[48px] h-[48px] rounded-[3px] mx-[20px]'
												/>
												<p>{elem.productName}</p>
											</div>
										</td>
										<td className='px-6 py-4 text-center'>{elem.quantity}</td>
										<td className='px-6 py-4 text-center'>
											{elem.categoryName}
										</td>
										<td className='px-6 py-4 text-center'>${elem.price}</td>

										<td className='px-6 py-4 text-center'>
											<div className='flex items-center gap-[30px]'>
												<button className='cursor-pointer active:scale-95 text-[#1E5EFF]  transition'>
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
													onClick={() => dispatch(deleteProducts(elem.id))}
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
										</td>
									</tr>
								)
							})}
					</tbody>
				</table>
				<div className='flex justify-end mt-4'>
					<TablePagination
						rowsPerPageOptions={[5, 10, 25]}
						component='div'
						count={productData?.length || 0}
						rowsPerPage={rowsPerPage}
						page={page}
						onPageChange={handleChangePage}
						onRowsPerPageChange={handleChangeRowsPerPage}
						className='dark:invert'
					/>
				</div>
			</div>
		</div>
	)
}

export default Products

import { Box, Modal, TablePagination } from '@mui/material'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
	addBanner,
	deleteBanner,
	editBanner,
	getBanner,
} from '../../reducers/subcategorySlice'

const modalStyle = {
	position: 'absolute' as 'absolute',
	top: '50%',
	left: '50%',
	transform: 'translate(-50%, -50%)',
	width: 400,
	bgcolor: 'background.paper',
	border: '2px solid #000',
	boxShadow: 24,
	p: 4,
	borderRadius: '8px',
}

const Banners = () => {
	const { bannerData } = useSelector((state: any) => state.banner)
	const dispatch = useDispatch()
	const [page, setPage] = useState(0)
	const [rowsPerPage, setRowsPerPage] = useState(8)
	const [addBannerName, setAddBannerName] = useState('')
	const [editBannerName, setEditBannerName] = useState('')
	const [editId, setEditId] = useState<number | null>(null)
	const [openModal, setOpenModal] = useState(false)
	const [categoryId, setCategoryId] = useState(null)

	useEffect(() => {
		dispatch(getBanner())
	}, [dispatch])

	const handleChangePage = (event: unknown, newPage: number) => setPage(newPage)
	const handleChangeRowsPerPage = (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		setRowsPerPage(parseInt(event.target.value, 10))
		setPage(0)
	}

	const handleAddBanner = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		if (!addBannerName.trim()) return
		dispatch(addBanner(addBannerName)).then(() => dispatch(getBanner()))
		setAddBannerName('')
	}

	const handleOpenModal = (id: number, name: string) => {
		setEditId(id)
		setEditBannerName(name)
		setOpenModal(true)
	}

	const handleCloseModal = () => {
		setOpenModal(false)
		setEditId(null)
		setEditBannerName('')
	}

	const handleEditBanner = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		if (!editBannerName.trim() || editId === null) return
		dispatch(
			editBanner({
				Id: editId,
				SubCategoryName: editBannerName,
				CategoryId: +categoryId,
			})
		).then(() => dispatch(getBanner()))
		handleCloseModal()
	}

	return (
		<div className='p-[40px]'>
			<div className='flex items-center gap-6'>
				<Link to={'categories'}>
					<p className='text-[20px] text-gray-700 hover:text-blue-800 hover:bg-blue-200  py-[5px] px-[15px]  rounded-[6px]'>
						Categories
					</p>
				</Link>
				<Link to={'brands'}>
					<p className='text-[20px] py-[5px] px-[15px] text-gray-700 hover:text-blue-800 hover:bg-blue-200  rounded-[6px] transition'>
						Brands
					</p>
				</Link>
				<Link to={'banners'}>
					<p className='text-[20px] py-[5px] px-[15px] text-blue-800 bg-blue-200 rounded-[6px] transition'>
						Banners
					</p>
				</Link>
			</div>

			<div className='flex items-start gap-[100px]'>
				{/* Таблица баннеров */}
				<div>
					<table className='w-[550px] mt-[40px] dark:bg-[#1C2536]'>
						<thead className='text-[#5A607F] text-[17px] border-b-2 border-[#d5d7e6] dark:border-gray-600'>
							<tr>
								<th className='px-6 py-3 text-start'>Banners</th>
								<th className='px-6 py-3 text-end'>Actions</th>
							</tr>
						</thead>
						<tbody className='mt-[30px] dark:bg-[#1C2536]'>
							{bannerData
								?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
								.map((banner: any) => (
									<tr
										key={banner.id}
										className='bg-[#FAFAFA] border-b-2 border-gray-200 dark:border-gray-600  dark:bg-[#1C2536]'
									>
										<td className='px-6 py-4 text-start'>
											{banner.subCategoryName}
										</td>
										<td className='px-4 py-4 text-end w-[40px]'>
											<div className='flex items-center gap-[10px]'>
												{/* Edit Icon */}
												<button
													onClick={() =>
														handleOpenModal(banner.id, banner.subCategoryName)
													}
													className='cursor-pointer active:scale-95 text-[#1E5EFF] transition'
												>
													<svg
														xmlns='http://www.w3.org/2000/svg'
														fill='none'
														viewBox='0 0 24 24'
														strokeWidth={1.5}
														stroke='currentColor'
														className='w-6 h-6'
													>
														<path
															strokeLinecap='round'
															strokeLinejoin='round'
															d='m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10'
														/>
													</svg>
												</button>

												{/* Delete Icon */}
												<button
													onClick={() => dispatch(deleteBanner(banner.id))}
													className='text-red-500 cursor-pointer active:scale-95 transition'
												>
													<svg
														xmlns='http://www.w3.org/2000/svg'
														fill='none'
														viewBox='0 0 24 24'
														strokeWidth={1.5}
														stroke='currentColor'
														className='w-6 h-6'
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
								))}
						</tbody>
					</table>

					<div className='flex justify-end mt-4 dark:invert'>
						<TablePagination
							rowsPerPageOptions={[5, 8, 10, 25]}
							component='div'
							count={bannerData?.length || 0}
							rowsPerPage={rowsPerPage}
							page={page}
							onPageChange={handleChangePage}
							onRowsPerPageChange={handleChangeRowsPerPage}
						/>
					</div>
				</div>

				{/* Add Banner */}
				<div className='w-[700px] p-[30px] border-2 border-gray-300 rounded-[7px] mt-[50px]'>
					<h3 className='font-bold text-[30px]'>Add new Banner</h3>
					<form
						onSubmit={handleAddBanner}
						className='mt-[30px] grid grid-cols-1 gap-[20px]'
					>
						<TextField
							label='Banner name'
							variant='outlined'
							value={addBannerName}
							onChange={e => setAddBannerName(e.target.value)}
							className='dark:invert'
						/>
						<Button type='submit' variant='contained'>
							Create
						</Button>
					</form>
				</div>
			</div>

			{/* Edit Modal */}
			<Modal open={openModal} className='' onClose={handleCloseModal}>
				<Box sx={modalStyle} className=''>
					<h2 className='text-[20px] font-bold mb-4'>Edit Banner</h2>
					<form onSubmit={handleEditBanner} className='flex flex-col gap-4 '>
						<TextField
							label='Banner name'
							variant='outlined'
							value={editBannerName}
							onChange={e => setEditBannerName(e.target.value)}
							fullWidth
						/>
						<TextField
							label='Banner name'
							variant='outlined'
							value={categoryId}
							onChange={e => setCategoryId(e.target.value)}
							fullWidth
							 
						/>
						<div className='flex justify-end gap-4'>
							<Button variant='outlined' onClick={handleCloseModal}>
								Cancel
							</Button>
							<Button type='submit' variant='contained'>
								Update
							</Button>
						</div>
					</form>
				</Box>
			</Modal>
		</div>
	)
}

export default Banners

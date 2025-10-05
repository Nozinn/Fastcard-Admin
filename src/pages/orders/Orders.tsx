import { Button } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Checkbox, TablePagination } from '@mui/material'
import iconEdit from '../../assets/color.svg'
import iconDelete from '../../assets/Vector (6).svg'
import Search from '../../components/Search'
import { useDispatch, useSelector } from 'react-redux'
import { deleteUser, getUsers } from '../../reducers/userSlice'
import Selector from '../../components/Selector'

const Orders = () => {
	const label = { inputProps: { 'aria-label': 'Checkbox demo' } }

	const { userData, isLoading, error } = useSelector(state => state.users)

	const dispatch = useDispatch()

	const [search, setSearch] = useState('')
	const [select, setSelect] = useState('')

	const filterUserData = userData?.filter((el: any) => {
		const searchUser = el.userName.toLowerCase().includes(search.toLowerCase())
		const selectRoles = select === '' || el.userRoles?.some((role: any) => String(role.name) === select)
		return searchUser && selectRoles
	})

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
		dispatch(getUsers())
	}, [dispatch])
	return (
		<div className='px-[40px] py-[40px]'>
			<div className='flex justify-between items-center'>
				<h1 className='text-[45px] font-bold'>Orders</h1>
				<Button variant='contained'> + Add order</Button>
			</div>
			<div className='flex items-center justify-between mt-[45px]'>
				<div className='flex gap-[40px]'>
					<Search value={search} onChange={(e: any) => setSearch(e.target.value) } />
					<Selector value={select} onChange={(e: any) => setSelect(e.target.value)}/>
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

			<div className=''>
				<table className='min-w-full mt-[40px] dark:bg-[#1C2536]'>
					<thead className='text-[#5A607F] text-[17px] border-b-2 border-[#d5d7e6] dark:border-gray-600'>
						<tr>
							<th className='px-6 py-3 text-left'>
								<div className='flex items-center text-left'>
									<Checkbox {...label} defaultChecked />
									<p>Order</p>
								</div>
							</th>
							<th className='px-6 py-3 text-center'>Date</th>
							<th className='px-6 py-3 text-center'>Customer</th>
							<th className='px-6 py-3 text-center'>Roles</th>
							<th className='px-6 py-3 text-left'>Actions</th>
						</tr>
					</thead>
					<tbody className='mt-[30px] dark:bg-[#1C2536]'>
						{filterUserData
							?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
							.map((user: any) => {
								return (
									<tr
										key={user.id}
										className='bg-[#FAFAFA] border-b-2 border-gray-200 dark:border-gray-600  dark:bg-[#1C2536]'
									>
										<td className='px-6 py-4 text-left'>
											<div className='flex items-center'>
												<Checkbox {...label} defaultChecked />
												<p>{user.userName}</p>
											</div>
										</td>
										<td className='px-6 py-4 text-center'>{user.dob}</td>
										<td className='px-6 py-4 text-center'>${user.dob}</td>
										<td className='px-6 py-4 text-center'>
											<div>
												{user.userRoles?.map((role: any) => (
													<span key={role.id} className='px-[25px] py-[5px] text-center text-[#0f3cdc] bg-[#97e1fe] rounded-[6px]'>{role.name}</span>
												))}
											</div>
										</td>
										<td className='px-6 py-4 text-center'>
											<div className='flex items-center gap-[30px]'>
												<button className='cursor-pointer active:scale-95 transition'>
													<img src={iconEdit} alt='icon' />
												</button>
												<button className='cursor-pointer active:scale-95 transition'>
													<img onClick={() => dispatch(deleteUser(user.userId))} src={iconDelete} alt='icon' />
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
						count={userData?.length || 0}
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

export default Orders

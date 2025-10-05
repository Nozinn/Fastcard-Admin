import { Button, IconButton, InputAdornment, TextField } from '@mui/material'
import { jwtDecode } from 'jwt-decode'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from '../../../public/logo.svg'
import bgGradient from '../../assets/gradient-bg.svg'
import { AxiosNozina, SaveToken } from '../../utils/token'

const Login = () => {
	const [userName, setUserName] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
	const [errorUser, setErrorUser] = useState('')
	const navigate = useNavigate()

	const [show, setShow] = useState(false)
	const toggle = () => setShow(prev => !prev)

	async function Login(user: object) {
		try {
			setLoading(true)
			const { data } = await AxiosNozina.post(`/Account/login`, user)
			SaveToken(data.data)
			let decoded = jwtDecode(data.data)[
				'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'
			]
			if (decoded == 'SuperAdmin' || decoded == 'admin') {
				setTimeout(() => {
					setLoading(false)
					navigate('/')
				}, 1000)
			} else {
				setErrorUser("You're not admin")
				setLoading(false)
				console.error('ERROR')
			}
		} catch (error) {
			setError('Invalid password or username')
			setLoading(false)
			console.log(error)
		}
	}

	const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		Login({ userName, password })
	}

	return (
		<div className='w-[100%] flex'>
			<div className='w-[53%] h-[140vh] bg-[#1C2536]'>
				<img src={bgGradient} alt='bgGradient' className='w-[100%]' />
				<div className='absolute top-[40%] left-[5%]'>
					<p className='text-[36px] text-[#FFFFFF]'>Welcome to admin panel</p>
					<img src={logo} alt='logo' className='w-[480px]' />
				</div>
			</div>
			<div className='w-[47%] h-[140vh]'>
				<div className='p-[150px]'>
					<h1 className='text-[55px] font-bold'>Log in</h1>

					<form
						onSubmit={handleLogin}
						className='grid grid-cols-1 gap-[20px] mt-[40px]'
					>
						{/* Email */}

						<TextField
							id='outlined-email'
							value={userName}
							onChange={(e: any) => setUserName(e.target.value)}
							label='Email'
							variant='outlined'
						/>

						<TextField
							id='outlined-password'
							label='Password'
							variant='outlined'
							type={show ? 'text' : 'password'}
							autoComplete='current-password'
							fullWidth
							value={password}
							onChange={(e: any) => setPassword(e.target.value)}
							InputProps={{
								endAdornment: (
									<InputAdornment position='end'>
										<IconButton
											onClick={toggle}
											onMouseDown={(e: any) => e.preventDefault()}
											edge='end'
											aria-label={show ? 'Скрыть пароль' : 'Показать пароль'}
											title={show ? 'Скрыть пароль' : 'Показать пароль'}
											size='small'
										>
											{show ? <EyeOff size={20} /> : <Eye size={20} />}
										</IconButton>
									</InputAdornment>
								),
							}}
						/>

						<Button variant='text' sx={{ paddingTop: '15px' }}>
							Forgot password?
						</Button>
						<Button
							variant='contained'
							sx={{ paddingTop: '15px', paddingBottom: '15px' }}
							type='submit'
						>
							Log in
						</Button>
					</form>
				</div>
			</div>
		</div>
	)
}

export default Login

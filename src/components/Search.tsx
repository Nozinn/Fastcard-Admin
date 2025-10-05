import SearchIcon from '@mui/icons-material/Search'
import IconButton from '@mui/material/IconButton'
import InputBase from '@mui/material/InputBase'
import Paper from '@mui/material/Paper'

export default function Search({
	value,
	onChange,
}: {
	value: string
	onChange: () => void
}) {
	return (
		<Paper
			component='form'
			sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: 400 }}
			className='dark:invert'
		>
			<InputBase
				sx={{ ml: 1, flex: 1 }}
				placeholder='Search...'
				value={value}
				onChange={onChange}
				inputProps={{ 'aria-label': 'search google maps' }}
			/>
			<IconButton type='button' sx={{ p: '10px' }} aria-label='search'>
				<SearchIcon />
			</IconButton>
		</Paper>
	)
}

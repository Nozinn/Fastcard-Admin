import Box from '@mui/material/Box'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import "./style.css"
const Selector = ({
	value,
	onChange,
}: {
	value: string
	onChange: () => void
}) => {
	return (
		<div>
			<div>
				<Box sx={{ minWidth: 313 }}>
					<FormControl fullWidth>
						<InputLabel id='demo-simple-select-label'>Roles</InputLabel>
						<Select
							labelId='demo-simple-select-label'
							id='demo-simple-select'
							value={value}
							label='Roles'
							onChange={onChange}
							sx={{
								paddingTop: '5px',
							}}
						>
							<MenuItem value=''>All</MenuItem>
							<MenuItem value='SuperAdmin'>Super-admin</MenuItem>
							<MenuItem value='Admin'>Admin</MenuItem>
							<MenuItem value='User'>User</MenuItem>
						</Select>
					</FormControl>
				</Box>
			</div>
		</div>
	)
}

export default Selector

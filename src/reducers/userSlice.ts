import { createSlice } from './../../node_modules/@reduxjs/toolkit/src/createSlice';
import { createAsyncThunk } from './../../node_modules/@reduxjs/toolkit/src/createAsyncThunk';
import { AxiosNozina } from '../utils/token'
export const getUsers = createAsyncThunk('userData/getUsers', async () => {
	try {
		const {data} = await AxiosNozina.get(`/UserProfile/get-user-profiles`)
		return data.data
	} catch (error) {
		console.error(error)
	}
})

export const deleteUser = createAsyncThunk('userData/deleteUser', async (id, {dispatch}) => {
	try {
		await AxiosNozina.delete(`/UserProfile/delete-user?id=${id}`)
		dispatch(getUsers())
	} catch (error) {
		console.error(error)
	}
})

// export const deleteRoles = createAsyncThunk('userData/deleteRoles', async () => {
// 	try {
		
// 	} catch (error) {
// 		console.error(error)
// 	}
// })


const initialState = {
	isLoading: false,
	error: null,
	userData: []
}

export const userSlice = createSlice({
	name: 'users',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
		.addCase(getUsers.pending, state => {
			state.isLoading = true
			state.error = null
		})
		.addCase(getUsers.fulfilled, (state, action) => {
			state.isLoading = false
			state.userData = action.payload
			state.error = null
		})
		.addCase(getUsers.rejected, (state, action) => {
			state.isLoading = false
			state.error = action.error.message
		})
	}
})

export default userSlice.reducer
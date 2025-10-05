import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { AxiosNozina } from '../utils/token'

export const getCategory = createAsyncThunk('categoryData/getCategory', async () => {
	try {
		const {data} = await AxiosNozina.get(`/Category/get-categories`) 
		return data.data
	} catch (error) {
		console.error(error)
	}
})

export const deleteCategory = createAsyncThunk('categoryData/deleteCategory', async (id, {dispatch}) => {
	try {
		await AxiosNozina.delete(`/Category/delete-category?id=${id}`)
		dispatch(getCategory())
	} catch (error) {
		console.error(error)
	}
})



const initialState = {
	isLoading: false,
	error: null,
	categoryData: []
}

export const categorySlice = createSlice({
	name: 'category',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
		.addCase(getCategory.pending, state => {
			state.isLoading = true
			state.error = null
		})
		.addCase(getCategory.fulfilled, (state, action) => {
			state.isLoading = false
			state.categoryData = action.payload
			state.error = null
		})
		.addCase(getCategory.rejected, (state, action) => {
			state.isLoading = false
			state.error = action.error.message
		})
	}
})

export default categorySlice.reducer
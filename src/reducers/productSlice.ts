import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { AxiosNozina } from '../utils/token'

export const getProducts = createAsyncThunk('productData/getProduct', async () => {
	try {
		const {data} = await AxiosNozina.get(`/Product/get-products`) 
		return data.data
	} catch (error) {
		console.error(error)
	}
})

export const deleteProducts = createAsyncThunk('productData/deleteProducts', async (id, {dispatch}) => {
	try {
		await AxiosNozina.delete(`/Product/delete-product?id=${id}`)
		dispatch(getProducts())
	} catch (error) {
		console.error(error)
	}
})


const initialState = {
	isLoading: false,
	error: null,
	productData: []
}

export const productSlice = createSlice({
	name: 'products',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
		.addCase(getProducts.pending, state => {
			state.isLoading = true
			state.error = null
		})
		.addCase(getProducts.fulfilled, (state, action) => {
			state.isLoading = false
			state.productData = action.payload
			state.error = null
		})
		.addCase(getProducts.rejected, (state, action) => {
			state.isLoading = false
			state.error = action.error.message
		})
	}
})

export default productSlice.reducer
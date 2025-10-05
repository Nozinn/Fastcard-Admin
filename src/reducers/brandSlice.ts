import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { AxiosNozina } from '../utils/token'

export const getBrand = createAsyncThunk('brand/getBrand', async () => {
	try {
		const { data } = await AxiosNozina.get(`/Brand/get-brands`)
		return data.data
	} catch (error: any) {
		console.error(error)
		throw error
	}
})

export const deleteBrand = createAsyncThunk(
	'brand/deleteBrand',
	async (id: number, { dispatch }) => {
		try {
			await AxiosNozina.delete(`/Brand/delete-brand?id=${id}`)
			dispatch(getBrand())
		} catch (error: any) {
			console.error(error)
			throw error
		}
	}
)

export const addBrand = createAsyncThunk(
	'brand/addBrand',
	async (brandName: string, { dispatch }) => {
		try {
			const { data } = await AxiosNozina.post(`/Brand/add-brand?BrandName=${brandName}`)
			dispatch(getBrand())
			return data.data
		} catch (error: any) {
			console.error(error)
			throw error
		}
	}
)

export const editBrand = createAsyncThunk(
	'brand/editBrand',
	async ({ id, brandName }: { id: number; brandName: string }, { dispatch }) => {
		try {
			const { data } = await AxiosNozina.put(
				`/Brand/update-brand?Id=${id}&BrandName=${brandName}`
			)
			dispatch(getBrand())
			return data.data
		} catch (error: any) {
			console.error(error)
			throw error
		}
	}
)

const initialState = {
	isLoading: false,
	error: null as string | null,
	brandData: [] as Array<{ id: number; brandName: string }>
}

export const brandSlice = createSlice({
	name: 'brand',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(getBrand.pending, state => {
				state.isLoading = true
				state.error = null
			})
			.addCase(getBrand.fulfilled, (state, action) => {
				state.isLoading = false
				state.brandData = action.payload
				state.error = null
			})
			.addCase(getBrand.rejected, (state, action) => {
				state.isLoading = false
				state.error = action.error.message ?? 'Ошибка'
			})
	}
})

export default brandSlice.reducer

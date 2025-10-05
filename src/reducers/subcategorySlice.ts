import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { AxiosNozina } from '../utils/token'

export const getBanner = createAsyncThunk('banner/getBanner', async () => {
	try {
		const { data } = await AxiosNozina.get(`/SubCategory/get-sub-category`)
		return data.data
	} catch (error: any) {
		console.error(error)
		throw error
	}
})

export const deleteBanner = createAsyncThunk(
	'banner/deleteBanner',
	async (id: number, { dispatch }) => {
		try {
			await AxiosNozina.delete(`/SubCategory/delete-sub-category?id=${id}`)
			dispatch(getBanner())
		} catch (error: any) {
			console.error(error)
			throw error
		}
	}
)

export const addBanner = createAsyncThunk(
	'banner/addBanner',
	async (name: string, { dispatch }) => {
		try {
			await AxiosNozina.post(`/SubCategory/add-sub-category?Name=${name}`)
			dispatch(getBanner())
		} catch (error: any) {
			console.error(error)
			throw error
		}
	}
)

export const editBanner = createAsyncThunk(
	'banner/editBanner',
	async (
		{ Id, SubCategoryName, CategoryId }: { id: number; CategoryId: number; SubCategoryName: string },
		{ dispatch }
	) => {
		try {
			await AxiosNozina.put(
				`/SubCategory/update-sub-category?Id=${Id}&CategoryId=${CategoryId}&SubCategoryName=${SubCategoryName}`
			)
			dispatch(getBanner())
		} catch (error: any) {
			console.error(error)
			throw error
		}
	}
)

const initialState = {
	isLoading: false,
	error: null as string | null,
	bannerData: [] as Array<{ id: number; name: string }>,
}

export const bannerSlice = createSlice({
	name: 'banner',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(getBanner.pending, state => {
				state.isLoading = true
				state.error = null
			})
			.addCase(getBanner.fulfilled, (state, action) => {
				state.isLoading = false
				state.bannerData = action.payload
				state.error = null
			})
			.addCase(getBanner.rejected, (state, action) => {
				state.isLoading = false
				state.error = action.error.message ?? 'Ошибка'
			})
			.addCase(addBanner.pending, state => {
				state.isLoading = true
			})
			.addCase(addBanner.fulfilled, state => {
				state.isLoading = false
			})
			.addCase(addBanner.rejected, (state, action) => {
				state.isLoading = false
				state.error = action.error.message ?? 'Ошибка при добавлении'
			})

			.addCase(editBanner.pending, state => {
				state.isLoading = true
			})
			.addCase(editBanner.fulfilled, state => {
				state.isLoading = false
			})
			.addCase(editBanner.rejected, (state, action) => {
				state.isLoading = false
				state.error = action.error.message ?? 'Ошибка при редактировании'
			})
	},
})

export default bannerSlice.reducer

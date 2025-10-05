import { configureStore } from '@reduxjs/toolkit'
import  userSlice  from '../reducers/userSlice'
import  productSlice  from '../reducers/productSlice'
import categorySlice  from '../reducers/categorySlice'
import brandSlice from '../reducers/brandSlice'
import  bannerSlice  from '../reducers/subcategorySlice'

export const store = configureStore({
  reducer: {
	users: userSlice,
  products: productSlice,
  category: categorySlice,
  brand: brandSlice,
  banner: bannerSlice,
  },
})


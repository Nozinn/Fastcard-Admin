import { Route, Routes } from 'react-router-dom'
import Banners from './pages/Banners/Banners'
import Brands from './pages/brands/Brands'
import Categories from './pages/categories/Categories'
import Dashboard from './pages/dashboard/Dashboard'
import DetailProducts from './pages/detailProduct/DetailProduct'
import Layout from './pages/Layout/Layout'
import LogIn from './pages/login/LogIn'
import Orders from './pages/orders/Orders'
import Products from './pages/products/Products'

const App = () => {
	return (
		<div>
			<Routes>
				<Route path='/login' element={<LogIn />} />
				<Route path='/' element={<Layout />}>
					<Route index={true} element={<Dashboard />} />
					<Route path='users' element={<Orders />} />
					<Route path='products' element={<Products />} />
					<Route path='detail-products' element={<DetailProducts />} />
					<Route path='categories' element={<Categories />} />
					<Route path='categories/brands' element={<Brands />} />
					<Route path='categories/banners' element={<Banners />} />
				</Route>
			</Routes>
		</div>
	)
}

export default App

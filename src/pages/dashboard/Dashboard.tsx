import React from 'react'
import pic1 from '../../assets/div.MuiBox-root.svg'
import pic2 from '../../assets/iconly-glass-discount.svg.svg'
import pic3 from '../../assets/div.MuiBox-root (1).svg'
import { ArrowRight } from 'lucide-react'
import creme from '../../assets/creme.svg'
import '../../App.css'
import divcha from '../../assets/Image (4).svg'

import Diagramma from '../../components/Diagramma'
const Dashboard = () => {
	return (
		<div className='px-[40px] py-[40px] '>
			<h1 className='text-[45px] font-bold'>Dashboard</h1>

			<div className='flex justify-between gap-[30px] items-start mt-[40px]'>
				<div>
					<div className='flex items-center gap-[15px]'>
						<div className='py-[15px] px-[50px] flex items-center gap-[10px] bg-[#FEF3F2] rounded-[7px] dark:bg-[#ffbfba]'>
							<img src={pic1} alt='pic' />
							<div>
								<p className='text-[#6C737F] text-[20px]'>Sales</p>
								<h4 className='font-bold text-[35px]'>$152k</h4>
							</div>
						</div>
						<div className='py-[15px] px-[50px] flex items-center gap-[10px] rounded-[7px] bg-[#FFFAEB] dark:bg-[#fdecb7]'>
							<img src={pic2} alt='pic' />
							<div>
								<p className='text-[#6C737F] text-[20px]'>Cost</p>
								<h4 className='font-bold text-[35px]'>$99.7k</h4>
							</div>
						</div>
						<div className='py-[15px] px-[50px] flex items-center gap-[10px] rounded-[7px] bg-[#F0FDF9] dark:bg-[#abfde4]'>
							<img src={pic3} alt='pic' />
							<div>
								<p className='text-[#6C737F] text-[20px]'>Profit</p>
								<h4 className='font-bold text-[35px]'>$32.1k</h4>
							</div>
						</div>
					</div>
					<div className='mt-[20px] border-[1px] border-gray-300 py-[11px] rounded-[7px]'>
						<h2 className='text-[30px] pl-[20px]'>Sales Revenue</h2>
						<div>
							<Diagramma />
						</div>
					</div>
				</div>

				<div className=' scrolbar-hide p-[30px] border-[1px] border-gray-300 rounded-[7px] max-h-[470px] overflow-auto'>
					<div className='flex justify-between items-center gap-[5px]'>
						<h3 className='text-[28px]'>Top selling products</h3>
						<div className='flex items-center gap-[5px]'>
							<h5 className='text-[20px] w-[700]'>See All </h5>
							<ArrowRight />
						</div>
					</div>
					<div className='mt-[30px] grid grid-cols-1 gap-[20px]'>
						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img src={creme} alt='pic' />
								<div>
									<h5 className='text-[18px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[17px]'>in Accessories</p>
								</div>
							</div>
							<div>
								<p className='text-[18px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[17px]'>in sales</p>
							</div>
						</div>
						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img src={creme} alt='pic' />
								<div>
									<h5 className='text-[18px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[17px]'>in Accessories</p>
								</div>
							</div>
							<div>
								<p className='text-[18px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[17px]'>in sales</p>
							</div>
						</div>
						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img src={creme} alt='pic' />
								<div>
									<h5 className='text-[18px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[17px]'>in Accessories</p>
								</div>
							</div>
							<div>
								<p className='text-[18px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[17px]'>in sales</p>
							</div>
						</div>
						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img src={creme} alt='pic' />
								<div>
									<h5 className='text-[18px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[17px]'>in Accessories</p>
								</div>
							</div>
							<div>
								<p className='text-[18px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[17px]'>in sales</p>
							</div>
						</div>
						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img src={creme} alt='pic' />
								<div>
									<h5 className='text-[18px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[17px]'>in Accessories</p>
								</div>
							</div>
							<div>
								<p className='text-[18px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[17px]'>in sales</p>
							</div>
						</div>
						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img src={creme} alt='pic' />
								<div>
									<h5 className='text-[18px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[17px]'>in Accessories</p>
								</div>
							</div>
							<div>
								<p className='text-[18px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[17px]'>in sales</p>
							</div>
						</div>
						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img src={creme} alt='pic' />
								<div>
									<h5 className='text-[18px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[17px]'>in Accessories</p>
								</div>
							</div>
							<div>
								<p className='text-[18px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[17px]'>in sales</p>
							</div>
						</div>
						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img src={creme} alt='pic' />
								<div>
									<h5 className='text-[18px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[17px]'>in Accessories</p>
								</div>
							</div>
							<div>
								<p className='text-[18px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[17px]'>in sales</p>
							</div>
						</div>
						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img src={creme} alt='pic' />
								<div>
									<h5 className='text-[18px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[17px]'>in Accessories</p>
								</div>
							</div>
							<div>
								<p className='text-[18px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[17px]'>in sales</p>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className='mt-[40px] flex justify-between items-start'>
				<div className='w-[49%] p-[30px] border-[1px] border-gray-300 rounded-[7px]'>
					<h3 className='text-[28px]'>Recent Transactions</h3>
					<div>
						<table className='min-w-full '>
							<thead className='text-[#5A607F] text-[17px] border-b-2 border-[#d5d7e6]'>
								<tr>
									<th className='px-6 py-3 text-left'>Name</th>
									<th className='px-6 py-3 text-center'>Date</th>
									<th className='px-6 py-3 text-center'>Amount</th>
									<th className='px-6 py-3 text-center'>Status</th>
								</tr>
							</thead>
							<tbody className='mt-[30px]'>
								<tr>
									<td className='px-6 py-4 text-left'>Jagarnath S.</td>
									<td className='px-6 py-4 text-center'>24.05.2023</td>
									<td className='px-6 py-4 text-center'>$124.97</td>
									<td className='px-6 py-4 text-center'>
										<span className='px-[39px] py-[5px] text-center text-[#06A561] dark:bg-[#7cffc8] dark:text-[#02643a] bg-[#C4F8E2] rounded-[6px]'>
											Paid
										</span>
									</td>
								</tr>
								<tr>
									<td className='px-6 py-4 text-left'>Anand G.</td>
									<td className='px-6 py-4 text-center'>23.05.2023</td>
									<td className='px-6 py-4 text-center'>$55.42</td>
									<td className='px-6 py-4 text-center'>
										<span className='px-[25px] py-[5px] text-center text-[#5A607F] bg-[#E6E9F4] rounded-[6px]'>
											Pending
										</span>
									</td>
								</tr>
								<tr>
									<td className='px-6 py-4 text-left'>Kartik S.</td>
									<td className='px-6 py-4 text-center'>23.05.2023</td>
									<td className='px-6 py-4 text-center'>$89.90</td>
									<td className='px-6 py-4 text-center'>
										<span className='px-[39px] py-[5px] text-center text-[#06A561] bg-[#C4F8E2] dark:bg-[#7cffc8] dark:text-[#02643a] rounded-[6px]'>
											Paid
										</span>
									</td>
								</tr>
								<tr>
									<td className='px-6 py-4 text-left'>Rakesh S.</td>
									<td className='px-6 py-4 text-center'>22.05.2023</td>
									<td className='px-6 py-4 text-center'>$144.94</td>
									<td className='px-6 py-4 text-center'>
										<span className='px-[25px] py-[5px] text-center text-[#5A607F] bg-[#E6E9F4] rounded-[6px]'>
											Pending
										</span>
									</td>
								</tr>
								<tr>
									<td className='px-6 py-4 text-left'>Anup S.</td>
									<td className='px-6 py-4 text-center'>22.05.2023</td>
									<td className='px-6 py-4 text-center'>$70.52</td>
									<td className='px-6 py-4 text-center'>
										<span className='px-[39px] py-[5px] text-center text-[#06A561] dark:bg-[#7cffc8] dark:text-[#02643a] bg-[#C4F8E2] rounded-[6px]'>
											Paid
										</span>
									</td>
								</tr>
								<tr>
									<td className='px-6 py-4 text-left'>Jimmy P.</td>
									<td className='px-6 py-4 text-center'>22.05.2023</td>
									<td className='px-6 py-4 text-center'>$70.52</td>
									<td className='px-6 py-4 text-center'>
										<span className='px-[39px] py-[5px] text-center text-[#06A561] dark:bg-[#7cffc8] dark:text-[#02643a]  bg-[#C4F8E2] rounded-[6px]'>
											Paid
										</span>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
				<div className='w-[49%] p-[30px] border-[1px] border-gray-300 rounded-[7px]'>
					<h3 className='text-[28px]'>Top Products by Units Sold</h3>
					<div>
						<table className='min-w-full '>
							<thead className='text-[#5A607F] text-[17px] border-b-2 border-[#d5d7e6]'>
								<tr>
									<th className='px-6 py-3 text-left'>Name</th>
									<th className='px-6 py-3 text-center'>Price</th>
									<th className='px-6 py-3 text-center'>Units</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td className='px-6 py-4 text-left'>
										<div className='flex items-center gap-[20px]'>
											<img src={divcha} alt='pic' />
											<p>Men Grey Hoodie</p>
										</div>
									</td>
									<td className='px-6 py-4 text-center'>$49.90</td>
									<td className='px-6 py-4 text-center'>204</td>
								</tr>
								<tr>
									<td className='px-6 py-4 text-left'>
										<div className='flex items-center gap-[20px]'>
											<img src={divcha} alt='pic' />
											<p>Women Striped T-Shirt</p>
										</div>
									</td>
									<td className='px-6 py-4 text-center'>$34.90</td>
									<td className='px-6 py-4 text-center'>155</td>
								</tr>
								<tr>
									<td className='px-6 py-4 text-left'>
										<div className='flex items-center gap-[20px]'>
											<img src={divcha} alt='pic' />
											<p>Wome White T-Shirt</p>
										</div>
									</td>
									<td className='px-6 py-4 text-center'>$40.90</td>
									<td className='px-6 py-4 text-center'>120</td>
								</tr>
								<tr>
									<td className='px-6 py-4 text-left'>
										<div className='flex items-center gap-[20px]'>
											<img src={divcha} alt='pic' />
											<p>Men White T-Shirt</p>
										</div>
									</td>
									<td className='px-6 py-4 text-center'>$49.90</td>
									<td className='px-6 py-4 text-center'>204</td>
								</tr>
								<tr>
									<td className='px-6 py-4 text-left'>
										<div className='flex items-center gap-[20px]'>
											<img src={divcha} alt='pic' />
											<p>Women Red T-Shirt</p>
										</div>
									</td>
									<td className='px-6 py-4 text-center'>$34.90</td>
									<td className='px-6 py-4 text-center'>155</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Dashboard

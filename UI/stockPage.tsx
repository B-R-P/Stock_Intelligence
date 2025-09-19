import './alpine.js'
import '@kitajs/html/register.js'
import { CategorizedArticles, Post, Stock, TimedMarket} from '../types.js'
import Boilerplate from './boilerplate.js'
import NewsCard from './components/NewsCard.js'
import {Feed as PostComponent} from './components/post.js'
import NewPostComponent from './components/newPost.js'
import LwChart from './components/lwchart.js'
import PredictionChart from './components/highCharts.js'
import Navbar from './components/Navbar.js'
// interface stockDetailed {
//     General: {
//       Name: string;
//       Listing_Date: string;
//       Trading_Segment: string;
//       Face_Value: number;
//       Trading_Status: string;
//     };
//     Tags: {
//       Futures_and_Options: boolean;
//       Cash_Segment: boolean;
//       Securities_Lending_and_Borrowing_Scheme: boolean;
//       Debt_Security: boolean;
//       Suspended: boolean;
//       Exchange_Traded_Fund: boolean;
//       Delisted: boolean;
//       Municipal_Bond: boolean;
//       Top_10: boolean;
//     };
//     Market: {
//       Last_Price: number;
//       Price_Change: number;
//       Percentage_Change: number;
//       Previous_Close: number;
//       Open_Price: number;
//       Close_Price: number;
//       Volume_Weighted_Average_Price: number;
//       Lower_Circuit_Price: string;
//       Upper_Circuit_Price: string;
//       Intraday: {
//         min: number;
//         max: number;
//         value: number;
//       };
//       Weelkly: {
//             min: number;
//             minDate: string;
//             max: number;
//             maxDate: string;
//             value: number;
//       };
//       Indicative_Net_Asset_Value: number | null;
//       Avg_Price_to_Earning_in_Sector: number;
//     };
//     Industry: {
//         macro: string;
//         sector: string;
//         industry: string;
//         basicIndustry: string;
//     };
// };
/**Combination live market data and stock details */
interface stockDetailed extends Stock{
	Market: Omit<TimedMarket,'Time'|'stockId'>
}
export type stockDetails = {
    stock: stockDetailed
    chartData: {
		time: number;
		value: number;
	}[];
	stockPrediction: {x:number,y:number}[]
    news: CategorizedArticles
    posts: Post[],
	/**True if user is logged in*/
	isAuthenticated: boolean;
}
// declare namespace JSX {
// 	interface IntrinsicElements {
// 		lightweight_chart:{
// 			id:string;
// 			autosize:boolean|undefined;
// 			type:"line"|"baseline"|"histogram"
// 			series_options:string;
// 			data:{
// 				time:string,
// 				value: number
// 			}
// 		}
// 	}
// }
  
function Chart(props:Html.PropsWithChildren<{data:stockDetails['chartData']}>){
	return (
		<div style={{height:"75vh",width:"99vw"}}>
			<tag
				of='lightweight-chart'
				type="baseline"
				data={JSON.stringify(props.data)}
			></tag>
		</div>
	)	
}
// type Entries<T> = {
//     [K in keyof T]: [K, T[K]];
// }[keyof T][];
const RightArrow = Html.compile((props:Html.PropsWithChildren<{height:string,width:string}>)=>{
	return <svg fill="#000000" height={props.height} width={props.width} version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" 
	 viewBox="0 0 330 330" xml:space="preserve">
		<path id="XMLID_222_" d="M250.606,154.389l-150-149.996c-5.857-5.858-15.355-5.858-21.213,0.001
		c-5.857,5.858-5.857,15.355,0.001,21.213l139.393,139.39L79.393,304.394c-5.857,5.858-5.857,15.355,0.001,21.213
		C82.322,328.536,86.161,330,90,330s7.678-1.464,10.607-4.394l149.999-150.004c2.814-2.813,4.394-6.628,4.394-10.606
		C255,161.018,253.42,157.202,250.606,154.389z"/>
	</svg>
})
function ProgressBar(props:Html.PropsWithChildren<{values:{min:number,max:number,value:number}}>){
	let values = props.values
	let percentage = ((values.value-values.min)*100/(values.max-values.min))
	return (
		<div class="flex items-center">
			<div class="relative">
				<div class="h-1 bg-gray-200 w-28 rounded-full overflow-hidden">
					<div class="h-full bg-blue-500" style={{"width": `${percentage.toFixed(3)}%`}}></div>
				</div>
				<div class="absolute top-full left-0 mt-1 text-xs text-gray-600" data-tooltip="Min Price">{values.min}</div>
				<div class="absolute top-full right-0 mt-1 text-xs text-gray-600" data-tooltip="Max price">{values.max}</div>
			</div>
			
		</div>
	)
}
function Indicators(props:Html.PropsWithChildren<{info:stockDetails['stock']}>){
	let generalDetails = Object.entries(props.info.General)			
	let marketDetails = props.info.Market
	return (
		<div class="w-full overflow-hidden">
			<div class="px-20">
				<div class="font-bold text-lg">General</div>
				<div class="grid grid-cols-4 gap-y-4 gap-x-30">
					{generalDetails.map(([label,value])=>{
					if(label==="Name") return <></>
					return <div>
							<div class="text-sm font-semibold text-gray-600">{label.replaceAll("_"," ")}</div>
							<div class="text-md font-semibold text-gray-800" safe>{value}</div>
						</div>
					})}
				</div>
				<div class="font-bold text-lg">Market</div>
				<div class="grid grid-cols-4 gap-y-4 gap-x-30">
					<div>
						<div data-tooltip="Starting price of the trading day" class="text-sm font-semibold text-gray-600">Open</div>
						<div class="text-md font-semibold text-gray-800">{marketDetails.Open_Price.toFixed(2)}</div>
					</div>
					<div>
						<div data-tooltip="Ending price of the trading day" class="text-sm font-semibold text-gray-600">Close</div>
						<div class="text-md font-semibold text-gray-800">{marketDetails.Close_Price.toFixed(2)}</div>
					</div>
					<div>
						<div data-tooltip="Closing price from the prior trading session" class="text-sm font-semibold text-gray-600">Previous Close</div>
						<div class="text-md font-semibold text-gray-800">{marketDetails.Previous_Close.toFixed(2)}</div>
					</div>
					<div>
						<div data-tooltip="Average price weighted by trading volume" class="text-sm font-semibold text-gray-600">Volume Weighted Average Price</div>
						<div class="text-md font-semibold text-gray-800">{marketDetails.Volume_Weighted_Average_Price.toFixed(2)}</div>
					</div>
					<div>
						<div data-tooltip="Limits to prevent extreme price swings" class="text-sm font-semibold text-gray-600">Circuit Prices</div>
						<div class="text-md font-semibold text-gray-800 flex items-center">
						<span data-tooltip="Upper Circuit Price" class="mr-1">{marketDetails.Lower_Circuit_Price}</span>
						<RightArrow height='10px' width='10px'/>
						<span data-tooltip="Lower Circuit Price" class="ml-1">{marketDetails.Lower_Circuit_Price}</span>
						</div>
					</div>
					<div class="h-16">
						<div data-tooltip="Range of prices traded during the current day" class="text-sm font-semibold text-gray-600">Intraday</div>
						<ProgressBar values={marketDetails.Intraday}/>
					</div>
					<div>
						<div data-tooltip="Range of prices traded during this week" class="text-sm font-semibold text-gray-600">Weelkly</div>
						<ProgressBar values={marketDetails.Weelkly}/>
					</div>
					{
						marketDetails.Indicative_Net_Asset_Value==null?<></>:<div>
							<div data-tooltip="Estimate of an ETF's per-share value, derived from the current market prices of its underlying securities" class="text-sm font-semibold text-gray-600">Indicative Net Asset Value</div>
							<div class="text-md font-semibold text-gray-800">{marketDetails.Indicative_Net_Asset_Value}</div>
						</div>
					}
				</div>
				<div class="font-bold text-lg">Industry</div>
				<div class="grid grid-cols-4 gap-y-4 gap-x-30">
					<div>
						<div data-tooltip="It details the core specialization or primary focus of the industry's activities" class="text-sm font-semibold text-gray-600">Industry</div>
						<div class="text-md font-semibold text-gray-800">{props.info.Industry.basicIndustry}</div>
					</div>
					<div>
						<div data-tooltip="It identifies the primary field or line of business within the sector" class="text-sm font-semibold text-gray-600">Industry</div>
						<div class="text-md font-semibold text-gray-800">{props.info.Industry.industry}</div>
					</div>
					<div>
						<div data-tooltip="It specifies the particular sector of economic activity to which the industry belongs" class="text-sm font-semibold text-gray-600">Sector</div>
						<div class="text-md font-semibold text-gray-800">{props.info.Industry.sector}</div>
					</div>
					<div>
						<div data-tooltip="It categorizes the industry within the broader macroeconomic context" class="text-sm font-semibold text-gray-600">Macro Industry</div>
						<div class="text-md font-semibold text-gray-800">{props.info.Industry.macro}</div>
					</div>
				</div>
				
			</div>
		</div>
	)
}
function News(props:Html.PropsWithChildren<{articles:stockDetails['news']}>){
	let articleEntries = props.articles
	if(articleEntries.every(([_,articles])=>articles.length===0)) return (
		<tag of="center">
			<p class="text-center text-gray-500 font-medium text-sm">No stock news available. Check back later.</p>
		</tag>
	)

	return (<>{
		articleEntries.map(([category,articles])=>{
			if(articles.length==0) return <></>
			return <>
				<h3 class="font-bold text-xl" safe>{category}</h3>
				<div class="overflow-x-auto" style={{scrollbarWidth:'thin',scrollbarColor:'#4f46e5 #f3f3f3'}}>
					<div class="flex">
						{articles.map(article=><NewsCard news={article}/>)}							
					</div>
				</div>
			</>
		})	
	}</>)
}
const Modal = Html.compile((props:Html.PropsWithChildren<{title:string}>)=>{
	return (
		<div x-data='{open:false}'>
			<button 
				x-on:click="open=true" 
				class="bg-white hover:bg-gray-200 text-black font-semibold py-2 px-4 rounded shadow-md transition-colors duration-300 ease-in-out m-2"
			>
				{props.title}
			</button>
			<dialog x-bind:open="open" class="bg-white shadow-lg rounded-md p-2 w-3/4">
				<button x-on:click="open = false" class="absolute top-1 right-1 bg-gray-300 hover:bg-gray-400 text-gray-700 hover:text-gray-800 rounded-full w-8 h-8 flex items-center justify-center focus:outline-none">
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-4 h-4">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
					</svg>
				</button>
				{props.children}
			</dialog>
		</div>
	)
})
function NewPostModal(props:Html.PropsWithChildren<{stock:string}>){
	return (
		<Modal title='New Post'>
			<NewPostComponent stock={props.stock}/>
		</Modal>
	)
}
function CommumityPosts(props:Html.PropsWithChildren<{posts:stockDetails['posts']}>){
	return (
		<div class="w-full m-4">
			{props.posts.map(post=><PostComponent post={post}/>)}
		</div>
	)
}
async function UserPrediction(props:Html.PropsWithChildren<{data:stockDetails['chartData'],predictionSample:{x:number,y:number}[],stockID:number}>){
	let pastData = props.data.map(d=>{
		return {x:d.time,y:d.value}
	}) 
	const chart_id = 'highchart'
	const element = `document.getElementById("${chart_id}")`
	const value = `${element}.value.filter(v=>v.changed==true)`
	return (
		<Modal title='Your Prediction'>
				{await <PredictionChart
					id={chart_id}
					title='Your Prediction'
					pastData={[{x:0,y:0},{x:1,y:1},{x:2,y:2},{x:3,y:3}]}
					pastColor='grey'
					prediction={[{x:0,y:0},{x:1,y:1},{x:2,y:2},{x:3,y:3}]}
					predictionColor='blue'
					changeColor='red'
				/>}
				<button
					hx-post='/prediction'
					hx-vals={`js:{stockID:${props.stockID},highchart: JSON.stringify(${value})}`}
					class="bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border border-gray-300 rounded-md shadow-sm transition-all duration-300 ease-in-out"
				>Submit</button>
		</Modal>	
	)
}
const tagsDefinitions:{[k:string]:string} = {
    Futures_and_Options: "This stock can be traded in the futures and options segment.",
    Cash_Segment: "This stock can be traded in the regular cash market.",
    Securities_Lending_and_Borrowing_Scheme: "This stock can participate in the securities lending and borrowing scheme.",
    Debt_Security: "This stock is a form of debt instrument.",
    Suspended: "Trading in the security has been temporarily halted.",
    Exchange_Traded_Fund: "This stock is an exchange-traded fund.",
    Delisted: "This stock has been removed from trading on the exchange.",
    Municipal_Bond: "This stock is a bond issued by a local government.",
    Top_10: "This stock is among the top 10"
};
function Show(props:Html.PropsWithChildren<{when:boolean}>){
	return <>{props.when && props.children}</>
}
export async function stockInfo(data:stockDetails){
    let tags = Object.entries(data.stock.Tags)
	
	return (
        <Boilerplate title={data.stock.General.Name}>
	        {await <LwChart/>}
			{await <Navbar relativePath={'/stock/'+data.stock.symbol}/>}
			<div class="my-5 pl-10 mt-12">
				<div class="text-xl" safe>{data.stock.General.Name}</div>
				<div>
					<span data-tooltpip="Price Change" class={["text-sm pl-1",data.stock.Market.Price_Change>0?"text-green-400":"text-red-400"]}>{data.stock.Market.Price_Change.toFixed(2)}</span>
					<span data-tooltpip="Current Price"  class="text-sm pl-1">{data.stock.Market.Last_Price.toFixed(2)}</span>
					<span data-tooltpip="Percentage Change" class={["text-sm pl-1",data.stock.Market.Price_Change>0?"text-green-400":"text-red-400"]}>{data.stock.Market.Percentage_Change.toFixed(2)}%</span>
				</div>
				<div class="flex items-center">
					{tags.filter(t=>t[1]).map(t=><span data-tooltip={tagsDefinitions[t[0]]} class="px-2 py-1 border text-gray-800 text-xs font-semibold rounded-full">{t[0].replaceAll("_"," ")}</span>)}
				</div>
			</div> 
			<section class="flex flex-row flex-wrap justify-between">
			  {/** First Tab */}
			  <input id="tab-one" type="radio" name="tabs" class="peer/tab-one opacity-0 absolute" checked />
			  <label for="tab-one" class="cursor-pointer px-4 rounded-t-lg block bg-white hover:border-b-2 hover:border-gray-300 transition delay-75 duration-300 hover:ease-in flex-grow text-center 
			    peer-checked/tab-one:border-b-2 peer-checked/tab-one:border-blue-500">
			    Chart
			  </label>

			  {/** Second Tab */}
			  <input id="tab-two" type="radio" name="tabs" class="peer/tab-two opacity-0 absolute" />
			  <label for="tab-two" class="cursor-pointer px-4 rounded-t-lg block bg-white hover:border-b-2 hover:border-gray-300 transition delay-75 duration-300 hover:ease-in flex-grow text-center 
			    peer-checked/tab-two:border-b-2 peer-checked/tab-two:border-blue-500">
			    Indicators
			  </label>

			  {/** Third Tab */}
			  <input id="tab-three" type="radio" name="tabs" class="peer/tab-three opacity-0 absolute" />
			  <label for="tab-three" class="cursor-pointer px-4 rounded-t-lg block bg-white hover:border-b-2 hover:border-gray-300 transition delay-75 duration-300 hover:ease-in flex-grow text-center 
			    peer-checked/tab-three:border-b-2 peer-checked/tab-three:border-blue-500">
			    News
			  </label>

			  {/** Fourth Tab */}
			  <input id="tab-four" type="radio" name="tabs" class="peer/tab-four opacity-0 absolute" />
			  <label for="tab-four" class="cursor-pointer px-4 rounded-t-lg block bg-white hover:border-b-2 hover:border-gray-300 transition delay-75 duration-300 hover:ease-in flex-grow text-center 
			    peer-checked/tab-four:border-b-2 peer-checked/tab-four:border-blue-500">
			    Commumity 
			  </label>

			  {/** Tab Content */}
			  <div class="basis-full h-0"></div>

			  {/** First Tab Content */}
			  <div class="hidden peer-checked/tab-one:block p-2 w-full">
				{await <Chart data={data.chartData}/>}
			  </div>

			  {/** Second Tab Content */}
			  <div class="hidden peer-checked/tab-two:block p-2 w-full">
			    {await <Indicators info={data.stock}/>}
			  </div>

			  {/** Third Tab Content */}
			  <div class="hidden peer-checked/tab-three:block p-2 w-full">
			    {await <News articles={data.news}/>}
			  </div>

			  {/** Fourth Tab Content */}
			  <div class="hidden peer-checked/tab-four:block p-2 w-full">
				<div class='flex items-center'>
					<Show when={data.isAuthenticated}>
						<NewPostModal stock={data.stock.symbol}/>
						{await <UserPrediction stockID={data.stock.id} data={data.chartData} predictionSample={data.stockPrediction}/>}
					</Show>
				</div>
			  	{await <CommumityPosts posts={data.posts}/>}
			  </div>
			</section>

        </Boilerplate>
    )
}
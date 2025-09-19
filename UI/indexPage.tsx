import { Article, Post, TimedStockData } from '../types.js'
import './alpine.js'
import '@kitajs/html/register.js'
import Boilerplate from './boilerplate.js'
import Navbar from './components/Navbar.js'
import { componentFactory } from './componentGenerator.js'
import { Retriever } from 'Networking/ModelRetriever.js'
const TopNews = componentFactory((props: {news:Article[]})=>{
	let [mainNews,...otherNews] = props.news
	const getTitleColor = (news:Article)=> news.sentiment>0.5?"":"underline hover:no-underline"
	return (<>
        <h2 class="text-xl font-semibold mb-2">Top News</h2>
        <a href={mainNews.url} class="grid grid-cols-2 grid-rows-2 gap-4 text-inherit underline-inherit">
		    <img src={mainNews.image} alt="" class="h-auto rounded-md row-span-2"></img>
		    <div class="row-span-2">
	            <p class={["font-semibold text-lg",getTitleColor(mainNews),"truncate"]} safe>{mainNews.title}</p>
            	<p class="text-gray-500 text-sm" safe>{mainNews.description.slice(0,104)}...</p>
		    </div>
		</a>
        <ul class="p-2" >
			{otherNews.map(
				news=>(
					<li>
						<a href={news.url} class="text-inherit underline-inherit truncate">
							<span class={["text-md font-semibold mb-2 ",getTitleColor(news),"truncate"]} safe>{news.title}</span>
							<p class="text-gray-500 text-sm truncate" safe>{news.description}</p>
						</a>
					</li>
				)
			)}	
        </ul>
    </>)
},true)

const TopCommunityPosts = componentFactory((props: {posts:Post[]})=>{
	return (<>
	    <h2 class="text-xl font-semibold mb-2">Top Community news</h2>
	    <ul>
	    	{props.posts.map(post=>(
				<li>
		            <a href={"./post/"+post.id}>
		                <span class="text-md font-semibold mb-2 mr-1 truncate " safe>{post.title}</span>
		                {/*TODO: Change post.content to post.summary */}
		                <p class="text-gray-500 mx-1 mr-1 text-sm  truncate " safe>{post.content}</p>
		            </a>
	        	</li>
	    	))}
	    </ul>	
	</>)
},true)

const StockList = componentFactory((props: {title:string,stocks:TimedStockData[]})=>{
	return (<>
	    <h2 class="text-xl font-semibold mb-2" safe>{props.title}</h2>
	    <table>
			{props.stocks.map(stock=>(
				<tr>
					<td class="px-2 font-semibold max-w-44 truncate"> 
							{/*TODO: Convert stock symbol to company name */}
						<a href={"./stock/"+stock.symbol} safe>{stock.symbol}</a>
					</td>
					<td class={["px-2",stock.valueChange>0?"text-green-400":"text-red-400"]} safe>{stock.perChange.toFixed(2)}%</td>
					<td class={["px-2",stock.valueChange>0?"text-green-400":"text-red-400"]} safe>{stock.valueChange.toFixed(2)}</td>
					<td class={["px-2 text-sm text-gray-800"]} safe>{stock.lastPrice.toFixed(2)}        </td>
				</tr>
			))}
		</table>
	</>)
},true)
export type IndexContentsType = {
	TopNews:      Retriever<Article[]>,
	CommunityPost:Retriever<Post[]>,
	topGainers:   Retriever<TimedStockData[]>,
	topLoosers:   Retriever<TimedStockData[]>,
	activeStocks: Retriever<TimedStockData[]>
}
/**Template of index page */
export async function index(contents:IndexContentsType){
	return (
        <Boilerplate title='Stock Market Intelligence'>
        	{await <Navbar relativePath='/'/>}
        	 <div class="grid grid-cols-2 gap-2">
        	 	<div class="min-w-2/4 bg-white rounded-lg border p-4">
					<TopNews news={contents.TopNews}/>
        		</div>
        	 	<div class="min-w-2/4 bg-white rounded-lg border p-4">
					<TopCommunityPosts posts={contents.CommunityPost}/>
        		</div>
        	 </div>
        	 <div class="grid grid-cols-3 gap-1">
				<div class="min-w-1/3 bg-white rounded-lg border p-4">
					<StockList title='Top Gainers' stocks={contents.topGainers}/>
				</div>
				<div class="min-w-1/3 bg-white rounded-lg border p-4">
					<StockList title='Most Active Stocks' stocks={contents.activeStocks}/>
				</div>
				<div class="min-w-1/3 bg-white rounded-lg border p-4">
					<StockList title='Top Losers' stocks={contents.topLoosers}/>
				</div>
			</div>
		</Boilerplate>
	)
}

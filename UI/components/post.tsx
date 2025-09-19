import { Html } from '@kitajs/html';
import '../alpine.js';
import '@kitajs/html/register.js';
import { getRelativeTime } from '../utils.js';
import { Post, User } from 'types.js';


function getRankColor(score:number):string{
    const colors = ["#A9A9A9","#ADD8E6","#CD7F32","#C0C0C0","#FFD700"]
         if(score<10)  return colors[0]
    else if(score<30)  return colors[1]
    else if(score<50)  return colors[2]
    else if(score<75)  return colors[3]
    else return colors[4]
}
function Avatar(props: Html.PropsWithChildren<{ imageURL: string,rank:number }>) {
	return (
		<span >
			 <image class={["size-7 rounded-full ring ring-3",getRankColor(props.rank)]} src={props.imageURL}></image>
		</span>
  	)
}

function RelatveTime(props: Html.PropsWithChildren<{time:Date}>){
	const relativeTime = getRelativeTime(props.time)
	return (
		<span safe>{relativeTime}</span>
	)
}
async function Badge(props: Html.PropsWithChildren<{badges:string[]}>){
	let result = ""
	for(const badge of props.badges)
		result+=
			<a href={`/stock/${badge}`} class="text-inherit">
			<span class="inline-flex items-center py-1 px-2 rounded-full text-xs font-medium border border-gray-200 bg-white text-gray-800 shadow-sm hover:text-white hover:bg-gray-400 dark:bg-slate-900 dark:border-gray-700 dark:text-white hover:cursor-pointer" safe>
				{badge}
			</span>
			</a>
			
	return result

}
const $ = JSON.stringify
export async function Feed(props:Html.PropsWithChildren<{post:Post}>){
	return (
		<div x-data='{open: false}'>
			<div class="space-y-4">
				<div class="border bg-card text-card-foreground flex items-center gap-4 p-2 rounded-md shadow-sm hover:bg-gray-100 transition-colors dark:hover:bg-gray-800 w-full" x-on:click='open=true'>
					<div class="flex-1">
					{/* <div class='flex items-center'> */}
						{/* <Avatar imageURL={props.post.author.avatar} rank={props.post.author.rankScore}/> */}
						<div class="text-lg font-medium hover:underline cursor-pointer"  safe>
							{props.post.title}
						</div>
					{/* </div> */}
					<p class='truncate text-gray-600 text-xm'>{props.post.content.slice(0,300)}</p>
					<div class="text-gray-500 text-sm">
						<span safe>by {props.post.author.username}</span>
						<span class="mx-1">•</span>
						<span safe>{props.post.upvote} upvotes</span>
						<span class="mx-1">•</span>
						<RelatveTime time={props.post.publishedOn}/>
						{/* <!-- <span>50 comments</span> --> */}
					</div>
					
					</div>
				</div>
			</div>
			<dialog x-bind:open='open' class='w-3/4 h-3/4 flex bottom-20 rounded-t-xl z-50 overflow-auto bg-white border'>
				<button x-on:click="open = false" class="absolute top-1 right-1 bg-gray-300 hover:bg-gray-400 text-gray-700 hover:text-gray-800 rounded-full w-8 h-8 flex items-center justify-center focus:outline-none">
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-4 h-4">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
					</svg>
				</button>
				<div class="absolute top-1 left-1">
						<div class='flex items-center'>
						<Avatar imageURL={props.post.author.avatar} rank={props.post.author.rankScore}/>
						<span class='font-semibold text-lg ml-2'>{props.post.author.name}</span>
						</div>
						<h3 class='text-xl font-bold mr-auto left-0'>{props.post.title}</h3>
						<Badge badges={props.post.relatedStocks}/>
						<p>{props.post.content}</p>
				</div>
			</dialog>
	   	</div>
	)
}
export default async function PostComponent(props:Html.PropsWithChildren<{post:Post}>){
    return (
	<div class="border-2 max-w-md rounded-t-xl flex flex-col h-96 p-2"   >	
		<div class="flex items-center">
			<Avatar imageURL={props.post.author.avatar} rank={props.post.author.rankScore}/>
			<span class="text-gray-500" safe>
				{props.post.author.name}
			</span>
			<span class="ml-auto mr-2 ">
			<RelatveTime time={props.post.publishedOn}/>

			</span>
		</div>
		<h2 class="font-semibold justify-center" safe>{props.post.title}</h2>
		 <div class="card-actions ml-2 mb-1">
		 	<Badge badges={props.post.relatedStocks}/>
	    </div>
		<p safe>{props.post.content}</p>
	   	
		{/* <div class="flex items-center">
	   		<span class="m-2" hx-post="./upvotePost" hx-include={$({id:props.post.id})} hx-trigger="click">
	   			<svg width="24px" height="24px" stroke-width="1.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" color="#000000"><path d="M12 16V8M12 8L15.5 11.5M12 8L8.5 11.5" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>
	   		</span>
	   		<span class="m-2 ml-auto mr-2" >
	   			<svg width="24px" height="24px" stroke-width="1.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" color="#000000"><path d="M7 12L17 12" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M7 8L13 8" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M3 20.2895V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V15C21 16.1046 20.1046 17 19 17H7.96125C7.35368 17 6.77906 17.2762 6.39951 17.7506L4.06852 20.6643C3.71421 21.1072 3 20.8567 3 20.2895Z" stroke="#000000" stroke-width="1.5"></path></svg>
	   		</span>
	   	</div> */}

	</div>
   )
}

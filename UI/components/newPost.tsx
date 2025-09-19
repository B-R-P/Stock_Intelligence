import '../alpine.js'
import '@kitajs/html/register.js'

export default function NewPostComponent(props: Html.PropsWithChildren<{stock:string}>){
	return (
		<div class="w-full" x-data={`{stocks:['${props.stock}'],newStock:''}`}>
		<div class="card-body">
		 <input name='title' id="titleArea"  type="text" class="py-2 px-3 mb-1 block w-full  bg-gray-100 border-transparent rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600" placeholder="Title here" ></input>
		 <input type="textarea" name="content" id="contentArea" class="p-4 pb-12 w-full bg-gray-100 border-transparent rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600" placeholder="Content here..."></input>
		 <div class="flex items-center">
			<span class="flex items-center">
				<div class="card-actions">
					
					<template x-for="(stock, index) in stocks" {...{":key":"index"}}>
						<span class="inline-flex items-center gap-x-1.5  ps-3 pe-2 m-1 rounded-full text-sm font-medium border border-gray-500 text-gray-500 dark:text-gray-400">
						<span x-text="stock"></span>
						<button 
							type="button" 
							class="flex-shrink-0 size-4 inline-flex items-center justify-center rounded-full hover:bg-gray-800 hover:text-white" 
							{...{"@click":"stocks.splice(index, 1)"}}>
							<span class="sr-only">Remove badge</span>
							<svg class="flex-shrink-0 size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
						</button>
						</span>
					</template>
					<input 
						type="text" 
						x-model='newStock'
						class="block h-6 w-20 text-center placeholder-center border-2 border-gray-200 rounded-full text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600" 
						placeholder="TATA"
						{...{"@keydown.enter":"(stocks.push(newStock.toUpperCase()), newStock='')"}} 
					></input>
				</div>
		 </span>
 		 <span class="ml-auto">
			<button 
				hx-post='/newPost'
				hx-include='#titleArea,#contentArea'
				x-bind:hx-vals='JSON.stringify({stocks:stocks})'		
				class="inline-flex m-1 flex-shrink-0 justify-center items-center size-8 rounded-lg text-black border-2 focus:z-10 focus:outline-none focus:ring-2 focus:ring-black-500 dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600">
				<svg class="flex-shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
				<path d="M15.964.686a.5.5 0 0 0-.65-.65L.767 5.855H.766l-.452.18a.5.5 0 0 0-.082.887l.41.26.001.002 4.995 3.178 3.178 4.995.002.002.26.41a.5.5 0 0 0 .886-.083l6-15Zm-1.833 1.89L6.637 10.07l-.215-.338a.5.5 0 0 0-.154-.154l-.338-.215 7.494-7.494 1.178-.471-.47 1.178Z"></path>
				</svg>
			</button>
		 </span>	
		 </div>
		</div>
	</div>
	)
}
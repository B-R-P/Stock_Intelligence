import '../alpine.js'
import '@kitajs/html/register.js'
const SearchIcon = Html.compile(()=>
	<div class="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
	<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
		<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
	</svg>
	</div>
)
export async function search_completion(suggestions:[string,string][]):Promise<string>{
	return (<>
		{suggestions.map(([stock,company]:[string,string])=><li class="py-2 px-3 border-b hover:bg-gray-100 cursor-pointer"><a href={'/stock/'+stock}  class='text-inherit underline-inherit'>{company}(<b>{stock}</b>)</a></li>)}
	</>)
}
async function SearchBar(_props:Html.PropsWithChildren<{}>){
	return (
		<div x-data='{open:false}'>
			
			<div x-show='open' x-on:click='open=false' class='backdrop-blur-sm h-screen w-screen absolute left-0 top-12'></div>
			<dialog x-bind:open="open" class='top-12'>
			<div class="max-w-xl mx-auto rounded shadow-lg w-96">
				<input 
					x-ref="searchbar"
					type="text" 
					name="search"
					hx-post="/search"
					hx-trigger="input changed delay:500ms, search" 
					hx-target="#search_completion"
					class="w-full py-2 text-sm text-gray-800 border rounded focus:outline-none focus:border-blue-500" 
					autocomplete="false"
					placeholder="Search stocks"
				></input>
				<ul class="mt-2" id="search_completion">
				</ul>
			</div>
			</dialog>
			<input
				x-on:click="open=true; $nextTick(() => { $refs.searchbar.focus(); });"
				class="block w-64 min-w-fit sm:w-32 pl-8 pr-3 py-1 rounded-md border border-gray-300 focus:outline-none focus:border-indigo-500 focus:ring focus:ring-indigo-200 text-sm"
				type="text"
				autocomplete='false'
				placeholder="Search"
			></input>
		</div>
	)
}
export default function(props: Html.PropsWithChildren<{relativePath:string}>):JSX.Element{
	return (
		<nav class="fixed top-0 left-0 w-full bg-white shadow-md z-10">
		  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center ">
		    <div class="flex items-center">
		      <div class="flex-shrink-0">
		        <image src='/logo.png' width='35px' height='35px'></image>
		      </div>
		      <div class="hidden md:block ml-4">
		        <div class="hidden flex items-center space-x-4 justify-between">
		          <a href="#home"     class="text-gray-800 hover:text-gray-600 text-sm font-medium">Home</a>
		          <a href="#about"    class="text-gray-800 hover:text-gray-600 text-sm font-medium">About</a>
		          <a href="#contact"  class="text-gray-800 hover:text-gray-600 text-sm font-medium">Contact</a>
		        </div>
		      </div>
		    </div>
		    <div class="flex items-center ml-auto mr-12	">
			<SearchBar/>
			{/* <SearchIcon/> */}
			
			  <div class="relative flex items-center">
				 <a href={"/login?returnTo="+props.relativePath} class="ml-3 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded min-w-fit">Login</a>
			  </div>
			</div>
			</div>
		</nav>
	)
}

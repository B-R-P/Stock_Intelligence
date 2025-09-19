import { Retriever } from "Networking/ModelRetriever"
type ValueOf<T> = T[keyof T] 
type PromiseObject<T={}> = {[key in keyof T]:ValueOf<T>|Retriever<ValueOf<T>>}
type Component<T={}> = (props:T)=>JSX.Element
type cDict<T={}> = Record<string,[Component<T>,PromiseObject<T>]>
export const componentDictionary:cDict<any> = {}
// const loadingGIF  = await (
//     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid" width="161" height="161" style="shape-rendering: auto; display: block; background: rgb(255, 255, 255);" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g transform="translate(50 50)">
//     <g transform="scale(0.8)">
//         <g transform="translate(-50 -50)">
//         <g>
//             <animateTransform keyTimes="0;0.33;0.66;1" values="-20 -20;20 -20;0 20;-20 -20" dur="1s" repeatCount="indefinite" type="translate" attributeName="transform"></animateTransform>
//             <path d="M44.19 26.158c-4.817 0-9.345 1.876-12.751 5.282c-3.406 3.406-5.282 7.934-5.282 12.751 c0 4.817 1.876 9.345 5.282 12.751c3.406 3.406 7.934 5.282 12.751 5.282s9.345-1.876 12.751-5.282 c3.406-3.406 5.282-7.934 5.282-12.751c0-4.817-1.876-9.345-5.282-12.751C53.536 28.033 49.007 26.158 44.19 26.158z" fill="#cbf1f5"></path>
//             <path d="M78.712 72.492L67.593 61.373l-3.475-3.475c1.621-2.352 2.779-4.926 3.475-7.596c1.044-4.008 1.044-8.23 0-12.238 c-1.048-4.022-3.146-7.827-6.297-10.979C56.572 22.362 50.381 20 44.19 20C38 20 31.809 22.362 27.085 27.085 c-9.447 9.447-9.447 24.763 0 34.21C31.809 66.019 38 68.381 44.19 68.381c4.798 0 9.593-1.425 13.708-4.262l9.695 9.695 l4.899 4.899C73.351 79.571 74.476 80 75.602 80s2.251-0.429 3.11-1.288C80.429 76.994 80.429 74.209 78.712 72.492z M56.942 56.942 c-3.406 3.406-7.934 5.282-12.751 5.282s-9.345-1.876-12.751-5.282c-3.406-3.406-5.282-7.934-5.282-12.751 c0-4.817 1.876-9.345 5.282-12.751c3.406-3.406 7.934-5.282 12.751-5.282c4.817 0 9.345 1.876 12.751 5.282 c3.406 3.406 5.282 7.934 5.282 12.751C62.223 49.007 60.347 53.536 56.942 56.942z" fill="#060002"></path>
//         </g></g></g></g><g></g></g></svg>
// )
// const iDict:Record<string,Record<string,number>> = {}
// function getID(parent:string,component:string):number{
//     if(parent in iDict){
//         if(component in iDict[parent])
//             return ++(iDict[parent][component])
//     }else
//         iDict[parent]= {}
//     return iDict[parent][component]=0
// }
// function stringToHash(str:string) {
//   const encodedString = btoa(str); // Base64 encode the string
//   let hash = 0;
//   for (let i = 0; i < encodedString.length; i++) {
//     const charCode = encodedString.charCodeAt(i);
//     hash = ((hash << 5) - hash) + charCode; // Simple hash function
//     hash &= hash; // Convert to 32-bit integer
//   }
//   return Math.abs(hash); // Make hash positive
// }
let  IDStarter = 0
export function componentFactory<T={}>(component:Component<T>,lazyload=false){
    let cInc=0// Incrementor for same component
    let generatorID = ++IDStarter;
    return (propGen:PromiseObject<T>)=>{
        // let parent = componentGetter.caller.name
        // if(!(parent in cInc)){
        //     cInc[parent]=0
        // }
        const componentID = `${generatorID}${++cInc}`//+Math.random().toString(36).substring(5);
        componentDictionary[componentID] = [component,propGen]   
        return (
            <div    
                hx-get={'/component/'+componentID} 
                hx-trigger={lazyload?'load':'intersect once'}//Call when user sees
                hx-swap="outerHTML"
                class='loader-wrapper'            
            >
                <div class="loader">
                    <div class="inner one"></div>
                    <div class="inner two"></div>
                    <div class="inner three"></div>
                </div>
                <div class="loading-text">Loading...</div>
            </div>
        )    
    }    
}
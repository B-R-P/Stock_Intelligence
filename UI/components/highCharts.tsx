import '@kitajs/html/register.js';//JSX for plain HTML
import { readFileSync } from 'fs'
import path from 'path'
let hc = readFileSync(path.resolve(process.cwd(),'./UI/components/highcharts-webcomponent.js'))

async function ScriptTags(){
    return (<>
        <script src="https://code.highcharts.com/highcharts.js"></script>
        <script src="https://code.highcharts.com/modules/draggable-points.js"></script>
        <script>{hc.toString()}</script>
    </>)
}
const $ = JSON.stringify
type dataPoint = {x:number,y:number,draggable?:boolean}
type Zone = {
    value: number
    color: string
}
type highChartOptions = {
    id: string
    /**Title of chart */
    title:string
    /**Live data of stock */
    pastData:dataPoint[]
    /**Color of live data */
    pastColor:string
    /**Sample data for user to change */
    prediction:dataPoint[]
    /**Color of sample data */
    predictionColor:string
    /**Color of data point after user changes it's value */
    changeColor:string
}
export default async function(props:Html.PropsWithChildren<highChartOptions>){
    let data = props.pastData.map(p=>{
        p.draggable = false
        return p
    }).concat(props.prediction)
    let zones:Zone[] = []
    const currentData = props.pastData.at(-1)?.x
    if(currentData!=undefined) zones.push({
        value:currentData?currentData+1:0,
        color:props.pastColor
    })
    return (<>
        <ScriptTags/>
        <tag 
            of='highcharts-component'
            id={props.id}
            // x-ref={props.id||'highchart'}
            type='line'
            title={props.title}
            y-axis-title='Price'
            data={$(data)}
            zoneAxis='x'
            zones={$(zones)}
            linecolor={props.predictionColor}
            dragChangeColor={props.changeColor}
            draggable={true}
        />
    </>)
} 
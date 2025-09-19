import '@kitajs/html'
import { readFileSync } from 'fs'
import path from 'path'
let lw = readFileSync(path.resolve(process.cwd(),'./UI/components/lw-chart.js'))
export default function lwchart(_props:Html.PropsWithChildren<{}>){
    return <>
        <script
            type="text/javascript"
            src="https://unpkg.com/lightweight-charts/dist/lightweight-charts.standalone.development.js"
		></script>
        <script>{lw.toString()}</script>
    </>
}
export interface stockPoint{
    price: number;
    time: number;
}
interface LineEquation{
    slope: number;
    b: number;
}
function getLineEquation(point1:stockPoint,point2:stockPoint):LineEquation{
    const m = (point2.price - point1.price) / (point2.time - point1.time)
    return {
        slope: m,
        b: point1.time - m * point1.price
    }
}
function getPrice(time:number,equation:LineEquation):number{
    return time*equation.slope + equation.b
}
const timeDifference = (point1:stockPoint,point2:stockPoint)=>(point2.time-point1.time)
export function getError(userPrediction:stockPoint[],orginalPrices:stockPoint[]):number{
    userPrediction = userPrediction.sort(timeDifference)
    orginalPrices = orginalPrices.sort(timeDifference)
    let equations:LineEquation[] = new Array(userPrediction.length-1)
    for (let i = 0; i < userPrediction.length-1; i++) {
        equations[i] = getLineEquation(userPrediction[i],userPrediction[i+1])
    }
    let totalError = 0
    for (let i = 0; i < orginalPrices.length; i++) {
        const element = orginalPrices[i];
        for (let j = 0; j < userPrediction.length-1 && userPrediction[j].time<=element.time; j++) {
            totalError += Math.abs(getPrice(element.time,equations[j])-element.price)
        }
    }
    
    return totalError;
}
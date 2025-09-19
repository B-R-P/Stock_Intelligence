import {z} from 'zod'
/**Check syntax error and parse JSON string*/
export function zJSONParse(value:string,ctx:z.RefinementCtx){
    try {
        return JSON.parse(value);
    } catch (error) {
        if(error instanceof Error)
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "JSON ParseError: "+error.message,
            });
        return z.never;
    }
}


export function* zip<T>(arrays: T[][]): Generator<T[]> {
    const minLength = Math.min(...arrays.map(arr => arr.length));

    for (let i = 0; i < minLength; i++) {
        yield arrays.map(arr => arr[i]);
    }
}

export function getTopFrom<T>(gen:Generator<T>,n:number){
    let results = []
    for (let index = 0; index < n; index++) {
        let element = gen.next()
        if(!element.done) results.push(element.value)
        else break
    }
    return results
}
export async function getAsyncTopFrom<T>(gen:AsyncGenerator<T>,n:number){
    let results = []
    for (let index = 0; index < n; index++) {
        let element = await gen.next()
        if(!element.done) results.push(element.value)
        else break
    }
    return results
}

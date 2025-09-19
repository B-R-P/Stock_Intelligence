import crypto from 'crypto';
export function generateID(uniqueString:string,size=5):string{
    let hash = crypto.createHash('md5');
    hash.update(uniqueString);
    return hash.digest('base64').slice(size)
}

export function generateNumberID(uniqueString:string):number{
    let hash = crypto.createHash('md5');
    hash.update(uniqueString);
    const hexString  = hash.digest('hex')
    return parseInt(hexString.slice(0,6),16)
}




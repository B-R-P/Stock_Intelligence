import S3 from 'aws-sdk/clients/s3.js'
const S3ENDPOINT = 'https://fipqlwbuixrjbanayagq.supabase.co/storage/v1/s3'
const client = new S3({
  s3ForcePathStyle: true,
  region: 'ap-south-1',
  endpoint: S3ENDPOINT,
  credentials:{
    accessKeyId: process.env.S3accessKeyId,
    secretAccessKey: process.env.S3secretAccessKey
  } 
})
const BUCKET_NAME = 'avatar'
const uploadFile = async (filePath: string, blobPath: string) => {
  const file = await fetch(filePath); // Assuming 'filePath' points to a local file
  const obj = await client.putObject({
    Bucket: BUCKET_NAME,
    Key: blobPath,
    Body: await file.blob()
  }).promise()
  return `${S3ENDPOINT}/${BUCKET_NAME}/${blobPath}`
};
/**Upload avatar to vercel blob and return blob url */
export async function uploadAvatar(avatarURL:string,name:string):Promise<string|undefined>{
	let data =  await uploadFile(avatarURL,` ${name}.png`)
	return data
}

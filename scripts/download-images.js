// downloads four images from source.unsplash.com to public/images
// node scripts\download-images.js
import fs from 'fs'
import { pipeline } from 'stream'
import { promisify } from 'util'

const pipe = promisify(pipeline)

const downloads = [
  { url: 'https://source.unsplash.com/800x500/?sliding-window,window', file: 'public/images/sliding-windows.jpg' },
  { url: 'https://source.unsplash.com/800x500/?casement-window,window', file: 'public/images/casement-windows.jpg' },
  { url: 'https://source.unsplash.com/800x500/?door,entry,wood', file: 'public/images/wpc-doors.jpg' },
  { url: 'https://source.unsplash.com/800x500/?prefab,cabin,construction', file: 'public/images/prefab-cabins.jpg' }
]

async function download(u, dest){
  console.log('Downloading', u)
  const res = await fetch(u)
  if (!res.ok) throw new Error(`Failed ${u}: ${res.status}`)
  await pipe(res.body, fs.createWriteStream(dest))
  console.log('Saved to', dest)
}

async function run(){
  try{
    for(const d of downloads){
      await download(d.url, d.file)
    }
    console.log('All downloads complete')
  }catch(err){
    console.error('Download error:', err.message)
    process.exitCode = 1
  }
}

run()

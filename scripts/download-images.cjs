const fs = require('fs')
const { pipeline } = require('stream')
const { promisify } = require('util')
const pipe = promisify(pipeline)

const downloads = [
  // Picsum provides stable images by id
  { url: 'https://picsum.photos/id/1011/800/500', file: 'public/images/sliding-windows.jpg' },
  { url: 'https://picsum.photos/id/1025/800/500', file: 'public/images/casement-windows.jpg' },
  { url: 'https://picsum.photos/id/103/800/500', file: 'public/images/wpc-doors.jpg' },
  { url: 'https://picsum.photos/id/1040/800/500', file: 'public/images/prefab-cabins.jpg' }
]

async function download(u, dest){
  console.log('Downloading', u)
  const res = await fetch(u)
  if (!res.ok) throw new Error(`Failed ${u}: ${res.status}`)
  await pipe(res.body, fs.createWriteStream(dest))
  console.log('Saved to', dest)
}

;(async ()=>{
  try{
    for(const d of downloads){
      await download(d.url, d.file)
    }
    console.log('All downloads complete')
  }catch(err){
    console.error('Download error:', err && err.message ? err.message : err)
    process.exitCode = 1
  }
})()

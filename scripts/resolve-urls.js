// Resolve redirected Unsplash source URLs to final image URLs
// Usage: node scripts\resolve-urls.js

const urls = [
  'https://source.unsplash.com/800x500/?sliding-window,window',
  'https://source.unsplash.com/800x500/?casement-window,window',
  'https://source.unsplash.com/800x500/?door,entry,wood',
  'https://source.unsplash.com/800x500/?prefab,cabin,construction'
]

async function resolve() {
  if (typeof fetch !== 'function') {
    console.error('Node runtime does not have fetch. Node 18+ required.');
    process.exit(1);
  }
  for (const u of urls) {
    try {
      const res = await fetch(u, { redirect: 'follow' });
      console.log(res.url);
    } catch (err) {
      console.error('Error resolving', u, err.message);
    }
  }
}

resolve()
  .then(()=>process.exit(0))
  .catch(()=>process.exit(1))

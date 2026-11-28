import { cpSync, mkdirSync } from 'node:fs'
mkdirSync('dist',{recursive:true})
for (const name of ['index.html','style.css','app.js','assets']) cpSync(name,`dist/${name}`,{recursive:true})
console.log('Built static site in dist/')

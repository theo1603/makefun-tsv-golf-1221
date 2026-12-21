f=require('fs'),n=f.readdirSync('/input')[0],k=x=>(x.split`	`[1]??'é').replace(/\d+/g,m=>m.padStart(99,0)),f.writeFileSync('/output/'+n.slice(0,-2)+'out',`${f.readFileSync('/input/'+n)}`.split`
`.sort((a,b)=>(a=k(a))<(b=k(b))?-1:a>b).join`
`)
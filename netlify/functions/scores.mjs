import {getStore} from '@netlify/blobs'
const reply=(rows,status=200)=>Response.json(rows,{status,headers:{'Cache-Control':'no-store'}})
export default async function scores(req){
 if(!['POST','GET'].includes(req.method))return reply([],405)
 let entry
 if(req.method==='POST'){
  if(!req.headers.get('content-type')?.startsWith('application/json'))return reply([],415)
  const data=await req.json().catch(()=>null)
  const {id,name,ms,fine,crashes=null}=data||{}
  if(crashes!==null&&(!Number.isSafeInteger(crashes)||crashes<0||crashes>100000))return reply([],400)
  if(typeof id!=='string'||!/^[-a-f0-9]{36}$/.test(id)||typeof name!=='string'||!name.trim()||name.length>10||/[\p{C}]/u.test(name)||!Number.isSafeInteger(ms)||ms>312000||ms< -86400000||!Number.isSafeInteger(fine)||fine<0||fine>100000000)return reply([],400)
  entry={id,name:name.trim(),ms,fine,crashes}
 }
 const db=getStore({name:'commute-v1',consistency:'strong'})
 for(let n=0;n<8;n++){
  const old=await db.getWithMetadata('leaders',{type:'json'})
  const rows=old?.data||[]
  if(!entry||rows.some(r=>r.id===entry.id))return reply(rows)
  const top=[...rows,entry].sort((a,b)=>b.ms-a.ms).slice(0,100)
  if(!top.includes(entry))return reply(rows)
  const result=await db.setJSON('leaders',top,old?{onlyIfMatch:old.etag}:{onlyIfNew:true})
  if(result.modified)return reply(top)
 }
 return reply([],503)
}

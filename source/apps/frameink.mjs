import {readFileSync} from 'node:fs'
import {must,fields,text,same,hash,sum} from '../runtime/check.mjs'
import {owner,writer,stamp,ref,work,basis,inspect,active,current,revise,invalidate,validDecision,decision,spendable,take,
  manage,management,managementActions,describe,handoff,required,exactExcerpt} from './work.mjs'

// These are the byte positions of the key blocks in this particular WebM, and its cues boundary.
// They authenticate the selected source region. They do not decode or recognize its content.
const edges=[404,138679,347486,564369,754135,938958,1134259,1325849,1518042,1708738,1897566,2089623,2280347]
const video=readFileSync(new URL('./harbor.webm',import.meta.url))
const media={id:'harbor',version:1,duration:12,unit:'seconds',mime:'video/webm',
  sha256:'28219ce824bd1486789e67cdbb77604f4ae8fce0376780d18f9d32cb6eac9e60'}
must(hash(video)===media.sha256,'MEDIA_INCOMPATIBLE')
const notes='The lantern turns above the harbor. Two sails cross the evening light. Gulls pass over the hillside. The water reflects the last sun. 🌅'
const cues=['A lantern above the pier','A sail moves through the reflection','Gulls over the hillside']
const init=()=>({media,source:{id:'notes',version:1,text:notes},archive:[],work:null,outputs:[]})
const definition=describe('frameink','seconds+utf16',{
  objects:'One 12 s synthetic clip with a pinned digest. Versioned editor notes and prewritten cues. No transcription.',
  selection:'One to five ordered, distinct, nonempty [start,end) whole-second ranges. The exact excerpt uses UTF-16 offsets.',
  identity:'One active chain. Successors have their own work IDs. Only current, offered material from the direct predecessor may be kept.',
  operation:'Share, delegate preparation, verify each source range, edit, request review, decide and write a local note.',
  authority:'Preparation permits local cue assembly only. Every write-back needs its own decision and authorized controller.',
  progress:'One preparation step per clip. The note is local. Earlier unresolved work stays visible.',
  evidence:'Pinned WebM region digests, original quotes, editorial revisions, provenance of retained materials and local outputs.',
  recovery:'Transfer control, inspect the retained prefix, assign preparation again, renew decisions. No automatic reissue after restart.'
},{
  start:['writer','purpose title clips excerpt controller'],source:['owner','version text','utf16'],
  revise:['writer','basis title clips excerpt body'],generate:['controller','basis'],prepare:['controller','basis delegation index'],
  review:['writer','basis'],approve:['owner','basis review scope','note'],publish:['controller','basis decision','note'],
  successor:['owner','basis purpose controller keep drop fresh prior','lineage']
},{select:'start',outline:'generate',step:'prepare',submit:'review',write:'publish'})
const labels=['title','clips','excerpt']
function select(s,clips,excerpt) {
  must(Array.isArray(clips)&&clips.length>0&&clips.length<=5,'RANGE')
  const unique=new Set()
  for (const i of clips) {
    fields(i,'id version unit start end')
    must(i.id===s.media.id && i.version===s.media.version,'SOURCE_CHANGED')
    must(i.unit==='seconds','UNIT')
    must(Number.isInteger(i.start)&&Number.isInteger(i.end)&&i.start>=0&&i.end<=s.media.duration&&i.start<i.end,'RANGE')
    const k=i.start+'-'+i.end
    must(!unique.has(k),'DUPLICATE')
    unique.add(k)
  }
  exactExcerpt(s.source,excerpt)
}
function unaltered(s,w) {
  return w.sourceVersion===s.source.version && w.digest===s.media.sha256
}
function eligible(s,w) {
  return unaltered(s,w) && w.clips.length>0 && !!w.excerpt
}
function ticket(w,env) {
  const d=w.delegation
  if(!d || !same(d.route,env.route) || !env.live(d.grant) || (d.principal&&!env.live(d.principal)))return false
  return env.at<d.expires && d.control===w.control.id && d.head===w.head
}
function newWork(s,c,prior=null) {
  const {args:a}=c
  return {...work(c,ref(c.requires[0])),root:prior?.root??c.key,previous:prior?basis(prior):null,purpose:text(a.purpose,140),
    sourceVersion:s.source.version,digest:s.media.sha256,clips:[],excerpt:null,title:'',
    kept:{},dropped:[],fresh:[],delegation:null,parts:[],body:'',written:null,changed:null}
}
function offers(s,w) {
  if (!w || !unaltered(s,w)) return []
  return labels.flatMap(name=>{
    const prior=w.kept[name]
    if (!w.written && (!prior || prior.valueHash!==sum(w[name])))return []
    const origin=w.written?{work:w.id,head:w.head,key:w.written.key}:prior.origin
    return [{name,valueHash:sum(w[name]),origin,from:w.id,head:w.head,confirmed:w.written?.key??prior.accepted,
      sourceVersion:w.sourceVersion,media:w.digest}]
  })
}
function link(s,w,c) {
  owner(c)
  inspect(w,c,'purpose controller keep drop fresh prior')
  const a=c.args
  must(!w.delegation&&!w.approval?.remaining&&!w.review?.pending,'PENDING')
  must(a.prior===(w.written?'settled':'leave-open'),'CHANGED')
  must(![...s.archive,w].some(x=>x.purpose===a.purpose),'DUPLICATE')
  const offer=offers(s,w)
  must(Array.isArray(a.keep)&&Array.isArray(a.drop)&&a.fresh&&Object.getPrototypeOf(a.fresh)===Object.prototype,'SHAPE')
  const chosen=[...a.keep,...a.drop]
  must(chosen.length===offer.length&&offer.every(item=>chosen.some(x=>same(x,item))),'REFERENCE')
  const next=newWork(s,c,w)
  for(const item of a.keep) {
    next.kept[item.name]={...item,accepted:c.key}
    next[item.name]=structuredClone(w[item.name])
  }
  for (const name of Object.keys(a.fresh)) {
    must(labels.includes(name)&&!next.kept[name],'REFERENCE')
    next[name]=a.fresh[name]
    next.fresh.push(name)
  }
  text(next.title,120)
  if (Object.hasOwn(a.fresh,'clips'))must(Array.isArray(next.clips)&&next.clips.length,'RANGE')
  if (Object.hasOwn(a.fresh,'excerpt'))must(next.excerpt,'REFERENCE')
  if(next.clips.length||next.excerpt)select(s,next.clips,next.excerpt)
  next.dropped=a.drop
  invalidate(w,c)
  s.archive.push(w)
  s.work=next
  return {outcome:'linked',work:next.id,previous:w.id,prior:a.prior,kept:Object.keys(next.kept)}
}
function makePart(w,c,index) {
  const clip=w.clips[index],bytes=video.subarray(edges[clip.start],edges[clip.end])
  const passages=cues.filter((_,i)=>clip.start<(i+1)*4 && clip.end>i*4)
  return {clip,index,span:[edges[clip.start],edges[clip.end]],bytes:bytes.length,sha256:hash(bytes),
    cue:passages.join(' · '),delegation:w.delegation.key,sourceVersion:w.sourceVersion,...stamp(c)}
}
function scope(w) {
  return {...basis(w),controller:w.control.grant,purpose:w.purpose,title:w.title,clips:w.clips,excerpt:w.excerpt,
    body:w.body,parts:w.parts.map(p=>p.key),media:w.digest,sourceVersion:w.sourceVersion}
}
function requireLive(s,r,env) {
  const w=s.work,req=required(w,r,env)
  if (w && r.action==='prepare'&&w.delegation) {
    req.push({grant:w.delegation.grant,until:w.delegation.expires})
    if (w.delegation.principal)req.push({grant:w.delegation.principal})
  }
  return req
}
function change(s,c) {
  const w=s.work,a=c.args
  writer(c)
  if (c.action==='source') {
    fields(a,'version text')
    owner(c)
    must(s.source.version===a.version,'SOURCE_CHANGED')
    s.source={id:'notes',version:a.version+1,text:text(a.text,1200)}
    if (w&&!w.written) {
      w.delegation=null
      w.changed=stamp(c)
      invalidate(w,c)
    }
    return {outcome:'source-updated',version:s.source.version}
  }
  if (c.action==='start') {
    fields(a,'purpose title clips excerpt controller')
    must(!w,'OVERLAP')
    select(s,a.clips,a.excerpt)
    s.work={...newWork(s,c),title:text(a.title,120),clips:a.clips,excerpt:a.excerpt,fresh:labels}
    return {outcome:'selected',work:c.key}
  }
  must(w,'WRONG_WORK')
  if(c.action==='successor')return link(s,w,c)
  must(!w.written,'COMPLETE')
  if(Object.hasOwn(management,c.action)) {
    const outcome=manage(w,c)
    w.delegation=null
    return outcome
  }
  if(c.action==='revise') {
    inspect(w,c,'title clips excerpt body')
    must(c.actor.role==='owner'||current(w,c),'CONTROL')
    select(s,a.clips,a.excerpt)
    const reset=!unaltered(s,w)||!same(w.clips,a.clips)||!same(w.excerpt,a.excerpt)
    if (reset || !w.body)must(a.body==='','SOURCE_CHANGED')
    else text(a.body)
    for(const name of labels)if(!unaltered(s,w)||!same(a[name],w[name]))delete w.kept[name]
    revise(w,c)
    Object.assign(w,{title:text(a.title,120),clips:a.clips,excerpt:a.excerpt,body:a.body,changed:null,
      sourceVersion:s.source.version,delegation:null,fresh:labels.filter(n=>!w.kept[n])})
    if (reset)w.parts=[]
    return {outcome:'revised',head:w.head,sourceReset:reset}
  }
  must(eligible(s,w),'SOURCE_CHANGED')
  if (c.action==='generate') {
    inspect(w,c)
    active(w,c)
    must(!w.body && !w.delegation && w.parts.length<w.clips.length,'NOT_READY')
    w.delegation={...stamp(c),route:c.route,control:w.control.id,head:w.head,principal:c.delegated,expires:c.at+600_000}
    return {outcome:'assigned',remaining:w.clips.length-w.parts.length}
  }
  if(c.action==='prepare') {
    inspect(w,c,'delegation index')
    active(w,c)
    const d=w.delegation
    must(d&&a.delegation===d.key&&same(d.route,c.route)&&d.grant===c.actor.grant&&d.head===w.head&&
      d.control===w.control.id&&c.at<d.expires,'STALE_DECISION')
    must(!w.body && a.index===w.parts.length && a.index<w.clips.length,'ORDER')
    const part=makePart(w,c,a.index)
    w.parts.push(part)
    if(w.parts.length===w.clips.length) {
      w.body=w.parts.map(x=>x.clip.start+'–'+x.clip.end+'s  '+x.cue).join('\n')+'\n\n'+w.excerpt.quote
      w.delegation=null
      revise(w,c)
    }
    return {outcome:'assembled',index:part.index,sha256:part.sha256,complete:!!w.body}
  }
  if (c.action==='review') {
    inspect(w,c)
    must(c.actor.role==='owner'||current(w,c),'CONTROL')
    must(w.body&&!w.delegation&&!w.review&&!w.approval,'NOT_READY')
    w.review={...stamp(c),scope:scope(w),pending:true}
    return {outcome:'in-review',scope:w.review.scope}
  }
  if (c.action==='approve') {
    owner(c);inspect(w,c,'review scope')
    must(!w.approval&&w.review?.pending&&w.review.key===a.review&&same(a.scope,w.review.scope)&&same(scope(w),a.scope),'NEED_REVIEW')
    w.approval=decision(w,c,a.scope,1)
    w.review.pending=false
    return {outcome:'approved',decision:c.key}
  }
  if(c.action==='publish') {
    inspect(w,c,'decision')
    const d=spendable(w,c,scope(w))
    must(a.decision===d.id && w.body && w.parts.length===w.clips.length,'STALE_DECISION')
    w.written={...take(d,c),work:w.id,head:w.head,external:'unconfirmed'}
    s.outputs.push({...w.written,content:scope(w)})
    return {outcome:'local-write',work:w.id,external:'unconfirmed'}
  }
  throw Error('UNSUPPORTED')
}
function present(s,env) {
  const w=s.work,person=env.actor.role==='owner',write=person||env.actor.role==='agent'
  const actions=[]
  const live=w?!!env.live(w.control.grant):false
  const valid=w?eligible(s,w):false
  const assigned=w?ticket(w,env):false
  const status=w?validDecision(w.approval,env,scope(w)):'absent'
  if(person)actions.push('source')
  if(!w&&write)actions.push('start')
  if(w&&person&&!w.pause&&!w.delegation&&!w.approval?.remaining&&!w.review?.pending)actions.push('successor')
  if(w&&!w.written) {
    actions.push(...managementActions(w,env))
    if(!w.pause&&live&&write&&(person||current(w,env))) {
      actions.push('revise')
      if(valid&&current(w,env)) {
        if(!w.body&&!w.delegation&&w.parts.length<w.clips.length)actions.push('generate')
        if(assigned)actions.push('prepare')
        if(status==='matches')actions.push('publish')
      }
      if(valid&&w.body&&!w.approval&&!w.review)actions.push('review')
      if(valid&&person&&w.review?.pending&&!w.approval)actions.push('approve')
    }
  }
  const phase=!w?'ready':w.written?'published':w.pause?'paused':!unaltered(s,w)?'changed':!live?'transfer':
    w.approval?(status==='matches'?'approved':'renew'):w.review?'review':w.body?'draft':
    assigned?'processing':w.delegation?'renew':'selected'
  const prior=s.archive.filter(x=>!x.written).map(x=>({work:x.id,purpose:x.purpose,done:x.parts.length,total:x.clips.length,
    last:x.head,paused:!!x.pause,closed:false}))
  const stages=(w?.clips??[]).map((clip,index)=>{
    const evidence=w.parts[index]
    return {index,clip,status:evidence?(unaltered(s,w)?'prepared':'earlier-source'):
      assigned&&index===w.parts.length?'assigned':'not-started',key:evidence?.key??null}
  })
  const progress={phase,stages,done:w?.parts.length??0,total:w?.clips.length??0,sourceCurrent:w?unaltered(s,w):true,
    next:assigned?w.parts.length:null,previousOpen:prior,remaining:w&&!w.written?1:0,external:w?.written?.external??null}
  return {actions,progress,offers:offers(s,w),eligibility:status,handoff:handoff(s,env,actions,{
    previous:w?.previous??null,effects:{prepared:w?.parts??[],outputs:s.outputs},open:progress,cancelled:[],
    eligibility:{decision:status,assigned},dependencies:{clips:w?.clips??[],excerpt:w?.excerpt??null,kept:w?.kept??{}},
    excluded:w?.dropped??[]})}
}
export const frameink={id:'frameink',title:'FrameInk',definition,init,require:requireLive,change,present}

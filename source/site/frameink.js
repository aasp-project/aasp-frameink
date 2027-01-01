import {el,t,box,label,group,small,bold,button,tool,icon,field,phase,actor,detail,raw,short} from './components.js'
import {params} from './actions.js'
import {same} from './helpers.js'
export const title='FrameInk'
export const identity='9aa47e7fed3fa5fc4ba36fcd8469598f1ce6628ac80a0d4e4186cb7f27a6edd8'
let asset=null,playback=null
const clip=(start,end)=>({id:'harbor',version:1,unit:'seconds',start,end})
const original=()=>[clip(0,4),clip(4,8),clip(8,12)]
const excerpt=(x,start=0,end=x.text.length)=>({id:x.id,version:x.version,start,end,unit:'utf16',quote:x.text.slice(start,end)})
const span=x=>x.start+'–'+x.end+'s'
export function seed(s) {
  const w=s.data.work
  return {title:w?.title??'Harbor at last light',clips:w?.clips.length?w.clips:original(),
    excerpt:w?.excerpt??excerpt(s.data.source),purpose:w?.purpose??'Opening sequence',body:w?.body??''}
}
export function leave(){
  if(playback){playback.pause();playback.removeAttribute('src');playback.load()}
  if(asset?.url) URL.revokeObjectURL(asset.url)
  playback=asset=null
}
function player(ctx) {
  if (playback)return playback
  const media=ctx.s.data.media
  playback=el('video',{controls:true,playsInline:true,muted:true,preload:'auto','aria-label':t('Harbor animation','港湾动画')})
  const holder=asset={}
  ctx.call('media',{space:ctx.s.route.space}).then(async answer=>{
    if(holder!==asset)return
    if(!same(media,answer.metadata))throw Error('MISMATCH')
    const bytes=Uint8Array.from(atob(answer.content),x=>x.charCodeAt(0))
    const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),i=>i.toString(16).padStart(2,'0')).join('')
    if(digest!==media.sha256) throw Error('MISMATCH')
    if(holder!==asset)return
    holder.url=URL.createObjectURL(new Blob([bytes],{type:media.mime}))
    playback.src=holder.url
  }).catch(()=>{if(holder===asset) ctx.toast(t('Cannot verify the sample. Reconnect before continuing.','无法核实样片，请重新连接。'))})
  return playback
}
export function reply(s) {
  const p=s.progress
  if(!s.data.work)return t('Share a clip selection, then ask me to assemble a note from the supplied cues.','共享片段后，请我依据预制提示整理文稿。')
  if(p.phase==='changed')return t('Your source changed. Choose a new excerpt under Editor notes. Save, then assign preparation again.','来源已变。请在编辑原文中重新选取引文，保存后再次委托。')
  if (p.phase==='published')return t('The note was written locally. No external result is confirmed.','已写回本机，外部结果未证实。')+
    (p.previousOpen.length?t(' Open earlier work · ',' 早期未结工作 · ')+p.previousOpen.length:'')
  if(!p.total)return t('Only a title was retained. Choose fresh footage and an excerpt before preparing.','仅保留标题。整理前请重新选片段与原文。')
  return phase(p.phase)+' · '+p.done+'/'+p.total+t(' clip notes ready. ',' 段已整理。')+
    (p.phase==='approved'?t('Write the approved note when ready.','可写回批准稿。'):t('Write-back requires approval.','写回需要单独批准。'))
}
export function parse(s,d,line,g) {
  const verb=({'选择':'select','整理':'outline','下一步':'step','送审':'submit','写回':'write'})[line]??line.toLowerCase()
  if(!Object.hasOwn(s.definition.verbs,verb))return null
  const action=s.definition.verbs[verb],w=s.data.work
  return {verb,action,make:()=>{
    if(action==='start')return share(d,g)
    if(action==='prepare')return step(w)
    if(action==='publish')return params(w,{decision:w.approval.id})
    return params(w)
  }}
}
const share=(d,g)=>({title:d.title,purpose:d.purpose,clips:d.clips,excerpt:d.excerpt,controller:g.grant})
const step=w=>params(w,{delegation:w.delegation.key,index:w.parts.length})
export function suggestions(s,d,list){
  for (const [k,v] of [['start','select'],['generate','outline'],['review','submit'],['publish','write']])
    if (list.includes(k))return [v]
  return []
}
export const help=()=>t('“select” shares your selection. “outline” delegates the saved clips. “step” handles one assigned clip. “submit” requests review. “write” applies the approved saved note. “status” reads progress.',
  '“选择”共享当前选区。“整理”委托已保存片段。“下一步”整理一段。“送审”请求审阅。“写回”应用已批准的存稿。“状态”查看进度。')
export function summary(s) {
  const w=s.data.work
  return box('stack',bold(w.title),small(w.purpose+' · '+actor(w.control.subject)+' · v'+w.revision),
    small(w.clips.map(span).join(' / ')),box('prose',w.body),
    detail(t('Original text and prepared segments','原文与分段依据'),raw({excerpt:w.excerpt,parts:w.parts,retained:w.kept})))
}
export function meter({s}) {
  const p=s.progress
  if(!p.sourceCurrent && p.phase!=='published')return box('meter',small(t('Earlier source · ','旧来源 · ')+p.done+' / '+p.total+t(' clips',' 段')))
  return box('meter',p.total?el('progress',{max:p.total,value:p.done,'aria-label':t('Clips prepared','已整理片段')}):null,
    small(p.done+' / '+p.total+t(' clips',' 段')))
}
function nextWork(ctx){
  const {s,confirm,doIt}=ctx,w=s.data.work
  const keep=s.offers.map(item=>({item,check:el('input',{type:'checkbox','data-id':'keep-'+item.name})}))
  const purpose=el('input',{value:'Cut '+(s.data.archive.length+2),maxLength:140,'data-id':'new-purpose'})
  const heading=el('input',{value:'Another evening',maxLength:120,'data-id':'new-title'})
  const rawSource=el('input',{type:'checkbox','data-id':'fresh-sources'})
  confirm(t('Start a linked piece','新建后继工作'),box('stack',
    small(t('Only checked materials from this immediate predecessor carry over. Everything else is dropped. Approval and control do not carry over.',
      '仅从直接前序保留勾选材料，其余舍弃。批准与控制不继承。')),
    field(t('New purpose','新目的'),purpose),
    ...keep.map(({item,check})=>el('label',{className:'sourceName'},check,t('Keep ','保留 ')+item.name+' · '+short(item.from))),
    field(t('New title if not kept','未保留标题时采用'),heading),
    el('label',{className:'sourceName'},rawSource,t('Select fresh source ranges 0–4, 4–8, 8–12 s and current notes v',
      '另选 0–4、4–8、8–12 秒片段及当前原文 v')+s.data.source.version),
    small(t('Keep both the clip list and excerpt, or neither. You may keep only the title and add sources later.',
      '片段与引文须一起保留或一起舍弃。可仅保留标题，随后再选素材。')),
    small(w.written?t('The prior local result is preserved.','保留前次本地结果。'):
      t('This leaves the earlier request unresolved. It will remain in history.','前项仍未结清，将保留在历史中。')),
    detail(t('Offered materials','可保留材料'),raw(s.offers))),
    ()=>{
      const chosen=keep.filter(x=>x.check.checked).map(x=>x.item)
      const fresh={}
      if (!chosen.some(x=>x.name==='title'))fresh.title=heading.value
      if (rawSource.checked)Object.assign(fresh,{clips:original(),excerpt:excerpt(s.data.source)})
      return doIt('successor',params(w,{purpose:purpose.value,controller:s.assistant?.grant??s.access.grant,
        keep:chosen,drop:keep.filter(x=>!x.check.checked).map(x=>x.item),fresh,prior:w.written?'settled':'leave-open'}))
    })
}
export function canvas(ctx) {
  const {s,d,edit,doIt,can,confirm}=ctx,w=s.data.work
  const x=s.data.source,isStart=can('start'),editable=isStart||can('revise')
  const video=player(ctx)
  function changeSource() {
    const input=el('textarea',{value:x.text,maxLength:1200,'data-id':'source-text','aria-label':t('Editor notes','编辑原文')})
    confirm(t('Correct the shared source','更正共享来源'),box('stack',input,
      small(t('Dependent preparation stops. A fresh version and approval will be required.','相关整理将停下，须使用新版本并重新批准。'))),
      ()=>doIt('source',{version:x.version,text:input.value}))
  }
  const text=el('textarea',{value:x.text,readOnly:true,'data-id':'notes','aria-label':t('Reference text','参考原文')})
  const choose=()=>{
    const i=text.selectionStart,j=text.selectionEnd
    if(i===j)return ctx.toast(t('Select some text.','请选择文字。'))
    edit({excerpt:excerpt(x,i,j)},true)
  }
  const preview=box('preview',video,label('timecode','12 s · VP8'))
  const segments=d.clips.map((item,i)=>{
    const number=k=>el('input',{type:'number',min:0,max:12,step:1,value:item[k],disabled:!editable,
      'aria-label':(k==='start'?t('Start','开始'):t('End','结束'))+' '+(i+1),'data-id':'clip-'+i+'-'+k,
      oninput:event=>edit({clips:d.clips.map((clip,j)=>j===i?{...clip,[k]:event.target.value===''?-1:Number(event.target.value)}:clip)})})
    const phaseClass=s.progress.sourceCurrent && same(w?.parts[i]?.clip??null,item)?' done':
      s.progress.next===i&&same(w?.clips[i]??null,item)?' underway':''
    return box('segment'+phaseClass,label('number',phaseClass===' done'?icon('tick'):String(i+1).padStart(2,'0')),tool(t('Play from here','从这里播放'),'play',()=>{video.currentTime=d.clips[i].start;video.play().catch(()=>{})}),
      number('start'),label('','–'),number('end'),label('','s'),
      editable&&d.clips.length>1?tool(t('Remove range','移除片段'),'close',()=>edit({clips:d.clips.filter((_,j)=>j!==i)},true)):null)
  })
  const inputs=box('stack',group(bold(t('Clip order','片段次序')),label('push'),
      editable&&d.clips.length<5?button(t('Add range','增加片段'),()=>edit({clips:d.clips.concat(clip(0,1))},true),'plain','plus','add-range'):null),
    box('segments',segments),small(t('Whole seconds · End excluded · Order shown','整数秒 · 不含结束点 · 按显示顺序')),

    box('source',group(bold(t('Editor notes','编辑原文')),label('version','v'+x.version),label('push'),
      can('source')?button(t('Correct source','更正来源'),changeSource,'plain','edit','source'):null),
      box('quotation',x.text),small(t('Supplied reference text, no audio transcription.','编辑提供的参考文本，无语音转写。')),
      d.excerpt.version!==x.version?box('warn',t('Choose the current source.','请选取新原文。')):small(t('Selected ','选中 '),
        '['+d.excerpt.start+', '+d.excerpt.end+') · UTF-16'),
      editable?detail(t('Choose exact excerpt','选择确切引文'),box('stack',text,group(
        button(t('Use selection','采用所选'),choose,'secondary'),
        button(t('Use full text','采用全文'),()=>edit({excerpt:excerpt(x)},true),'plain','','whole')))):null))
  const heading=editable?box('planning',field(t('Title','标题'),el('input',{value:d.title,maxLength:120,'data-id':'title',oninput:e=>edit({title:e.target.value})})),
      isStart?field(t('Purpose','目的'),el('input',{value:d.purpose,maxLength:140,'data-id':'purpose',oninput:e=>edit({purpose:e.target.value})})):null):null
  const buttons=[]
  if(isStart)buttons.push(button(t('Share selection','共享选择'),()=>doIt('start',share(d,s.assistant??s.access)),'primary','arrow','start'))
  if(can('review'))buttons.push(button(t('Send for review','提交审阅'),()=>doIt('review',params(w)),'primary','arrow','review'))
  if(can('approve'))buttons.push(button(t('Review & approve','审核并批准'),()=>ctx.approve(),'primary','tick','approve'))
  if(can('generate'))buttons.push(button(t('Start manual preparation','开始手动整理'),
    ()=>doIt('generate',params(w)),'primary','play','manual-start'))
  if(can('prepare'))buttons.push(button(t('Prepare clip ','整理片段 ')+(s.progress.next+1),
    ()=>doIt('prepare',step(w)),'primary','arrow','manual-step'))
  if(can('publish'))buttons.push(button(t('Write approved note','写回批准稿'),()=>doIt('publish',params(w,{decision:w.approval.id})),'primary','tick','publish'))
  if(can('pause')&&s.progress.phase==='processing')buttons.push(
    button(t('Pause preparation','暂停整理'),()=>doIt('pause',params(w,{decision:null})),'primary','pause','pause-progress'))
  if(can('revise'))buttons.push(button(t('Save revision','保存修订'),()=>{
    const reset=!s.progress.sourceCurrent||!same(w.clips,d.clips)||!same(w.excerpt,d.excerpt)
    const save=()=>doIt('revise',params(w,{title:d.title,clips:d.clips,excerpt:d.excerpt,body:reset?'':d.body}))
    if(reset||w.delegation||w.approval)confirm(t('Revise this selection?','修订当前选区？'),reset?
      t('Changed sources will clear earlier preparation. Review the new material before assigning it again.','来源变化将清除旧整理结果。核对后请重新委托。'):
      t('This stops pending preparation and withdraws unused approval.','停止待执行的整理并撤销未用批准。'),save)
    else save()
  },!buttons.length?'primary':'secondary','edit','revise'))
  if(can('successor'))buttons.push(button(t('Linked piece','新建后继'),()=>nextWork(ctx),'secondary','plus','successor'))
  const note=w?.body?box('stack',w.written?box('formal',bold(w.title),box('prose',w.body),small(reply(s))):
    editable?field(t('Candidate text','候选文稿'),el('textarea',{value:d.body,maxLength:3200,'data-id':'body',oninput:e=>edit({body:e.target.value})})):summary(s)):null
  return box('canvas',box('intro',box('',label('eyebrow',t('FRAMEINK  /  COASTAL STUDY','FRAMEINK  /  港湾观察')),
      el('h1',{},t('Harbor cut','港湾片段')),small(t('Silent loop · Local editorial cues','无声样片 · 本地编辑提示')))),
    preview,
    w?box('strip',bold(phase(s.progress.phase)),small(w.purpose+' · v'+w.revision),meter({s})):null,
    note,heading,
    group(buttons,editable?small(t('Source v','来源 v')+d.excerpt.version+' · '+d.clips.length+t(' clips',' 段')):null),
    inputs,
    w?detail(t('Evidence and earlier work','分段证据与前序工作'),raw({parts:w.parts,retained:w.kept,previous:w.previous,stillOpen:s.progress.previousOpen})):null)
}

'use strict'
const {test}=require('node:test'),assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const js=fs.readFileSync(path.join(__dirname,'../confirm-deletion.js'),'utf8')
function setup({enabled=false,origin='https://mauyed.github.io',framed=false}={}){
  const nodes={},calls=[],history=[],replies=[]
  for(const id of ['consent','confirm','status','message'])nodes[id]={checked:false,disabled:true,textContent:'',handlers:{},addEventListener(k,fn){this.handlers[k]=fn}}
  const window={};window.self=window;window.top=framed?{}:window
  const context={window,location:{origin,pathname:'/kalima-quest-privacy/confirm-deletion.html',hash:'#request='+('a'.repeat(16))+'&challenge='+('b'.repeat(43))},URLSearchParams,AbortSignal,
    history:{replaceState:(...a)=>history.push(a)},document:{getElementById:id=>nodes[id]},
    fetch:async(...a)=>{calls.push(a);const next=replies.shift();if(next instanceof Error)throw next;return next}}
  vm.runInNewContext(enabled?js.replace('const ENABLED = false','const ENABLED = true').replace('const BASE = null',"const BASE = 'https://phase5-isolated.example.invalid/v1/account/external-delete'"):js,context)
  return {nodes,calls,history,replies}
}
test('draft is disabled, fragment removed, no requests or consent possible',()=>{
  const {nodes,calls,history}=setup()
  assert.equal(history[0][2],'/kalima-quest-privacy/confirm-deletion.html')
  assert.equal(nodes.confirm.disabled,true);assert.equal(nodes.consent.disabled,true);assert.equal(calls.length,0)
})
test('approved build requires exact page origin, top frame, explicit consent; token only in JSON body',async()=>{
  for(const options of [{origin:'https://bad.invalid'},{framed:true}]){
    const {nodes,calls}=setup({enabled:true,...options})
    assert.equal(nodes.confirm.disabled,true);assert.equal(calls.length,0)
  }
  const {nodes,calls,replies}=setup({enabled:true})
  assert.equal(nodes.confirm.disabled,true)
  assert.equal(nodes.status.disabled,true)
  await nodes.confirm.handlers.click();assert.equal(calls.length,0)
  nodes.consent.checked=true;nodes.consent.handlers.change()
  assert.equal(nodes.confirm.disabled,false)
  replies.push(new Error('lost response'))
  await nodes.confirm.handlers.click()
  assert.equal(calls.length,1)
  assert.equal(calls[0][0],'https://phase5-isolated.example.invalid/v1/account/external-delete')
  assert.equal(calls[0][1].credentials,'omit')
  assert.deepEqual(JSON.parse(calls[0][1].body),{request:'a'.repeat(16),challenge:'b'.repeat(43),confirm:'DELETE'})
  assert.match(nodes.message.textContent,/not confirmed/)
  replies.push({ok:true,json:async()=>({status:'pending'})})
  await nodes.status.handlers.click();assert.match(nodes.message.textContent,/progress/)
  assert(!Object.hasOwn(JSON.parse(calls[1][1].body),'confirm'))
  replies.push({ok:true,json:async()=>({status:'deleted'})})
  await nodes.status.handlers.click();assert.match(nodes.message.textContent,/confirmed/)
  assert.equal(nodes.confirm.disabled,true);assert.equal(nodes.status.disabled,true)
})

import puppeteer from '/tmp/estimate-pdf-qa/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
import fs from 'node:fs';
import superjson from 'superjson';
import assert from 'node:assert/strict';

// Every tRPC response is synthetic. No mutation or authentication request reaches the live DB.
const dir='/tmp/detail-response-date-qa'; fs.mkdirSync(dir,{recursive:true});
const snapshot=JSON.parse(fs.readFileSync('/home/ubuntu/detail-response-before.json','utf8'));
const base={...snapshot.cases[0],id:9999901,requestNumber:'TEST-UI-RESPONSE-NOT-SAVED',storeName:'対応予定入力の合成画面',urgency:'A',requestContent:'建具修理',categoryLarge:null,categoryMedium:null,categorySmall:null,status:'施工待ち',progressStage:'承認済',partnerId:null,assigneeId:null,responsibleOfficer:null,storeId:null,firstResponseDate:null,responsePlannedDate:null,surveyDate:null,constructionDate:null,completedAt:null,completionDeadline:null,notes:null};
const browser=await puppeteer.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const errors:string[]=[]; const report:any[]=[];
async function click(page:any,text:string){const handle=await page.evaluateHandle((text:string)=>Array.from(document.querySelectorAll('[data-testid="case-response-date-card"] button')).find((el:any)=>el.textContent.trim()===text&&!el.disabled),text);const el=handle.asElement();assert(el,'Missing enabled button '+text);await el.evaluate((e:any)=>e.scrollIntoView({block:'center'}));await el.click();await handle.dispose();}
async function fill(page:any,id:string,value:string){await page.$eval(id,(el:any,value:string)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value')!.set!.call(el,value);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));},value);}
try{
 for(const scenario of [{role:'owner',width:1280,urgent:false},{role:'user',width:390,urgent:false},{role:'admin',width:390,urgent:true},{role:'partner',width:390,urgent:false},{role:'customer',width:390,urgent:false}]){
  const context=await browser.createBrowserContext();const page=await context.newPage();page.on('pageerror',(e:any)=>errors.push(String(e)));await page.setViewport({width:scenario.width,height:1000});
  const item={...base,urgency:scenario.urgent?'S':'A'};const logs:any[]=[];let saves=0,fail=false,hold=false,release:(()=>void)|null=null;const queries:string[]=[];
  await page.setRequestInterception(true);page.on('request',async(req:any)=>{try{
   const url=new URL(req.url());if(!url.pathname.startsWith('/api/trpc/')){await req.continue();return;}
   const names=decodeURIComponent(url.pathname.split('/api/trpc/')[1]).split(',');const result=[];
   for(const [i,name] of names.entries()){
    queries.push(name);let data:any=[];
    if(name==='auth.me')data={...snapshot.users.find((u:any)=>u.role==='owner'),id:9999911,role:scenario.role,name:'合成検証ユーザー',email:'qa@example.test',disabledAt:null,areaAccessMode:'all',allowedPrefectures:null,partnerId:null};
    else if(name==='cases.get')data=item;
    else if(name==='cases.partnerEditableCaseIds')data=[];
    else if(name==='deadline.get')data={deadline:null,status:item.status};
    else if(name==='internalMemo.get')data={text:'',version:0};
    else if(name==='cases.responseDateHistory')data=logs;
    else if(name==='cases.setResponseDate'){
      const raw=JSON.parse(req.postData()??'{}');const input:any=superjson.deserialize(raw[i]??raw);assert.equal(input.id,item.id);assert.equal(input.kind,scenario.urgent?'first_response':'planned_response');saves++;
      if(fail){fail=false;result.push({error:superjson.serialize({message:'合成保存失敗・再試行してください',code:-32603,data:{code:'INTERNAL_SERVER_ERROR',httpStatus:500,path:name}})});continue;}
      if(hold)await new Promise<void>(resolve=>{release=resolve;});
      const field=scenario.urgent?'firstResponseDate':'responsePlannedDate';const before=(item as any)[field];(item as any)[field]=input.date?new Date(input.date+'T12:00:00+09:00'):null;
      logs.unshift({id:saves,kind:input.kind,beforeDate:before,afterDate:(item as any)[field],note:input.note,recordedByName:'合成検証',recordedAt:new Date()});data={changed:true};
    } else if(req.method()==='POST')throw new Error('Unexpected mutation '+name);
    result.push({result:{data:superjson.serialize(data)}});
   }
   await req.respond({status:200,contentType:'application/json',body:JSON.stringify(url.searchParams.has('batch')?result:result[0])});
  }catch(e){errors.push(String(e));await req.abort();}});
  await page.goto('http://127.0.0.1:3000/cases/'+item.id,{waitUntil:'networkidle0',timeout:60000});
  if(['partner','customer'].includes(scenario.role)){
   await page.waitForFunction(()=>document.body.innerText.includes('対応予定入力の合成画面'));
   assert.equal(await page.$('[data-testid="case-response-date-card"]'),null);assert(!queries.includes('cases.responseDateHistory'));report.push({...scenario,externalHidden:true});await context.close();continue;
  }
  const card='[data-testid="case-response-date-card"]';const date='#response-date-'+item.id,note='#response-note-'+item.id;await page.waitForSelector(card,{visible:true});
  assert((await page.$eval(card,(e:any)=>e.textContent)).includes(scenario.urgent?'初回対応日（実績）':'対応予定日'));
  const first=scenario.urgent?'2026-12-07':'2027-01-31',second=scenario.urgent?'2026-12-08':'2027-02-02';
  await fill(page,date,first);await page.type(note,'合成の日程調整・実績確認');await click(page,'キャンセル');assert.equal(saves,0);assert.equal(await page.$eval(date,(e:any)=>e.value),'');assert.equal(await page.$eval(note,(e:any)=>e.value),'');
  await fill(page,date,first);await page.type(note,'合成の日程調整・実績確認');fail=true;await click(page,'保存');await page.waitForFunction(()=>document.body.innerText.includes('合成保存失敗'));assert.equal(await page.$eval(date,(e:any)=>e.value),first);assert.equal(await page.$eval(note,(e:any)=>e.value),'合成の日程調整・実績確認');
  hold=true;await click(page,'保存');await page.waitForFunction(()=>document.querySelector('[data-testid="case-response-date-card"]')?.textContent?.includes('保存中...'));assert.equal(await page.$eval(date,(e:any)=>e.disabled),true);assert(release);release!();hold=false;
  await page.waitForFunction((value:string)=>document.querySelector('[data-testid="case-response-date-card"]')?.textContent?.includes('登録済み：'+value),{},first);
  await fill(page,date,second);await page.type(note,'合成の変更確認理由');await click(page,'保存');await page.waitForFunction((value:string)=>document.querySelector('[data-testid="case-response-date-card"]')?.textContent?.includes('登録済み：'+value),{},second);
  await page.type(note,'合成の日付解除理由');await click(page,'日付を解除');await page.waitForFunction(()=>document.querySelector('[data-testid="case-response-date-card"]')?.textContent?.includes('登録済み：未入力'));
  await page.$eval(card,(e:any)=>e.scrollIntoView({block:'center'}));await page.screenshot({path:dir+`/${scenario.role}-${scenario.width}.png`});
  assert.equal(logs.length,3);assert.equal(saves,4);assert.equal(item.status,base.status);assert.equal(item.progressStage,base.progressStage);assert.equal(item.surveyDate,null);assert.equal(item.constructionDate,null);assert.equal(item.completedAt,null);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
  report.push({...scenario,cancelSafe:true,errorDraftRetained:true,loadingDisabled:true,setChangeClear:true,history:logs.length,mutationsSyntheticOnly:true});console.log('PASSED',scenario);await context.close();
 }
 assert.deepEqual(errors,[]);fs.writeFileSync(dir+'/result.json',JSON.stringify({report,errors},null,2));console.log('ALL_DETAIL_RESPONSE_UI_PASSED');
}catch(e){for(const[i,p]of(await browser.pages()).entries())try{console.log('FAIL_BODY',(await p.$eval('body',(e:any)=>e.innerText)).slice(-3000));await p.screenshot({path:dir+`/failure-${i}.png`});}catch{}throw e;}
finally{await browser.close();}

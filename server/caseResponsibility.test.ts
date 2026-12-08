import {beforeAll,afterAll,describe,it,expect} from 'vitest';
import {and,eq,inArray} from 'drizzle-orm';
import {appRouter} from './routers';
import {getDb,deleteCase} from './db';
import {users,cases,partners,responsibleOfficerAccounts,caseResponsibilityLogs} from '../drizzle/schema';
import type {TrpcContext} from './_core/context';
import {OFFICER_KEYS,RESPONSIBILITY_START_MS,RESPONSIBILITY_DELAY_MS,requiresResponsibilityAlert,summarizePersonalCases} from '../shared/caseResponsibility';
function caller(id:number,role:NonNullable<TrpcContext['user']>['role']='user',area?:string[]){const now=new Date();return appRouter.createCaller({user:{id,openId:`responsibility-test-${id}`,name:'権限テスト',email:`${id}@example.test`,role,loginMethod:'manus',areaAccessMode:area?'selected':'all',allowedPrefectures:area?JSON.stringify(area):null,createdAt:now,updatedAt:now,lastSignedIn:now},req:{protocol:'https',headers:{}} as TrpcContext['req'],res:{} as TrpcContext['res']});}
describe('案件責任者の日時・集計',()=>{
 const now=Date.parse('2026-10-11T07:00:00+09:00');const row={status:'受付',responsibleOfficer:null,requestDate:new Date(RESPONSIBILITY_START_MS),createdAt:new Date(now-RESPONSIBILITY_DELAY_MS)};
 it('登録から120時間ちょうどで対象、1ms前は対象外',()=>{expect(requiresResponsibilityAlert(row,now)).toBe(true);expect(requiresResponsibilityAlert(row,now-1)).toBe(false);});
 it('依頼日はJST10月1日以降だけ、登録日時と依頼日時を混同しない',()=>{expect(requiresResponsibilityAlert({...row,requestDate:new Date(RESPONSIBILITY_START_MS-1)},now)).toBe(false);expect(requiresResponsibilityAlert({...row,createdAt:new Date(now)},now)).toBe(false);});
 it('日付なし・不正・未来・決定済みは対象外',()=>{for(const value of [null,'invalid'])expect(requiresResponsibilityAlert({...row,createdAt:value},now)).toBe(false);expect(requiresResponsibilityAlert({...row,responsibleOfficer:'miyoshi'},now)).toBe(false);expect(requiresResponsibilityAlert({...row,createdAt:new Date(now+1)},now)).toBe(false);});
 it.each(['完了','クローズ','失注'])('%sは未決定アラートから除外',status=>expect(requiresResponsibilityAlert({...row,status},now)).toBe(false));
 it('個人集計は完了と失注を分離し緊急度・進捗を集計',()=>{expect(summarizePersonalCases([{status:'受付',urgency:'S',progressStage:'未対応'},{status:'完了',urgency:'B'},{status:'失注',urgency:'A'}])).toMatchObject({total:3,active:1,completed:1,lost:1,urgent:1,byStatus:{受付:1,完了:1,失注:1}});});
});
describe('責任者・本人限定API実DB',()=>{
 let ids:number[]=[],partnerIds:number[]=[],userIds:number[]=[],fixtureId=0,assignedId=0,companyId=0;let currentTargetOfficer:string;let db:NonNullable<Awaited<ReturnType<typeof getDb>>>;
 async function currentPersonalIds(){
  const accounts=await db.select().from(responsibleOfficerAccounts).where(eq(responsibleOfficerAccounts.officerKey,'kihara'));
  const ownIds=new Set(accounts.map(x=>x.userId));
  const rows=await db.select({id:cases.id,assigneeId:cases.assigneeId,responsibleOfficer:cases.responsibleOfficer}).from(cases);
  return new Set(rows.filter(x=>x.responsibleOfficer==='kihara'||(x.assigneeId!==null&&ownIds.has(x.assigneeId))).map(x=>x.id));
 }
 beforeAll(async()=>{db=(await getDb())!;const suffix=Date.now().toString();
  for(const [i,role] of ['user','user','partner','customer'].entries()){const [row]=await db.insert(users).values({openId:`responsibility-fixture-${suffix}-${i}`,name:'責任者テスト',email:`responsibility-${suffix}-${i}@example.test`,role:role as 'user'}).$returningId();userIds.push(row.id);}
  await db.insert(responsibleOfficerAccounts).values({userId:userIds[0],officerKey:'kihara'});
  // 実名簿は変更せず、入替後も在籍中の現行責任者を新規割当テストへ使用する。
  const candidates=await caller(userIds[0]).responsibility.options();
  const target=candidates.find(x=>x.eligible&&x.key!=='kihara');
  if(!target)throw new Error('在籍中の現行責任者が不足しています');
  currentTargetOfficer=target.key;
  // 旧本人の確認済みログイン情報も合成データとして保持する。
  const [shindoFixture]=await db.insert(users).values({openId:`responsibility-fixture-${suffix}-shindo`,name:'合成責任者',email:`responsibility-${suffix}-shindo@example.test`,role:'user'}).$returningId();userIds.push(shindoFixture.id);
  await db.insert(responsibleOfficerAccounts).values({userId:shindoFixture.id,officerKey:'shindo'});
  const [company]=await db.insert(partners).values({name:`TEST-RESPONSIBILITY-PARTNER-${suffix}`,userId:userIds[2]}).$returningId();companyId=company.id;partnerIds.push(company.id);
  const realCreated=new Date(Date.now()-6*24*60*60*1000);
  for(let i=0;i<3;i++){const [row]=await db.insert(cases).values({requestNumber:`TEST-RESPONSIBILITY-${suffix}-${i}`,storeName:'責任者検証店舗',prefecture:i===2?'東京都':'山口県',requestDate:new Date('2026-10-01T00:00:00+09:00'),createdAt:realCreated,assigneeId:i===1?userIds[0]:null,partnerId:i===1?company.id:null,requestContent:'照明修理 見積12万円',estimatedCost:120000,notes:'社内秘密'}).$returningId();ids.push(row.id);}fixtureId=ids[0];assignedId=ids[1];
 },30000);
 afterAll(async()=>{for(const id of ids)await deleteCase(id);if(partnerIds.length)await db.delete(partners).where(inArray(partners.id,partnerIds));if(userIds.length){await db.delete(responsibleOfficerAccounts).where(inArray(responsibleOfficerAccounts.userId,userIds));await db.delete(users).where(inArray(users.id,userIds));}},30000);
 it('指定本人だけアラートを取得、他の管理者も取得できない',async()=>{const result=await caller(userIds[0]).responsibility.alerts();expect(result.eligible).toBe(true);expect(result.rows.some(x=>x.id===fixtureId)).toBe(true);expect(await caller(userIds[1],'admin').responsibility.alerts()).toMatchObject({eligible:false,count:0,rows:[]});expect(await caller(userIds[2],'partner').responsibility.alerts()).toMatchObject({eligible:false,rows:[]});});
 it('責任者は5名だけ、担当者・ステータス・日付不変、監査と即アラート消失',async()=>{const [before]=await db.select().from(cases).where(eq(cases.id,fixtureId));expect((await caller(userIds[0]).responsibility.set({caseId:fixtureId,officerKey:'kihara'})).changed).toBe(true);const [after]=await db.select().from(cases).where(eq(cases.id,fixtureId));for(const key of ['status','progressStage','assigneeId','partnerId','surveyDate','completedAt','constructionDate','requestDate'] as const)expect(after[key]).toEqual(before[key]);expect((await caller(userIds[0]).responsibility.alerts()).rows.some(x=>x.id===fixtureId)).toBe(false);expect((await caller(userIds[0]).responsibility.history({caseId:fixtureId}))[0]).toMatchObject({beforeOfficer:null,afterOfficer:'kihara',changedBy:userIds[0]});expect((await caller(userIds[0]).responsibility.set({caseId:fixtureId,officerKey:'kihara'})).changed).toBe(false);await expect(caller(userIds[0]).responsibility.set({caseId:fixtureId,officerKey:'other' as any})).rejects.toMatchObject({code:'BAD_REQUEST'});});
 it('5人以外を含む一般作業担当の更新は維持、責任者を一般更新から変えられない',async()=>{await expect(caller(userIds[0]).cases.update({id:fixtureId,data:{responsibleOfficer:'shindo'}})).rejects.toMatchObject({code:'FORBIDDEN'});expect(OFFICER_KEYS).toHaveLength(5);});
 it('責任者の変更を監査、解除は受け付けない',async()=>{await caller(userIds[0]).responsibility.set({caseId:fixtureId,officerKey:'miyoshi'});expect(await caller(userIds[0]).responsibility.history({caseId:fixtureId})).toHaveLength(2);await expect(caller(userIds[0]).responsibility.set({caseId:fixtureId,officerKey:null as any})).rejects.toMatchObject({code:'BAD_REQUEST'});await caller(userIds[0]).responsibility.set({caseId:fixtureId,officerKey:'kihara'});});
 it('外部の更新・履歴・候補は拒否、顧客の個人一覧も拒否',async()=>{for(const who of [caller(userIds[2],'partner'),caller(userIds[3],'customer')]){await expect(who.responsibility.set({caseId:fixtureId,officerKey:currentTargetOfficer})).rejects.toMatchObject({code:'FORBIDDEN'});await expect(who.responsibility.history({caseId:fixtureId})).rejects.toMatchObject({code:'FORBIDDEN'});await expect(who.responsibility.options()).rejects.toMatchObject({code:'FORBIDDEN'});}await expect(caller(userIds[3],'customer').responsibility.personal()).rejects.toMatchObject({code:'FORBIDDEN'});});
 it('社員・本人であっても許可エリア外を更新・閲覧しない',async()=>{const outside=caller(userIds[0],'user',['山口県']);await expect(outside.responsibility.set({caseId:ids[2],officerKey:currentTargetOfficer})).rejects.toMatchObject({code:'FORBIDDEN'});expect((await outside.responsibility.alerts()).rows.some(x=>x.id===ids[2])).toBe(false);});
 it('本人の責任と作業担当の和集合だけ返し重複せず、他の社員は0件',async()=>{const expected=await currentPersonalIds();const result=await caller(userIds[0]).responsibility.personal();expect(new Set(result.rows.map(x=>x.id))).toEqual(expected);expect(result.summary.total).toBe(expected.size);expect(result.rows.some(x=>x.id===fixtureId)).toBe(true);expect(result.rows.some(x=>x.id===assignedId)).toBe(true);expect((await caller(userIds[1]).responsibility.personal()).rows).toHaveLength(0);});
  it('協力業者はエリア全体ではなく自社割当だけ、金額・電話・備考・トークンがない',async()=>{const result=await caller(userIds[2],'partner').responsibility.personal();expect(result.rows.map(x=>x.id)).toEqual([assignedId]);expect(result.rows[0].requestContent).toBe('金額に関する記述を含むため非表示');for(const key of ['estimatedCost','plenusQuoteAmount','notes','storePhone','requesterPhone','partnerToken','email','partnerId'])expect(result.rows[0]).not.toHaveProperty(key);});
 it('登録時の責任者選択も監査し、不明責任者の登録を拒否',async()=>{const created=await caller(userIds[0]).cases.create({requestNumber:`TEST-RESPONSIBILITY-CREATE-${Date.now()}`,storeName:'登録責任者監査テスト',prefecture:'山口県',responsibleOfficer:currentTargetOfficer});ids.push(created.id);const history=await caller(userIds[0]).responsibility.history({caseId:created.id});expect(history[0]).toMatchObject({beforeOfficer:null,afterOfficer:currentTargetOfficer,changedBy:userIds[0]});await expect(caller(userIds[0]).cases.create({requestNumber:'TEST-BAD-RESPONSIBILITY',storeName:'無効責任者',responsibleOfficer:'other' as any})).rejects.toMatchObject({code:'BAD_REQUEST'});});
 it('同じ確認済み本人の複数アカウント作業担当を重複なく集計',async()=>{await db.insert(responsibleOfficerAccounts).values({userId:userIds[1],officerKey:'kihara'});try{const expected=await currentPersonalIds();const result=await caller(userIds[1]).responsibility.personal();expect(new Set(result.rows.map(x=>x.id))).toEqual(expected);expect(result.rows).toHaveLength(expected.size);expect(result.rows.find(x=>x.id===assignedId)?.isOwnAssignment).toBe(true);expect(result.rows.find(x=>x.id===fixtureId)?.isOwnAssignment).toBe(false);}finally{await db.delete(responsibleOfficerAccounts).where(eq(responsibleOfficerAccounts.userId,userIds[1]));}});
 it('個人担当APIでも協力業者へ初回対応・対応予定を公開しない',async()=>{await db.update(cases).set({firstResponseDate:new Date(),responsePlannedDate:new Date()}).where(eq(cases.id,assignedId));const result=await caller(userIds[2],'partner').responsibility.personal();expect(result.rows[0].firstResponseDate).toBeNull();expect(result.rows[0].responsePlannedDate).toBeNull();});
 it('本人以外・外部の一括割当、重複ID、101件、無効責任者を拒否',async()=>{
   for(const who of [caller(userIds[1],'admin'),caller(userIds[2],'partner'),caller(userIds[3],'customer')])await expect(who.responsibility.bulkAssign({caseIds:[fixtureId],officerKey:currentTargetOfficer})).rejects.toMatchObject({code:'FORBIDDEN'});
   await expect(caller(userIds[0]).responsibility.bulkAssign({caseIds:[fixtureId,fixtureId],officerKey:currentTargetOfficer})).rejects.toMatchObject({code:'BAD_REQUEST'});
   await expect(caller(userIds[0]).responsibility.bulkAssign({caseIds:Array.from({length:101},(_,i)=>i+1),officerKey:currentTargetOfficer})).rejects.toMatchObject({code:'BAD_REQUEST'});
   await expect(caller(userIds[0]).responsibility.bulkAssign({caseIds:[fixtureId],officerKey:'other' as any})).rejects.toMatchObject({code:'BAD_REQUEST'});
 });
 it('選択した未決定案件を原子的に割当・全件監査、競合とエリア外では他案件も一切変更しない',async()=>{
   const localIds:number[]=[];
   for(let i=0;i<3;i++){const [row]=await db.insert(cases).values({requestNumber:`TEST-RESPONSIBILITY-BULK-${Date.now()}-${i}`,storeName:'一括割当テスト',prefecture:i===2?'東京都':'山口県',requestDate:new Date('2026-10-01T00:00:00+09:00'),createdAt:new Date(Date.now()-6*86400000),assigneeId:userIds[0],partnerId:companyId}).$returningId();localIds.push(row.id);ids.push(row.id);}
   const who=caller(userIds[0],'user',['山口県']);
   await expect(who.responsibility.bulkAssign({caseIds:[localIds[0],localIds[2]],officerKey:currentTargetOfficer})).rejects.toMatchObject({code:'FORBIDDEN'});
   expect((await who.cases.get({id:localIds[0]}))?.responsibleOfficer).toBeNull();
   await expect(who.responsibility.bulkAssign({caseIds:[localIds[0],fixtureId],officerKey:currentTargetOfficer})).rejects.toMatchObject({code:'CONFLICT'});
   expect((await who.cases.get({id:localIds[0]}))?.responsibleOfficer).toBeNull();
   await db.update(cases).set({status:'完了'}).where(eq(cases.id,localIds[1]));
   await expect(who.responsibility.bulkAssign({caseIds:[localIds[0],localIds[1]],officerKey:currentTargetOfficer})).rejects.toMatchObject({code:'CONFLICT'});
   await db.update(cases).set({status:'受付'}).where(eq(cases.id,localIds[1]));
   const before=await db.select().from(cases).where(inArray(cases.id,localIds.slice(0,2))).orderBy(cases.id);
   const result=await who.responsibility.bulkAssign({caseIds:localIds.slice(0,2),officerKey:currentTargetOfficer});expect(result.count).toBe(2);
   const after=await db.select().from(cases).where(inArray(cases.id,localIds.slice(0,2))).orderBy(cases.id);
   for(let i=0;i<2;i++){expect(after[i].responsibleOfficer).toBe(currentTargetOfficer);for(const key of ['status','progressStage','partnerId','assigneeId','requestDate','surveyDate','constructionDate','completedAt','firstResponseDate','responsePlannedDate'] as const)expect(after[i][key]).toEqual(before[i][key]);expect(await who.responsibility.history({caseId:localIds[i]})).toHaveLength(1);}
   await expect(who.responsibility.bulkAssign({caseIds:localIds.slice(0,2),officerKey:currentTargetOfficer})).rejects.toMatchObject({code:'CONFLICT'});
   expect((await who.cases.get({id:localIds[0]}))?.responsibleOfficer).toBe(currentTargetOfficer);
 },30000);
});

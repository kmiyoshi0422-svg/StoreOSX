import mysql from 'mysql2/promise';
import fs from 'node:fs';
const before=JSON.parse(fs.readFileSync('/home/ubuntu/detail-response-before.json','utf8'));
const dir='/tmp/detail-response-date-qa';fs.mkdirSync(dir,{recursive:true});
const db=await mysql.createConnection(process.env.DATABASE_URL);const report={};
try {
 for(const table of ['cases','users','partners']) {
  const[all]=await db.query(`SELECT * FROM \`${table}\` ORDER BY id`);const current=JSON.parse(JSON.stringify(all));const old=new Map(before[table].map(r=>[r.id,r]));const now=new Map(current.map(r=>[r.id,r]));
  report[table]={before:old.size,current:now.size,missing:[...old.keys()].filter(id=>!now.has(id)),changes:current.filter(r=>old.has(r.id)).map(r=>({id:r.id,fields:Object.keys(old.get(r.id)).filter(k=>JSON.stringify(old.get(r.id)[k])!==JSON.stringify(r[k]))})).filter(r=>r.fields.length),extra:current.filter(r=>!old.has(r.id)).map(r=>({id:r.id,testCandidate:/^(TEST-|HIST-|AUTO-|SAMPLE-)/.test(r.requestNumber??'')||/example\.(test|com)$/.test(r.email??'')}))};
 }
 const[candidates]=await db.query("SELECT id,requestNumber FROM cases WHERE requestNumber LIKE 'TEST-%' OR requestNumber LIKE 'HIST-%'");report.testCaseCandidates=candidates;
 fs.writeFileSync(dir+'/data-audit.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
} finally {await db.end();}

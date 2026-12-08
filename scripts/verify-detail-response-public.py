import os, glob, re, time, json, hashlib, sys
import requests
base='/home/ubuntu/plenus-checkbook/dist/public'
root='https://plenuscbk-l2kpa2gk.manus.space'
entry=re.search(r'src="(/assets/[^\"]+\.js)"',open(base+'/index.html').read()).group(1)
patterns=['CaseDetail-*.js','CasesList-*.js','CaseResponseDateEditor-*.js']
files=[entry]+['/assets/'+os.path.basename(glob.glob(base+'/assets/'+pattern)[0]) for pattern in patterns if glob.glob(base+'/assets/'+pattern)]
end=time.monotonic()+360
while time.monotonic()<end:
 try:
  html=requests.get(root+'/cases',params={'response-check':str(time.time_ns())},timeout=25)
  deployed=re.search(r'src="(/assets/[^\"]+\.js)"',html.text)
  print('ENTRY',html.status_code,deployed.group(1) if deployed else 'unavailable',flush=True)
  if html.status_code==200 and deployed and deployed.group(1)==entry:
   result=[]
   for asset in files:
    r=requests.get(root+asset,timeout=30);expected=open(base+asset,'rb').read()
    match=r.status_code==200 and 'javascript' in r.headers.get('Content-Type','') and r.content==expected
    result.append({'asset':asset,'status':r.status_code,'contentType':r.headers.get('Content-Type'),'sameBytes':match,'sha256':hashlib.sha256(expected).hexdigest()})
    print('ASSET',asset,r.status_code,match,flush=True)
   wording=any('対応予定日' in open(base+asset).read() and 'case-response-date-card' in open(base+asset).read() for asset in files)
   if all(row['sameBytes'] for row in result) and wording:
    os.makedirs('/tmp/detail-response-date-qa',exist_ok=True)
    with open('/tmp/detail-response-date-qa/public-verification.json','w') as f:json.dump({'entry':entry,'assets':result,'domain':root,'cardWording':wording},f,ensure_ascii=False,indent=2)
    print('PUBLIC_VERIFIED',flush=True);sys.exit(0)
 except Exception as e:print('WAIT',type(e).__name__,flush=True)
 time.sleep(15)
print('PUBLIC_NOT_VERIFIED_WITHIN_TIMEOUT',flush=True);sys.exit(1)

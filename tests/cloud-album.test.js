const assert=require('node:assert/strict'),fs=require('fs');
const src=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const code=src.replace('})();','return {get cloudPhotos(){return cloudPhotos},get cloudSession(){return cloudSession},get pref(){return pref},get displayedPhoto(){return displayedPhoto},get ambient(){return ambient},get cloudBusy(){return cloudBusy},cloudSync:cloudSync};})();').replace('(function(){','return (function(){');
let rows=[{name:'Familia.jpg',id:'id1',updated_at:'2026-12-25'}],failFirstDownload=true,calls=[],revoked=[],count=0;
function run(savedData={}){
 let time=0,next=0,timers={},events={},els={};const d={activeElement:null,hidden:false,webkitHidden:false,body:{className:''},getElementById(id){return els[id]||(els[id]=make(id))},createElement:make,createTextNode(t){return {textContent:t}},addEventListener(n,f){events[n]=f}};
 function make(id){return {id,tagName:id==='todoInput'?'INPUT':'DIV',style:{},textContent:'',innerHTML:'',value:'',checked:id==='cloudRemember',disabled:false,attrs:{},appendChild(){},setAttribute(k,v){this.attrs[k]=v},blur(){d.activeElement=null;if(events.blur)events.blur()}}}
 function schedule(fn,ms,repeat){const id=++next;timers[id]={fn,due:time+(ms||0),repeat:repeat?(ms||1):0};return id}
 function tick(ms){const stop=time+ms;for(;;){let id=Object.keys(timers).sort((a,b)=>timers[a].due-timers[b].due)[0];if(!id||timers[id].due>stop)break;const t=timers[id];time=t.due;if(t.repeat)t.due+=t.repeat;else delete timers[id];t.fn()}time=stop}
 function Image(){Object.defineProperty(this,'src',{set(v){if(this.onload)this.onload()}})}
 function XHR(){this.headers={};this.open=function(method,url){this.url=url;this.method=method};this.setRequestHeader=function(k,v){this.headers[k]=v};this.send=function(body){const url=this.url;this.status=200;let data={};if(url.includes('open-meteo'))data={current:{temperature_2m:23,weather_code:0},daily:{time:['2026-12-25'],temperature_2m_max:[24],temperature_2m_min:[13]}};
 else if(url.includes('statsapi.mlb'))data={dates:[]};
 else if(url.includes('testproj.supabase.co')){
 assert.equal(this.headers.apikey,'sb_publishable_test');calls.push([url,this.headers.Authorization,body]);if(url.includes('grant_type=password')){assert.deepEqual(JSON.parse(body),{email:'viewer@example.com',password:'test-password'});data={access_token:'access-token',refresh_token:'refresh-token',expires_in:3600}}
 else if(url.includes('grant_type=refresh_token')){assert.deepEqual(JSON.parse(body),{refresh_token:'refresh-token'});data={access_token:'renewed-token',refresh_token:'refresh-token',expires_in:3600}}
 else if(url.includes('/object/list/')){assert.match(this.headers.Authorization,/^Bearer (access|renewed)-token$/);data=rows}
 else if(url.includes('/object/authenticated/')){if(failFirstDownload){failFirstDownload=false;this.status=401;}else{assert.match(this.headers.Authorization,/^Bearer (access|renewed)-token$/);this.response={size:100,type:'image/png'}}}
 else if(url.includes('/logout'))this.status=204;
 else throw Error(url)
 }this.responseText=JSON.stringify(data);this.onload()}}
 const ls={getItem(k){return Object.prototype.hasOwnProperty.call(savedData,k)?savedData[k]:null},setItem(k,v){savedData[k]=v},removeItem(k){delete savedData[k]}};
 const w={addEventListener(){},URL:{createObjectURL(){return 'blob:mock-'+(++count)},revokeObjectURL(url){revoked.push(url)}}};
 const t=new Function('document','window','localStorage','Image','XMLHttpRequest','setTimeout','clearTimeout','setInterval','clearInterval',code)(d,w,ls,Image,XHR,(fn,ms)=>schedule(fn,ms,false),id=>delete timers[id],(fn,ms)=>schedule(fn,ms,true),id=>delete timers[id]);
 return {t,tick,els,events,d,savedData};
}
const x=run(),E=id=>x.d.getElementById(id);
E('familyBtn').onclick();E('cloudUrl').value='https://testproj.supabase.co';E('cloudKey').value='sb_secret_invalid';E('cloudLogin').onclick();assert.match(E('cloudStatus').textContent,/Nunca uses/);
E('cloudKey').value='sb_publishable_test';E('cloudEmail').value='viewer@example.com';E('cloudPassword').value='test-password';E('cloudLogin').onclick();
assert.equal(x.t.cloudPhotos.length,1);assert.equal(E('cloudPassword').value,'');assert.ok(!JSON.stringify(x.savedData).includes('test-password'));
E('closeFamily').onclick();E('settingsBtn').onclick();for(const id of ['oaxaca','chihuahua','boston'])E(id).checked=false;assert.equal(E('cloudRegion').checked,true);E('saveSettings').onclick();assert.equal(x.t.displayedPhoto.title,'Familia');assert.equal(E('credit').textContent,'Álbum familiar privado');assert.ok(calls.some(c=>c[0].includes('grant_type=refresh_token')));
assert.ok([E('wall'),E('wallNext')].some(el=>el.style.backgroundImage.includes('blob:')));
E('ambientBtn').onclick();assert.equal(E('ambientPlace').textContent,'Familia');E('ambientWake').onclick();
rows.push({name:'Abuelo.png',id:'id2',updated_at:'2026-12-25'});x.tick(120000);assert.equal(x.t.cloudPhotos.length,2);
const z=run(x.savedData);assert.equal(z.t.cloudPhotos.length,2);assert.ok(z.t.cloudSession);z.d.getElementById('cloudLogout').onclick();assert.equal(z.t.cloudSession,null);assert.ok(!z.savedData['casahub-cloud-session']);assert.ok([z.els.wall,z.els.wallNext].every(el=>!el.style.backgroundImage.includes('blob:')));assert.ok(!z.t.pref.regions.includes('Familia en la nube'));assert.ok(revoked.length);
console.log('PASS: secret key rejected; password not persisted; authenticated login/list/download; token refresh on 401; private blob displayed; ambient works; automatic sync; session restoration; logout clears private photos and tokens; blob URLs revoked.');

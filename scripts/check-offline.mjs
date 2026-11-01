import { chromium } from '@playwright/test';
const browser=await chromium.launch({channel:'msedge',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 const context=await browser.newContext();const page=await context.newPage();
 page.on('pageerror',e=>console.log('PAGE ERROR:',e.message));
 page.on('requestfailed',r=>console.log('REQUEST FAILED:',r.url(),r.failure()?.errorText));
 await page.goto('http://127.0.0.1:5176/');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));});
 console.log('CACHE:',await page.evaluate(async()=>Promise.all((await caches.keys()).map(async key=>({key,urls:(await (await caches.open(key)).keys()).map(r=>r.url).filter(u=>/index-|\/$/.test(u))})))));
 await context.setOffline(true);await page.reload();
 await page.getByRole('button',{name:'Begin your story'}).waitFor({timeout:10000});
 const assets=await page.evaluate(async()=>{const paths=['./assets/models/pip.glb','./assets/characters/pip-neutral.svg'];return Promise.all(paths.map(async p=>(await fetch(p)).ok));});
 if(assets.some(ok=>!ok))throw Error('Offline asset fetch failed');
 console.log('PASS: production app reloads offline; cached GLB and SVG assets load.');
}finally{await browser.close();}

import{n as e,t}from"./YoloStudio.astro_astro_type_script_index_0_lang.CFTqR3jT.js";function n(e,t,n,r,i,a,o,s,c){let[l,u,d,f]=t.points,p=t.points.length===4?[l,u,d,u,d,f,l,f]:t.points,m=1/0,h=1/0,g=-1/0;e.beginPath();for(let t=0;t<p.length;t+=2){let n=r+p[t]*a,s=i+p[t+1]*o;e.lineTo(n,s),m=Math.min(m,n),h=Math.min(h,s),g=Math.max(g,s)}if(e.closePath(),e.lineWidth=3.5,e.strokeStyle=`#0008`,e.stroke(),e.lineWidth=2,e.strokeStyle=n,e.stroke(),!s)return;let _=`${t.label} ${(t.score*100).toFixed(1)}%`;e.font=`600 12px system-ui, sans-serif`;let v=e.measureText(_).width+10;m=Math.max(r,Math.min(m,r+a-v)),h=c?Math.min(i+o-19,g):h-19<Math.max(i,0)?h:h-19,e.fillStyle=n,e.fillRect(m,h,v,19),e.fillStyle=`#161719`,e.fillText(_,m+5,h+14)}function r(e,t){let r=e.getContext(`2d`),i,a,o=[],s=`pair`,c=1,l=0,u=0,d=.5,f=!0,p=!0,m,h=()=>o.length===2&&s===`pair`?(e.clientWidth-4)/2:e.clientWidth;function g(){let m=e.clientWidth,g=e.clientHeight;if(!m||!g)return;let _=Math.min(2,window.devicePixelRatio||1),v=Math.round(m*_),y=Math.round(g*_);if((e.width!==v||e.height!==y)&&(e.width=v,e.height=y),r.setTransform(_,0,0,_,0,0),r.clearRect(0,0,m,g),t.textContent=`${Math.round(c*100)}%`,!i||!a)return;let b=h(),x=Math.min(b/i.width,g/i.height)*c,S=i.width*x,C=i.height*x,w=(e,t)=>Math.sign(e)*Math.min(Math.abs(e),Math.max(0,t));l=w(l,(S-b)/2),u=w(u,(C-g)/2);let T=o.length===2&&s===`wipe`,E=o.length===2&&s===`overlay`,D=m*d;for(let[e,t]of o.entries()){let o=T||E?0:e*(b+4),s=o+(b-S)/2+l,c=(g-C)/2+u;r.save(),r.beginPath(),T?r.rect(e?D:0,0,e?m-D:D,g):r.rect(o,0,b,g),r.clip();let d=E&&e===1;if(d?r.setLineDash([6,5]):r.drawImage(i,s,c,S,C),p)for(let e of a.heads[t]||[])n(r,e,t===`one2many`?`#ffb262`:`#49ead5`,s,c,S,C,f,d);r.restore()}T&&p&&(r.fillStyle=`white`,r.fillRect(D-1,0,2,g),r.beginPath(),r.arc(D,g/2,15,0,Math.PI*2),r.fill(),r.fillStyle=`#17191b`,r.font=`bold 15px system-ui`,r.fillText(`↔`,D-8,g/2+5))}function _(e,t=0,n=0){let r=Math.min(8,Math.max(1,e));l=t-(t-l)*r/c,u=n-(n-u)*r/c,c=r,g()}t.onclick=()=>_(1),e.onwheel=t=>{t.preventDefault();let n=h(),r=t.offsetX-(t.offsetX>n?n+4:0)-n/2;_(c*Math.exp(-t.deltaY*.003),r,t.offsetY-e.clientHeight/2)},e.onpointerdown=t=>{e.setPointerCapture(t.pointerId);let n=s===`wipe`&&(c===1||Math.abs(t.offsetX-d*e.clientWidth)<22);m={x:t.clientX,y:t.clientY,wipe:n},n&&(d=t.offsetX/e.clientWidth,g())},e.onpointermove=t=>{let n=s===`wipe`&&(c===1||Math.abs(t.offsetX-d*e.clientWidth)<22);e.style.cursor=n?`ew-resize`:c>1?`grab`:`zoom-in`,m&&(m.wipe?d=Math.min(1,Math.max(0,t.offsetX/e.clientWidth)):(l+=t.clientX-m.x,u+=t.clientY-m.y),m.x=t.clientX,m.y=t.clientY,g())},e.onlostpointercapture=()=>{m=void 0},e.ondblclick=()=>_(c===1?2:1);let v=new ResizeObserver(g);return v.observe(e),{show(e,t,n=[]){i=t,a=e,o=n,l=u=0,c=1,g()},mode(e){s=e,d=.5,_(1)},labels(e){f=e,g()},boxes(e){p=e,g()},zoom(e){_(c*e)},dispose(){v.disconnect()}}}var i=e=>e==="default"?`检测结果`:e,a=e=>!e.error&&e.heads.one2one?.length!==e.heads.one2many?.length;function o(e){let t=e!==`one2one`;return`<div class="mt-head" data-head="${e}">
		<label><input type="checkbox" checked ${e==="default"?`hidden`:``}>
			<b>${e==="default"?`默认检测头`:e}</b> <small>${t?`NMS`:`免 NMS`}</small></label>
		<label>置信度 <input name="conf" class="ys-input sm" type="number" required min="0" max="1" step="any" value="0.25"></label>
		${t?`<label>IoU <input name="iou" class="ys-input sm" type="number" required min="0" max="1" step="any" value="0.70"></label>`:``}
	</div>`}function s(n,s,c,l,u){let d=document.createElement(`dialog`);d.className=`ys-dialog model-test`,d.setAttribute(`aria-label`,`模型测试`);let f=c.family===`yolo26`||/yolo26/i.test(c.model),p=`sunday:predict:${s.label}:${c.datasetHost}:${c.datasetPath}`,m=c.datasetHost,h=s.live?``:`/demo/images`;try{let e=JSON.parse(localStorage.getItem(p)||`null`);e?.host&&e.path&&({host:m,path:h}=e)}catch{}d.innerHTML=`
		<header class="mt-bar">
			<h3>模型测试</h3>
			<span class="mt-title" title="${t(c.name)}">${t(c.name)} · v${t(c.version||1)} · best.pt</span>
			<button type="button" class="ys-btn soft xs mt-edit" hidden>调整参数</button>
			<button type="button" class="ys-btn ghost sm mt-close" aria-label="关闭模型测试">✕</button>
		</header>
		<form>
			<fieldset>
				<div class="mt-location"><b>图片文件夹</b><span>包含子目录，无需标签</span></div>
				<button type="button" class="mt-folder ys-btn soft">${e(`folder-open`)}<span></span>${e(`chevron-right`)}</button>
				${c.runtime===`colab`?`<label>归档权重将发送至
					<select class="ys-input sm" required>${l.filter(e=>e.runtime!==`colab`).map(e=>`<option value="${t(e.id)}">${t(e.name)}</option>`).join(``)}</select></label>`:``}
				<div class="mt-location"><b>${f?`检测头`:`推理参数`}</b>${f?`<span>同时勾选可对比两种结果</span>`:``}</div>
				${f?o(`one2one`)+o(`one2many`):o(`default`)}
				<div class="mt-bar mt-start">
					<span>${s.live?c.runtime===`colab`?`使用训练时的输入尺寸`:`推理节点 · ${t(c.profileName)}${c.status===`running`?`（与训练共享资源）`:``}`:`演示模式 · 模拟检测框`}</span>
					<button type="submit" class="ys-btn primary sm">开始测试</button>
				</div>
			</fieldset>
		</form>
		<div class="mt-bar mt-status" hidden>
			<span role="status"></span>
			<progress hidden></progress>
			<button class="ys-btn xs soft mt-stop" hidden>停止测试</button>
		</div>
		<div class="mt-results" hidden>
			<div class="mt-bar mt-tools">
				<div class="mt-switch">
					<button class="ys-btn xs" data-mode="pair" aria-pressed="true">左右并排</button>
					<button class="ys-btn xs" data-mode="overlay" aria-pressed="false" title="青色实线为 one2one，橙色虚线为 one2many">叠加对比</button>
					<button class="ys-btn xs" data-mode="wipe" aria-pressed="false">滑动对比</button>
				</div>
				<label><input type="checkbox" checked name="boxes"> 检测框</label>
				<label><input type="checkbox" checked name="labels"> 类别与置信度</label>
				<div class="mt-scale">
					<button class="ys-btn ghost sm" aria-label="缩小">−</button>
					<button class="ys-btn ghost xs" title="恢复适应窗口" aria-label="重置缩放">100%</button>
					<button class="ys-btn ghost sm" aria-label="放大">＋</button>
				</div>
			</div>
			<div class="mt-stage">
				<div class="mt-caption"></div>
				<div class="mt-viewport">
					<canvas tabindex="0" aria-label="检测框对比，滚轮同步缩放，拖动平移"></canvas>
					<div class="mt-message"><span></span><button type="button" hidden class="ys-btn xs">重试</button></div>
				</div>
			</div>
			<div class="mt-bar mt-nav">
				<div class="mt-position">
					<button class="ys-btn soft sm" aria-label="上一张">←</button>
					<input class="ys-input sm" type="number" aria-label="跳到第几张" min="1" value="1">
					<span></span>
					<button class="ys-btn soft sm" aria-label="下一张">→</button>
				</div>
				<b class="mt-name"></b>
				<label class="mt-diff"><input type="checkbox"> <span>只看框数不同</span></label>
				<input type="search" class="ys-input sm" placeholder="搜索图片名" aria-label="搜索测试图片">
			</div>
			<div class="mt-foot">← → 翻图　·　滚轮同步缩放　·　拖动平移　·　按住空格查看原图</div>
		</div>`,n.append(d);let g=e=>d.querySelector(e),_=g(`fieldset`),v=g(`form`),y=g(`.mt-folder span`),b=g(`[type="submit"]`),x=g(`.mt-edit`),S=g(`.mt-stop`),C=g(`.mt-status`),w=g(`[role="status"]`),T=g(`progress`),E=g(`.mt-results`),D=g(`.mt-caption`),ee=g(`.mt-name`),O=g(`.mt-diff input`),k=g(`[type="search"]`),A=g(`.mt-position input`),[te,j]=d.querySelectorAll(`.mt-position button`),M=g(`[name="boxes"]`),ne=g(`[name="labels"]`),N=d.querySelectorAll(`[data-mode]`),[re,ie,ae]=d.querySelectorAll(`.mt-scale button`),P=r(g(`canvas`),ie),F=null,I=[],L=[],R=0,z=0,B=0,V=0,H,oe=``,U=``,W={},G=[],K=new Map;function q(e=[]){for(let[t,n]of K)e.includes(t)||(K.delete(t),n.controller.abort(),n.image.then(e=>e.close(),()=>{}))}function J(e){let t=e.rel,n=K.get(t);if(!n){let e=new AbortController;n={controller:e,image:s.predictionImage(c.runId,{rel:t,version:oe,profileId:U},e.signal).then(e=>createImageBitmap(e))},K.set(t,n)}return n.image}function Y(e,t=!1){g(`.mt-message`).hidden=!e,g(`.mt-message span`).textContent=e,g(`.mt-message button`).hidden=!t}function se(){te.disabled=R<=0,j.disabled=R+1>=L.length,A.disabled=!L.length,A.max=String(L.length),document.activeElement!==A&&(A.value=L.length?String(R+1):``),g(`.mt-position span`).textContent=`/ ${L.length}`,g(`.mt-diff span`).textContent=`只看框数不同 (${z})`}async function X(e){let t=++V;R=Math.max(0,Math.min(L.length-1,e));let n=H=L[R];if(se(),P.show(),ee.title=ee.textContent=n?.rel||``,D.innerHTML=G.map(e=>{let t=W[e];return`<div data-head="${e}"><b>${i(e)}</b>
				<span>Conf ${t.conf}${t.iou==null?``:` · IoU ${t.iou}`}</span>
				<strong>${n?.heads[e]?.length??`—`} 框</strong></div>`}).join(``),q(L.slice(Math.max(0,R-1),R+2).map(e=>e.rel)),!n)return Y(`当前筛选没有匹配的图片`);if(n.error)return Y(n.error);if(d.open){Y(`正在载入图片…`);try{let e=await J(n);if(t!==V||!d.open)return;Y(``),P.show(n,e,G);let r=L[R+1];r&&!r.error&&J(r).catch(()=>{})}catch{t===V&&d.open&&Y(`图片加载失败，请检查推理节点或缓存`,!0)}}}let ce=e=>(!O.checked||a(e))&&e.rel.toLowerCase().includes(k.value.trim().toLowerCase());function le(){L=I.filter(ce),X(0)}O.onchange=k.oninput=le,te.onclick=()=>void X(R-1),j.onclick=()=>void X(R+1),A.onchange=()=>{X(Math.trunc(A.valueAsNumber||1)-1),A.value=String(R+1)},g(`.mt-message button`).onclick=()=>{q(),X(R)},re.onclick=()=>P.zoom(.8),ae.onclick=()=>P.zoom(1.25),M.onchange=()=>P.boxes(M.checked),ne.onchange=()=>P.labels(ne.checked);for(let e of N)e.onclick=()=>{for(let t of N)t.setAttribute(`aria-pressed`,String(t===e));P.mode(e.dataset.mode===`wipe`?`wipe`:e.dataset.mode===`overlay`?`overlay`:`pair`)};d.onkeydown=e=>{E.hidden||e.target instanceof HTMLInputElement&&e.target.type!==`checkbox`||e.target instanceof HTMLSelectElement||(e.key===`ArrowLeft`||e.key===`ArrowRight`?(e.preventDefault(),X(R+(e.key===`ArrowLeft`?-1:1))):e.code===`Space`&&!(e.target instanceof HTMLInputElement)&&(e.preventDefault(),P.boxes(!1)))};let Z=()=>P.boxes(M.checked);d.onkeyup=e=>{e.code===`Space`&&Z()},window.addEventListener(`blur`,Z);function Q(){y.textContent=h?`${m} · ${h}`:`选择图片文件夹`,b.disabled=!h||!_.querySelector(`[type="checkbox"]:checked`);for(let e of _.querySelectorAll(`.mt-head`)){let t=e.querySelector(`input`).checked;for(let n of e.querySelectorAll(`[type="number"]`))n.disabled=!t}}_.onchange=Q,g(`.mt-folder`).onclick=()=>u({title:`选择测试图片文件夹`,host:m,initialPath:h||c.datasetPath,allowHostSwitch:!0,onSelect:(e,t)=>{m=e,h=t;try{localStorage.setItem(p,JSON.stringify({host:m,path:h}))}catch{}Q()}}),Q(),x.onclick=()=>{v.hidden=!v.hidden,E.hidden=!v.hidden,x.textContent=v.hidden?`调整参数`:`返回结果`,d.classList.toggle(`viewing`,v.hidden),v.hidden&&X(R)};function $(e){F=null,_.disabled=!1,T.hidden=S.hidden=!0,w.textContent=e,I.length?(x.hidden=!1,x.textContent=`调整参数`,b.textContent=`重新测试`):(v.hidden=!1,Q())}return v.onsubmit=async e=>{if(e.preventDefault(),F||b.disabled)return;W={};for(let e of _.querySelectorAll(`.mt-head`)){if(!e.querySelector(`input`).checked)continue;let t=e.dataset.head,n=e.querySelector(`[name="conf"]`).valueAsNumber,r=e.querySelector(`[name="iou"]`)?.valueAsNumber;W[t]=r==null?{conf:n}:{conf:n,iou:r}}G=Object.keys(W),U=_.querySelector(`select`)?.value||``;let t=F=new AbortController;V++,_.disabled=!0,x.hidden=E.hidden=!0,d.classList.remove(`viewing`),C.hidden=S.hidden=!1,w.textContent=`正在准备测试…`,T.hidden=!0,I=[],L=[],H=void 0,R=z=B=0,P.show(),q(),O.checked=!1,k.value=``,g(`.mt-switch`).hidden=g(`.mt-diff`).hidden=G.length<2,N[0].click();let n=0,r=0;try{if(await s.predictFolder(c.runId,{host:m,path:h,heads:W,profileId:U},t.signal,e=>{if(!t.signal.aborted&&(e.stage===`progress`&&(w.textContent=e.message),e.stage===`ready`&&(oe=e.version,n=T.max=e.total,r=e.size,T.hidden=!1,T.value=0,w.textContent=`正在推理 · 共 ${n} 张 · 输入尺寸 ${r}`),e.stage===`row`)){let t=e.item;I.push(t),a(t)&&z++,t.error&&B++,ce(t)&&L.push(t),I.length===1&&(v.hidden=!0,d.classList.add(`viewing`),E.hidden=!1,d.open&&g(`canvas`).focus({preventScroll:!0})),!H&&L.length?X(0):se(),T.value=I.length,w.textContent=`正在推理 · ${I.length} / ${n} 张`}}),I.length!==n||!n)throw Error(`推理结果不完整`);$(`${s.live?`测试完成`:`模拟结果`} · ${I.length-B} 张 · 输入尺寸 ${r}${B?` · ${B} 张读取失败`:``}`)}catch(e){$(t.signal.aborted?`已停止 · 保留 ${I.length} 张结果`:`测试失败 · ${e instanceof Error?e.message:String(e)}`)}},S.onclick=()=>F?.abort(),g(`.mt-close`).onclick=()=>d.close(),d.onclose=()=>{V++,P.show(),Z(),q()},{runId:c.runId,running:()=>!!F,open(){d.showModal(),E.hidden||X(R)},dispose(){V++,F?.abort(),window.removeEventListener(`blur`,Z),P.dispose(),q(),d.remove()}}}export{s as createModelTest};
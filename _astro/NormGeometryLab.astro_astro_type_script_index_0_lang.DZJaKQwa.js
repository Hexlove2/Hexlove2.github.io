var e={l2:{title:`ℓ₂ / Frobenius 范数球：‖ΔW‖_F ≤ η`,eq:`ΔW* = −η · G / ‖G‖_F  （普通 SGD 方向）`,desc:`把步长限制在一个圆形球内，最速下降方向严格贴着负梯度 −G 走。问题在于：矩阵里最大的奇异方向（σ₁=10）分走几乎全部更新预算，冷门方向（σ₂=0.2）几乎原地踏步。`,s1:99.98,s2:2,s1Lbl:`强方向步幅 1.00×`,s2Lbl:`弱方向步幅 0.02×（差 50 倍！）`},linf:{title:`ℓ∞ 超立方体：max |ΔW_ij| ≤ η`,eq:`ΔW* = −η · sign(G)  （Lion / 近似 Adam）`,desc:`把每个元素的最大变化量锁在正方形盒子里，线性目标的极值点永远撞在盒子的四个尖角上！于是每个参数不管梯度原本多大，统一迈出 ±η（Adam 相当于带信噪比软化的版本）。缺点是只看坐标轴，不感知矩阵行/列之间的耦合旋转。`,s1:72,s2:72,s1Lbl:`大梯度坐标 ±1η`,s2Lbl:`小梯度坐标 ±1η（逐元素拉平，但未解耦相关性）`},spec:{title:`谱范数约束：‖ΔW‖₂ = σ_max(ΔW) ≤ η`,eq:`ΔW* = −η · U Vᵀ  （Muon 极分解正交化）`,desc:`真正决定一层神经网络“把输入向量最多放大多少倍”的是矩阵的最大奇异值（谱范数），而不是逐元素大小！在奇异值空间里画一个正方形约束盒子，最优解把每一个奇异值 σᵢ 全部顶到 1——强方向不爆冲，弱方向瞬间提速 50 倍！`,s1:92,s2:92,s1Lbl:`强奇异方向 σ₁′ ≈ 1.0`,s2Lbl:`弱奇异方向 σ₂′ ≈ 1.0（所有特征子空间平权学习！）`}};document.querySelectorAll(`[data-ng-lab]`).forEach(t=>{let n=JSON.parse(t.dataset.spec||`{}`),r=t.querySelectorAll(`[data-ng-tab]`),i=t.querySelectorAll(`[data-ng-panel]`);r.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.ngTab;r.forEach(t=>t.setAttribute(`aria-selected`,String(t===e))),i.forEach(e=>{e.hidden=e.dataset.ngPanel!==t})})});let a=t.querySelector(`[data-geom-svg]`),o=t.querySelector(`[data-ang]`),s=t.querySelector(`[data-ang-val]`),c=t.querySelectorAll(`[data-norm]`),l=t.querySelector(`[data-norm-title]`),u=t.querySelector(`[data-norm-eq]`),d=t.querySelector(`[data-norm-desc]`),f=t.querySelector(`[data-sv-demo]`),p=`spec`,m=28;function h(){let t=e[p];l.textContent=t.title,u.textContent=t.eq,d.textContent=t.desc,s.textContent=`${m}°`,f.innerHTML=`
				<div class="ng-sv-r">
					<span>σ₁ 主导方向</span>
					<div class="ng-sv-t"><i style="width:${t.s1}%;background:#2563eb"></i></div>
					<small>${t.s1Lbl}</small>
				</div>
				<div class="ng-sv-r">
					<span>σ₂ 冷门方向</span>
					<div class="ng-sv-t"><i style="width:${t.s2}%;background:#16a34a"></i></div>
					<small>${t.s2Lbl}</small>
				</div>
			`;let n=m*Math.PI/180,r=Math.cos(n),i=-Math.sin(n),o=r,c=i,h=``,g=`参数 w₁`,_=`参数 w₂`;if(p===`l2`)o=r,c=i,h=`<circle cx="170" cy="142" r="78" fill="color-mix(in srgb, #2563eb 10%, transparent)" stroke="#2563eb" stroke-width="2" />`;else if(p===`linf`)o=r>=0?1:-1,c=i>=0?1:-1,h=`<rect x="92" y="64" width="156" height="156" fill="color-mix(in srgb, #16a34a 10%, transparent)" stroke="#16a34a" stroke-width="2" />`;else{g=`奇异方向 u₁v₁ᵀ`,_=`奇异方向 u₂v₂ᵀ`;let e=Math.PI/180*-22,t=Math.cos(e),n=Math.sin(e),a=r*t+i*n,s=-r*n+i*t,l=a>=0?1:-1,u=s>=0?1:-1;o=l*t-u*n,c=l*n+u*t,h=`
					<g transform="rotate(-22 170 142)">
						<rect x="92" y="64" width="156" height="156" fill="color-mix(in srgb, var(--accent) 12%, transparent)" stroke="var(--accent)" stroke-width="2" />
						<line x1="72" y1="142" x2="268" y2="142" stroke="var(--accent)" stroke-dasharray="3 3" opacity="0.55" />
						<line x1="170" y1="48" x2="170" y2="236" stroke="var(--accent)" stroke-dasharray="3 3" opacity="0.55" />
					</g>
				`}let v=170+r*71.76,y=142+i*71.76,b=170+o*78,x=142+c*78,S=-i,C=r;a.innerHTML=`
				<defs>
					<marker id="ng-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
						<path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
					</marker>
					<marker id="ng-arr-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
						<path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a" />
					</marker>
				</defs>
				<line x1="24" y1="142" x2="316" y2="142" stroke="var(--border)" stroke-width="1" />
				<line x1="170" y1="26" x2="170" y2="256" stroke="var(--border)" stroke-width="1" />
				${h}
				<line x1="${(b-S*70).toFixed(1)}" y1="${(x-C*70).toFixed(1)}" x2="${(b+S*70).toFixed(1)}" y2="${(x+C*70).toFixed(1)}" stroke="var(--fg-muted)" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7" />
				<line x1="170" y1="142" x2="${v.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#dc2626" stroke-width="2.2" marker-end="url(#ng-arr-g)" />
				<line x1="170" y1="142" x2="${b.toFixed(1)}" y2="${x.toFixed(1)}" stroke="#16a34a" stroke-width="2.6" marker-end="url(#ng-arr-w)" />
				<circle cx="${b.toFixed(1)}" cy="${x.toFixed(1)}" r="4.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.4" />
				<text x="312" y="136" text-anchor="end" fill="var(--fg-muted)" font-size="9.5" font-family="var(--font-mono)">${g}</text>
				<text x="176" y="34" fill="var(--fg-muted)" font-size="9.5" font-family="var(--font-mono)">${_}</text>
				<text x="14" y="18" fill="#dc2626" font-size="10" font-family="var(--font-mono)" font-weight="650">红箭头：原始负梯度 −G</text>
				<text x="14" y="34" fill="#16a34a" font-size="10" font-family="var(--font-mono)" font-weight="650">绿箭头：约束球上的最优更新 ΔW*</text>
			`}c.forEach(e=>{e.addEventListener(`click`,()=>{p=e.dataset.norm,c.forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),h()})}),o.addEventListener(`input`,()=>{m=parseInt(o.value,10),h()});let g=t.querySelector(`[data-ns-svg]`),_=t.querySelectorAll(`[data-ns-step]`),v=t.querySelector(`[data-kpi-rank]`),y=t.querySelector(`[data-kpi-rank-sub]`),b=t.querySelector(`[data-kpi-top10]`),x=t.querySelector(`[data-kpi-med]`);function S(e){let t=n.steps[e],r=n.steps[0];if(!t||!r)return;v.textContent=`${t.effective_rank} / ${t.total_rank}`,b.textContent=`${t.top10_energy_pct}%`,x.textContent=`${t.s_median} / ${t.s_max}`,y.textContent=e===`0`?`原始梯度严重低秩（有效秩仅占 ${(t.effective_rank/t.total_rank*100).toFixed(0)}%），前 10 个方向吸走大头能量`:e===`5`?`5 步后有效秩飙到 ${t.effective_rank}（占满秩 ${(t.effective_rank/t.total_rank*100).toFixed(1)}%！），且全程仅靠 BF16 矩阵乘`:`迭代第 ${e} 步：五次多项式正在迅速把靠近 0 的小奇异值向上拉升到 1 附近`;let i=1.38,a=e=>24+(1-Math.min(i,Math.max(0,e))/i)*168,o=502/t.sv_top48.length,s=t.sv_top48.map((t,n)=>{let r=42+n*o+1,i=a(t),s=a(0)-i,c=e===`0`?`#dc2626`:e===`5`?`#16a34a`:`#2563eb`;return`<rect x="${r.toFixed(1)}" y="${i.toFixed(1)}" width="${Math.max(3,o-2).toFixed(1)}" height="${Math.max(.5,s).toFixed(1)}" rx="1.5" fill="${c}" opacity="0.82" />`}).join(``),c=e===`0`?``:`<polyline fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.7" points="${r.sv_top48.map((e,t)=>`${(42+(t+.5)*o).toFixed(1)},${a(e).toFixed(1)}`).join(` `)}" />`;g.innerHTML=`
				${[0,.5,1].map(e=>`
					<line x1="42" y1="${a(e).toFixed(1)}" x2="544" y2="${a(e).toFixed(1)}" stroke="${e===1?`#16a34a`:`var(--border)`}" stroke-width="${e===1?1.4:1}" stroke-dasharray="${e===0?`none`:`4 3`}" />
					<text x="36" y="${(a(e)+3.5).toFixed(1)}" text-anchor="end" fill="${e===1?`#16a34a`:`var(--fg-muted)`}" font-size="9.5" font-family="var(--font-mono)">${e.toFixed(1)}</text>
				`).join(``)}
				${s}
				${c}
				<text x="544" y="13" text-anchor="end" fill="#16a34a" font-size="9.5" font-family="var(--font-mono)" font-weight="650">绿虚线 = 理想正交目标 σ = 1.0</text>
				<text x="46" y="13" fill="var(--fg-muted)" font-size="9.5" font-family="var(--font-mono)">Top-48 奇异值（红虚线 = Step 0 原始梯度）</text>
				<text x="293" y="213" text-anchor="middle" fill="var(--fg-muted)" font-size="9.5" font-family="var(--font-mono)">奇异值序号 1 → 48（共 256 个奇异方向）</text>
			`}_.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.nsStep;_.forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),S(t)})}),h(),S(`0`)});
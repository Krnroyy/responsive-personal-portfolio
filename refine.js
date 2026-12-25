(()=>{const $=id=>document.getElementById(id); function say(msg){document.getElementById("feedback").textContent=msg;clearTimeout(say.t);say.t=setTimeout(()=>document.getElementById("feedback").textContent="",1600)}
function group(id,labels,fn,initial=0){
 let buttons=labels.map((s,i)=>{let b=document.createElement('button');$(id).append(b);b.onclick=()=>select(i);return b})
 function select(i){buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);b.textContent=(i===j?'✓ ':'')+labels[j]});fn(i)}
 select(initial)
}
 const views=[['Floorplan','08_floorplan','The core boundary and rows define where standard cells can sit.'],['Power','03_power_network','Rings and vertical stripes distribute VDD and VSS to the rows.'],['Placement','04_standard_cell_placement','Functional cells and fillers occupy the rows. The final placement report lists zero unplaced instances.'],['Clock','06_isolated_clock_routing','Clock wiring isolated from data routing. CCOpt reported 32 constrained sinks and zero inserted clock buffers.'],['Routing','02_metal_routing','Metal layers connect cell pins. The colors distinguish routing layers.'],['Cell detail','07_zoomed_standard_cell_routing','Look closely at the local wires around the NAND2XL instance.'],['Final layout','01_final_layout','The routed block measures 55.80 × 56.24 µm. PVS reported zero DRC violations and an LVS match.']]
 let zoom=1,w=$('window')
 function scale(z){zoom=Math.min(4,Math.max(1,z));$('scale').textContent=zoom*100+'%';$('layout').style.width=zoom*100+'%';w.scrollLeft=(w.scrollWidth-w.clientWidth)/2;w.scrollTop=(w.scrollHeight-w.clientHeight)/2;$('larger').disabled=zoom===4;$('smaller').disabled=zoom===1}
 group('steps',views.map(a=>a[0]),i=>{let [name,file,desc]=views[i];$('layout').src=$('full').href=file+'.png';$('layout').alt='Innovus — '+name;$('caption').textContent=(i+1)+'/7 · '+name+' — '+desc;scale(1)})
 $('larger').onclick=()=>scale(zoom+.5);$('smaller').onclick=()=>scale(zoom-.5);$('fit').onclick=()=>{scale(1);say('Image fitted')}
 w.ondragstart=()=>false;w.onpointerdown=e=>{if(e.pointerType==='mouse')w.setPointerCapture(e.pointerId)};w.onpointermove=e=>{if(w.hasPointerCapture(e.pointerId)&&e.pointerType==='mouse'){w.scrollLeft-=e.movementX;w.scrollTop-=e.movementY}}

$('theme-toggle').addEventListener('click',()=>say(document.documentElement.dataset.theme==='dark'?'Dark mode on':'Light mode on'))
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b||b.matches(".wordmark"))return;b.classList.add('tapped');setTimeout(()=>b.classList.remove('tapped'),280);if(b.hasAttribute('download'))say('Resume download requested')})
if(location.search.startsWith('?project='))location.replace('case.html'+location.search)
})()

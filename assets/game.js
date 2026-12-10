(() => {
  'use strict';
  // Records are listed in their true UTC order. The tray is shuffled on
  // every round. One instrument has a documented clock offset in each case.
  const cases = [
    { title:'The reading room', clock:'The door reader runs 2 minutes fast. The archive server records UTC.',
      hint:'Subtract two minutes from both door-reader timestamps before comparing the four records.',
      reveal:'A curator entered the reading room, opened the catalogue, closed the session, and then exited. Correcting the reader clock puts the physical and digital records in agreement.',
      records:[
        ['Entry recorded','Door reader','09:15:06'],['Catalogue opened','Archive server','09:13:42'],
        ['Session closed','Archive server','09:14:28'],['Exit recorded','Door reader','09:16:52']
      ]},
    { title:'The outgoing parcel', clock:'The packing station runs 90 seconds slow. The dispatch ledger records UTC.',
      hint:'Add one minute and thirty seconds to the packing-station times.',
      reveal:'The dispatch ledger assigned a parcel, the packing station weighed and sealed it, and dispatch recorded its handover. The clock offset explains why the weight initially appears too early.',
      records:[
        ['Parcel assigned','Dispatch ledger','14:02:11'],['Weight captured','Packing station','14:01:02'],
        ['Seal recorded','Packing station','14:02:04'],['Parcel handed over','Dispatch ledger','14:04:17']
      ]},
    { title:'The listening booth', clock:'The booth recorder runs 45 seconds fast. The booking desk records UTC.',
      hint:'Subtract 45 seconds from each recorder time. Check where the desk confirmation sits between recordings.',
      reveal:'The desk opened the booking, the recorder saved a sound check, the desk confirmed the session, and the booth saved the take. A single clock correction reconciles the two logs.',
      records:[
        ['Booking opened','Booking desk','11:20:04'],['Sound check saved','Booth recorder','11:21:01'],
        ['Session confirmed','Booking desk','11:20:39'],['Take saved','Booth recorder','11:22:14']
      ]}
  ];
  const byId = id => document.getElementById(id);
  const picker = byId('case-select');
  const check = byId('check');
  const feedback = byId('feedback');
  let current, order, placed, solved;
  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function shuffle(size) {
    const result = Array.from({length:size}, (_,i)=>i);
    for (let i=size-1; i>0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [result[i],result[j]] = [result[j],result[i]];
    }
    if (result.every((id,index)=>id===index)) result.push(result.shift());
    return result;
  }
  function recordLabel(id) {
    const [title,source,time] = current.records[id];
    const text = el('span','','entrytext');
    text.append(el('b',title),el('small',time+' · '+source));
    return text;
  }
  function announce(text) { feedback.textContent = text; }
  function change(id, direction) {
    const at = placed.indexOf(id);
    if (direction === 0) placed.splice(at,1);
    else [placed[at],placed[at+direction]] = [placed[at+direction],placed[at]];
    render();
    const focusNode = direction===0
      ? byId('tray').querySelector('[data-id="'+id+'"]')
      : byId('timeline').querySelector('[data-remove="'+id+'"]');
    focusNode?.focus();
    const title = current.records[id][0];
    announce(direction===0 ? title+' returned to the tray.' : title+' moved to position '+(placed.indexOf(id)+1)+'.');
  }
  function render() {
    const tray = byId('tray');
    const timeline = byId('timeline');
    tray.replaceChildren(); timeline.replaceChildren();
    for (const id of order) {
      const record = el('button','','record');
      record.type='button'; record.dataset.id=id;
      record.disabled=placed.includes(id) || solved;
      record.append(recordLabel(id),el('span',placed.includes(id)?'✓':'+'));
      record.addEventListener('click',()=>{
        placed.push(id); render();
        const next = tray.querySelector('button:enabled') || check;
        next.focus();
        announce(current.records[id][0]+' placed at position '+placed.length+'.');
      });
      tray.append(record);
    }
    current.records.forEach((_, index)=>{
      const id = placed[index];
      const slot = el('li','',id===undefined?'slot empty':'slot');
      slot.append(el('span',String(index+1).padStart(2,'0'),'position'));
      if (id===undefined) slot.append(el('span','Awaiting record'));
      else {
        slot.append(recordLabel(id));
        if (!solved) {
          const controls = el('span','','slotcontrols');
          for (const [move,symbol,action] of [[-1,'↑','Move earlier'],[1,'↓','Move later'],[0,'×','Remove']]) {
            const button=el('button',symbol);
            button.type='button'; button.setAttribute('aria-label',action+' — '+current.records[id][0]);
            button.disabled=move!==0 && (index+move<0 || index+move>=placed.length);
            if (move===0) button.dataset.remove=id;
            button.addEventListener('click',()=>change(id,move));
            controls.append(button);
          }
          slot.append(controls);
        }
      }
      timeline.append(slot);
    });
    check.disabled=placed.length!==current.records.length || solved;
    byId('hint').disabled=solved;
  }
  function start() {
    current=cases[Number(picker.value)]; order=shuffle(current.records.length);
    placed=[]; solved=false; byId('clocknote').textContent=current.clock;
    render(); announce('');
  }
  cases.forEach((item,index)=>picker.add(new Option(item.title,String(index))));
  picker.addEventListener('change',start);
  byId('reset').addEventListener('click',()=>{start();announce('Case restarted.');byId('tray').querySelector('button').focus();});
  byId('hint').addEventListener('click',()=>announce(current.hint));
  check.addEventListener('click',()=>{
    const firstWrong=placed.findIndex((id,i)=>id!==i);
    if (firstWrong!==-1) {
      announce('Recheck position '+(firstWrong+1)+'. Compare the corrected times, then use the arrows to adjust your timeline.');
      return;
    }
    solved=true; render(); announce('Case resolved. '+current.reveal);
    byId('reset').focus();
  });
  start(); byId('game').hidden=false;
})();

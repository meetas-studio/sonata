// An original, gently voiced study: the stock contour guides phrases, not each tick.
function forestPlan(index, prices) {
  const block = Math.floor(index / 8), start = block * 8;
  const end = Math.min(start + 7, prices.length - 1);
  const mean = (from, to) => {
    let sum = 0, count = 0;
    for (let j = from; j <= to; j++) { sum += prices[j]; count++; }
    return count ? sum / count : prices[start];
  };
  const opening = mean(start, Math.min(start + 2, end));
  const closing = mean(Math.max(start, end - 2), end);
  const mid = mean(start, end);
  const change = closing - opening;
  const direction = change > .025 ? 1 : change < -.025 ? -1 : 0;
  const color = [
    {name:'Cadd9', notes:[0,4,7,14]},
    {name:'Fmaj7', notes:[5,9,12,16]},
    {name:'Am7', notes:[9,12,16,19]},
    {name:'Gsus2', notes:[7,9,14,19]},
  ][block % 4];
  const shapes = direction > 0 ? [[0,1,2,1],[0,1,1,2]] : direction < 0 ? [[2,1,0,1],[2,1,1,0]] : [[0,1,0,1],[1,0,1,0]];
  const shape = shapes[block % shapes.length];
  const step = index-start;
  const melodySlots = block % 2 === 0 ? [0,2,4,6] : [0,2,5,7];
  const slot = melodySlots.indexOf(step);
  const degrees = [0,2,4,7,9,12,14,16];
  const center = Math.max(0,Math.min(5,Math.round(1+mid*3)));
  const melodyDegree = slot < 0 ? null : degrees[Math.max(0,Math.min(7,center+shape[slot]))];
  return {block,step,direction,chord:color,melodyDegree};
}

function forestNote(index, prices, time, speed, harpNote, tone, synthPad) {
  const p = forestPlan(index, prices), base = 130.81;
  const hz = semitone => base * Math.pow(2,semitone/12);
  const tick = .7 / speed;
  const stagger = Math.min(.12,tick*.2);
  if (p.step === 0) {
    const duration = Math.max(.7,Math.min(8,6/speed+1.1));
    // Soft, overlapping chord bed; add9, maj7 and sus2 colors rotate slowly.
    [0,1,3].forEach(n => synthPad(hz(p.chord.notes[n]),.012,time,duration));
    harpNote(hz(p.chord.notes[0]),.10,time);
  }
  if (p.melodyDegree !== null) {
    const melody = hz(p.melodyDegree + 12);
    harpNote(melody,.31,time);
    // A quiet, bell-like reflection keeps the melody distinct and transparent.
    tone(melody*2,.025,time+stagger,3.2,'sine',.025);
    tone(melody*4,.005,time+stagger,1.6,'sine',.018);
  }
  // Broken chord and an occasional answering inner voice, below the melody.
  const patterns=[[0,1,2,1],[0,2,1,3],[1,0,2,1],[0,1,3,2]];
  if (p.step % 2 === 1 && p.melodyDegree === null) {
    const part=patterns[p.block%patterns.length][Math.floor(p.step/2)];
    harpNote(hz(p.chord.notes[part]),.075,time);
  }
  if (p.step === 5 && p.block % 2 === 0) {
    harpNote(hz(p.chord.notes[1]+12),.045,time+stagger);
  }
}

// A comparison version: each plotted value maps monotonically to a diatonic note.
function forestAlignedPitch(index, prices) {
  const scale=[0,2,4,5,7,9,11,12,14,16,17,19,21,23,24];
  const low=Math.min(...prices),high=Math.max(...prices);
  const normalized=high===low?.5:(prices[index]-low)/(high-low);
  const degree=Math.max(0,Math.min(scale.length-1,Math.round(normalized*(scale.length-1))));
  return 261.63*Math.pow(2,scale[degree]/12);
}

function forestAlignedNote(index,prices,time,speed,harpNote,tone,synthPad){
  const pitch=forestAlignedPitch(index,prices), p=forestPlan(index,prices);
  const hz=semitone=>130.81*Math.pow(2,semitone/12);
  harpNote(pitch,.30,time);
  tone(pitch*2,.018,time,2.5,'sine',.02);
  if(p.step===0){
    const duration=Math.max(.7,Math.min(8,6/speed+1.1));
    [0,1,3].forEach(n=>synthPad(hz(p.chord.notes[n]),.008,time,duration));
  }
  if(p.step%2===1){
    const pattern=[0,1,2,1];
    harpNote(hz(p.chord.notes[pattern[Math.floor(p.step/2)]]),.035,time);
  }
}

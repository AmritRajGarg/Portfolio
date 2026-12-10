import { writeFileSync } from 'node:fs';

const svg = (width, height, content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${content}</svg>`;
const pt = value => value.toFixed(1);
const line = (points, color, width, opacity = 1) =>
  `<path d="M${points.map(([x,y]) => pt(x)+','+pt(y)).join(' L')}" fill="none" stroke="${color}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`;

function boundary() {
  const strokes=[];
  for(let i=0;i<26;i++){
    const r=48+i*3.1;
    const points=[];
    for(let j=0;j<=6;j++){
      const a=j*Math.PI/3+i*.017;
      points.push([310+1.44*r*Math.cos(a),150+.94*r*Math.sin(a)]);
    }
    strokes.push(line(points,'#bdd0be',1,.78));
  }
  return svg(620,300,strokes.join(''));
}
function marketplace(){
  const strokes=[];
  for(let i=0;i<23;i++){
    const x=219+i*4, y=50+i*3.3;
    strokes.push(line([[x,y],[x+100,y-18],[x+100,y+70],[x,y+88],[x,y]],'#dfc5a8',1,.83));
  }
  return svg(620,300,strokes.join(''));
}
export function writePlates(assets) {
  for(const [file,draw] of Object.entries({boundary,marketplace})){
    writeFileSync(new URL(file+'.svg',assets), draw());
  }
}

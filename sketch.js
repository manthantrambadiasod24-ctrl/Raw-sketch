let balloons=[], colors=["red","blue","green","orange","purple","pink"], spikeColor=100;

function setup(){ createCanvas(400,400); }

function draw(){
  background(220);

  // spikes
  fill(spikeColor);
  for(let x=0;x<width;x+=20) triangle(x,height,x+10,height-30,x+20,height);

  // spawn new balloons
  if(frameCount%30===0) balloons.push({x:random(50,width-50),y:-50,c:random(colors),burst:false,p:[]});

  // update balloons
  for(let b of balloons){
    if(!b.burst){
      fill(b.c); ellipse(b.x,b.y,50,70); line(b.x,b.y+35,b.x,b.y+55);
      b.y+=2;
      if(b.y+35>=height-30){
        b.burst=true; spikeColor=b.c;
        for(let i=0;i<30;i++) b.p.push({x:b.x,y:b.y,vx:random(-3,3),vy:random(-3,3),c:b.c});
      }
    } else {
      for(let p of b.p){ fill(p.c); ellipse(p.x,p.y,6,6); p.x+=p.vx; p.y+=p.vy; }
    }
  }

  // cleanup
  balloons=balloons.filter(b=>!b.burst||!b.p.every(p=>p.y>height+50));
}
// A real black hole, not a drawing of one: for every pixel the shader follows a ray of light as gravity
// bends it, and adds up the glowing disc it passes through. The disc is orange where it moves away and
// blue where it comes closer, the two colours of the logo.
const FRAGMENT = `precision highp float;
uniform vec2 size;uniform float time;uniform float pull;
const float TURN=6.2831853;
float hash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.);}
float noise(vec2 p,float wrap){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,wrap),b=mod(i.x+1.,wrap);
  return mix(mix(hash(vec2(a,i.y)),hash(vec2(b,i.y)),f.x),mix(hash(vec2(a,i.y+1.)),hash(vec2(b,i.y+1.)),f.x),f.y);
}
float streaks(float a,float r){
  a=fract(a);
  return .55*noise(vec2(a*9.,r*5.),9.)+.3*noise(vec2(a*22.,r*13.),22.)+.25*noise(vec2(a*40.,r*31.),40.);
}
vec4 disc(vec3 p,vec3 v){
  float r=length(p.xz),body=smoothstep(2.5,3.1,r)*smoothstep(7.6,3.9,r);
  if(body<=0.)return vec4(0.);
  // The inside turns faster than the outside. Two layers take turns, so the streaks never wind up.
  float a=atan(p.z,p.x)/TURN+time*.03,shear=6.7/pow(r,1.5),q=fract(time/9.),q2=fract(q+.5);
  float s=mix(streaks(a+shear*(q-.5),r),streaks(a+shear*(q2-.5)+.37,r+7.),abs(2.*q-1.));
  float glow=body*(.16+1.6*smoothstep(.28,.85,s));
  float toward=dot(normalize(vec3(-p.z,0.,p.x)),v),heat=smoothstep(5.2,2.6,r);
  vec3 warm=mix(vec3(1.,.36,.05),vec3(1.,.8,.52),heat),cool=mix(vec3(.09,.62,.95),vec3(.72,.92,1.),heat);
  vec3 light=mix(warm,cool,smoothstep(-.15,.75,toward));
  return vec4(light*glow*pow(1.+.36*toward,2.)*(1.45+pull*1.6)*(.5+3./r),clamp(glow*.9,0.,.94));
}
void main(){
  vec2 u=(gl_FragCoord.xy-.5*size)/size.x*2.;
  vec2 edge=smoothstep(vec2(1.),vec2(.8),abs(gl_FragCoord.xy/size*2.-1.));
  u=mat2(.98,.199,-.199,.98)*u;
  vec3 p=vec3(0.,2.583,-12.741),f=normalize(-p),x=vec3(1.,0.,0.),y=cross(f,x);
  vec3 v=normalize(f*1.5+x*u.x+y*u.y),turn=cross(p,v),col=vec3(0.);
  float bend=dot(turn,turn),through=1.,hits=0.;bool inside=false;
  for(int i=0;i<96;i++){
    float d=length(p);
    if(d<1.){inside=true;break;}
    if(d>14.&&dot(p,v)>0.)break;
    float s=max(.05,d*.11);
    v-=1.5*bend*p/pow(d,5.)*s;
    vec3 n=p+v*s;
    if(p.y*n.y<0.&&hits<2.){
      vec4 k=disc(mix(p,n,p.y/(p.y-n.y)),normalize(v));
      col+=through*k.rgb;through*=1.-k.a;hits+=1.;
    }
    p=n;
  }
  col=1.-exp(-col*1.2);
  float alpha=max(inside?1.:1.-through,max(col.r,max(col.g,col.b)));
  gl_FragColor=vec4(col,alpha)*edge.x*edge.y;
}`;

/** Prepares the canvas and returns a function that draws one moment, or null without WebGL. */
export const blackHole = (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext("webgl", { antialias: false });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
  const add = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  };
  add(
    gl.VERTEX_SHADER,
    "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",
  );
  add(gl.FRAGMENT_SHADER, FRAGMENT);
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const [size, time, pull] = ["size", "time", "pull"].map((name) =>
    gl.getUniformLocation(program, name),
  );
  return (seconds: number, strength: number) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size ?? null, canvas.width, canvas.height);
    gl.uniform1f(time ?? null, seconds);
    gl.uniform1f(pull ?? null, strength);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
};

/**
 * ORBITAL — Three.js Earth / Constellation scene
 * Loaded after three.min.js
 */
(function (global) {
  'use strict';

// 3D Earth
let earthScene,earthCamera,earthRenderer,earthGlobe,earthSatellites=[],earthOrbits=[],earthAnimId;
function initEarth(){
  const canvas=$("#earthCanvas");if(!canvas)return;
  const rect=canvas.parentElement.getBoundingClientRect();
  earthScene=new THREE.Scene();
  earthCamera=new THREE.PerspectiveCamera(40,rect.width/rect.height,.1,1000);
  earthCamera.position.z=4;
  earthRenderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  earthRenderer.setSize(rect.width,rect.height);
  earthRenderer.setPixelRatio(Math.min(window.devicePixelRatio,2));

  const globeGeo=new THREE.SphereGeometry(1.2,64,64);
  const globeMat=new THREE.MeshPhongMaterial({color:0x1a2838,emissive:0x0a1520,shininess:5,specular:0x222222});
  earthGlobe=new THREE.Mesh(globeGeo,globeMat);
  earthScene.add(earthGlobe);

  const wireGeo=new THREE.SphereGeometry(1.205,32,16);
  const wireMat=new THREE.MeshBasicMaterial({color:0x2a4565,wireframe:true,transparent:true,opacity:.15});
  earthGlobe.add(new THREE.Mesh(wireGeo,wireMat));

  const atmoGeo=new THREE.SphereGeometry(1.28,64,64);
  const atmoMat=new THREE.ShaderMaterial({
    vertexShader:`varying vec3 vNormal;void main(){vNormal=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader:`varying vec3 vNormal;void main(){float i=pow(0.65-dot(vNormal,vec3(0,0,1.0)),2.0);gl_FragColor=vec4(0.36,0.55,0.78,1.0)*i;}`,
    blending:THREE.AdditiveBlending,side:THREE.BackSide,transparent:true
  });
  earthScene.add(new THREE.Mesh(atmoGeo,atmoMat));

  earthScene.add(new THREE.AmbientLight(0x334455,.6));
  const dir=new THREE.DirectionalLight(0xffffff,1);
  dir.position.set(5,3,5);earthScene.add(dir);

  SATS.slice(0,8).forEach((sat,i)=>{
    const orbitGeo=new THREE.TorusGeometry(1.55+(i*.04),.002,8,100);
    const orbitMat=new THREE.MeshBasicMaterial({color:sat.status==="Degraded"?0xD4A24A:0x5B8BC8,transparent:true,opacity:.3});
    const orbit=new THREE.Mesh(orbitGeo,orbitMat);
    const tilt=(i*23)%180-90;
    orbit.rotation.x=tilt*Math.PI/180;orbit.rotation.y=(i*47)%360*Math.PI/180;
    earthScene.add(orbit);earthOrbits.push(orbit);

    const satGeo=new THREE.SphereGeometry(.025,8,8);
    const satMat=new THREE.MeshBasicMaterial({color:sat.status==="Degraded"?0xD4A24A:0xF5F3EE});
    const satMesh=new THREE.Mesh(satGeo,satMat);
    const glowGeo=new THREE.SphereGeometry(.05,8,8);
    const glowMat=new THREE.MeshBasicMaterial({color:sat.status==="Degraded"?0xD4A24A:0x5B8BC8,transparent:true,opacity:.4});
    satMesh.add(new THREE.Mesh(glowGeo,glowMat));
    earthScene.add(satMesh);
    earthSatellites.push({mesh:satMesh,i,angle:(i*Math.PI*2)/8,speed:.0008+(i*.0001),radius:1.55+(i*.04),tiltX:tilt*Math.PI/180,tiltY:(i*47)%360*Math.PI/180});
  });

  const stations=[[48.85,2.35],[37.77,-122.42],[1.35,103.82],[-1.29,36.82],[-33.87,151.21],[35.68,139.69],[-23.55,-46.63],[55.75,37.62]];
  stations.forEach(([lat,lon])=>{
    const phi=(90-lat)*Math.PI/180,theta=(lon+180)*Math.PI/180;
    const x=-1.22*Math.sin(phi)*Math.cos(theta),y=1.22*Math.cos(phi),z=1.22*Math.sin(phi)*Math.sin(theta);
    const dot=new THREE.Mesh(new THREE.SphereGeometry(.018,8,8),new THREE.MeshBasicMaterial({color:0x6BAF7C}));
    dot.position.set(x,y,z);earthGlobe.add(dot);
  });

  let isDragging=false,px=0,py=0,rx=0,ry=0;
  canvas.addEventListener("mousedown",e=>{isDragging=true;px=e.clientX;py=e.clientY});
  canvas.addEventListener("mouseup",()=>isDragging=false);
  canvas.addEventListener("mouseleave",()=>isDragging=false);
  canvas.addEventListener("mousemove",e=>{if(!isDragging)return;ry+=(e.clientX-px)*.005;rx+=(e.clientY-py)*.005;px=e.clientX;py=e.clientY});

  function animate(){
    earthAnimId=requestAnimationFrame(animate);
    if(!isDragging)ry+=.001;
    earthGlobe.rotation.x=rx;earthGlobe.rotation.y=ry;
    earthSatellites.forEach(s=>{
      s.angle+=s.speed;
      const x=Math.cos(s.angle)*s.radius,y=Math.sin(s.angle)*s.radius*Math.cos(s.tiltX),z=Math.sin(s.angle)*s.radius*Math.sin(s.tiltX);
      const x2=x*Math.cos(s.tiltY)-z*Math.sin(s.tiltY),z2=x*Math.sin(s.tiltY)+z*Math.cos(s.tiltY);
      s.mesh.position.set(x2,y,z2);
    });
    earthRenderer.render(earthScene,earthCamera);
  }
  animate();

  window.addEventListener("resize",()=>{
    const r=canvas.parentElement.getBoundingClientRect();
    earthCamera.aspect=r.width/r.height;earthCamera.updateProjectionMatrix();
    earthRenderer.setSize(r.width,r.height);
  });
}
function destroyEarth(){if(earthAnimId)cancelAnimationFrame(earthAnimId);if(earthRenderer)earthRenderer.dispose()}

  // Expose for app.js
  global.initEarth = initEarth;
  global.destroyEarth = destroyEarth;
})(window);

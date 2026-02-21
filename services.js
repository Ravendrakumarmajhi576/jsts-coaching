AOS.init();

/* Contact Form */
function submitForm(e){
    e.preventDefault();
    document.getElementById("successMsg").innerText = "Message Sent Successfully!";
}

/* WebGL Network Background */
let scene = new THREE.Scene();
let camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
let renderer = new THREE.WebGLRenderer({canvas:document.getElementById("network"), antialias:true});
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 60;

const PARTICLES = 200;
let positions = [];
let velocities = [];

for(let i=0;i<PARTICLES;i++){
    positions.push(
        (Math.random()-0.5)*120,
        (Math.random()-0.5)*60,
        (Math.random()-0.5)*60
    );
    velocities.push(
        (Math.random()-0.5)*0.02,
        (Math.random()-0.5)*0.02,
        (Math.random()-0.5)*0.02
    );
}

let geometry = new THREE.BufferGeometry();
geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions,3));

let material = new THREE.PointsMaterial({
    color:0x00ffff,
    size:0.8,
    transparent:true,
    opacity:0.9
});

let points = new THREE.Points(geometry, material);
scene.add(points);

function animate(){
    requestAnimationFrame(animate);

    let pos = geometry.attributes.position.array;

    for(let i=0;i<pos.length;i+=3){
        pos[i]+=velocities[i];
        pos[i+1]+=velocities[i+1];
        pos[i+2]+=velocities[i+2];

        if(pos[i]>60) pos[i]=-60;
        if(pos[i]<-60) pos[i]=60;
    }

    geometry.attributes.position.needsUpdate=true;
    renderer.render(scene,camera);
}

animate();

window.addEventListener("resize",()=>{
    camera.aspect=window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

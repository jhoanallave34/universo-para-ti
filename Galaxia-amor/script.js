let scene, camera, renderer;
let universo, galaxy, heart, heartLine, stars;
let rings = [];
let words = [];
let time = 0;

let zoom = 175;
let rotacionX = 0;
let rotacionY = 0;
let arrastrando = false;
let ultimoX = 0;
let ultimoY = 0;

function entrar() {
  document.getElementById("inicio").style.display = "none";
  document.getElementById("escena3d").style.display = "block";

  const musica = document.getElementById("musica");
  if (musica) {
    musica.volume = 0.45;
    musica.play().catch(() => {});
  }

  iniciar();
  animar();
}

function iniciar() {
  scene = new THREE.Scene();

  universo = new THREE.Group();
  scene.add(universo);

  camera = new THREE.PerspectiveCamera(
    58,
    window.innerWidth / window.innerHeight,
    0.1,
    3000
  );

  camera.position.set(0, 60, zoom);

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);

  document.getElementById("escena3d").innerHTML = "";
  document.getElementById("escena3d").appendChild(renderer.domElement);

  crearFondo();
  crearGalaxiaColorida();
  crearAnillosElegantes();
  crearCorazonProfesional();
  crearPalabrasElegantes();

  document.addEventListener("mousedown", (e) => {
    arrastrando = true;
    ultimoX = e.clientX;
    ultimoY = e.clientY;
  });

  document.addEventListener("mouseup", () => {
    arrastrando = false;
  });

  document.addEventListener("mousemove", (e) => {
    if (arrastrando) {
      let dx = e.clientX - ultimoX;
      let dy = e.clientY - ultimoY;

      rotacionX += dx * 0.006;
      rotacionY += dy * 0.006;

      ultimoX = e.clientX;
      ultimoY = e.clientY;
    }
  });

  document.addEventListener("wheel", (e) => {
    zoom += e.deltaY * 0.08;
    zoom = Math.max(85, Math.min(280, zoom));
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

function crearFondo() {
  const geo = new THREE.BufferGeometry();
  const pos = [];
  const colors = [];

  for (let i = 0; i < 7000; i++) {
    pos.push(
      (Math.random() - 0.5) * 1000,
      (Math.random() - 0.5) * 600,
      (Math.random() - 0.5) * 1000
    );

    const tipo = Math.random();

    if (tipo < 0.45) colors.push(0.1, 0.9, 1);
    else if (tipo < 0.75) colors.push(0.7, 0.35, 1);
    else colors.push(1, 0.45, 0.9);
  }

  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.55,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending
  });

  stars = new THREE.Points(geo, mat);
  scene.add(stars);
}

function crearGalaxiaColorida() {
  const cantidad = 38000;
  const pos = [];
  const colors = [];

  for (let i = 0; i < cantidad; i++) {
    const r = Math.pow(Math.random(), 0.55) * 125;
    const angle = r * 0.16 + Math.random() * Math.PI * 2;

    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    const y = (Math.random() - 0.5) * 7;

    pos.push(x, y, z);

    const c = Math.random();

    if (c < 0.45) colors.push(0.0, 0.9, 1.0);
    else if (c < 0.75) colors.push(0.55, 0.25, 1.0);
    else colors.push(1.0, 0.35, 0.9);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.52,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending
  });

  galaxy = new THREE.Points(geo, mat);
  galaxy.rotation.x = 1.08;
  universo.add(galaxy);
}

function crearAnillosElegantes() {
  for (let j = 0; j < 22; j++) {
    const puntos = [];

    for (let i = 0; i <= 620; i++) {
      const a = i * Math.PI / 180;
      const r = 58 + j * 4.2;

      puntos.push(new THREE.Vector3(
        Math.cos(a) * r,
        Math.sin(a * 3 + j) * 7,
        Math.sin(a) * r
      ));
    }

    const geo = new THREE.BufferGeometry().setFromPoints(puntos);

    const mat = new THREE.LineBasicMaterial({
      color: j % 3 === 0 ? 0x00eaff : j % 3 === 1 ? 0x9b5cff : 0xff4fd8,
      transparent: true,
      opacity: 0.23
    });

    const ring = new THREE.LineLoop(geo, mat);
    ring.rotation.x = 1.08;
    universo.add(ring);
    rings.push(ring);
  }
}

function crearCorazonProfesional() {
  const pos = [];
  const colors = [];

  for (let i = 0; i < 18000; i++) {
    const a = Math.random() * Math.PI * 2;
    const capa = 0.72 + Math.random() * 0.28;

    let x = 16 * Math.pow(Math.sin(a), 3);
    let y =
      13 * Math.cos(a) -
      5 * Math.cos(2 * a) -
      2 * Math.cos(3 * a) -
      Math.cos(4 * a);

    x *= 2.2 * capa;
    y *= 2.2 * capa;

    const z = (Math.random() - 0.5) * 22;

    pos.push(x, y + 48, z);

    if (Math.random() > 0.5) colors.push(0.95, 1, 1);
    else colors.push(1, 0.45, 0.95);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.65,
    vertexColors: true,
    transparent: true,
    opacity: 1,
    blending: THREE.AdditiveBlending
  });

  heart = new THREE.Points(geo, mat);
  universo.add(heart);

  const puntosLinea = [];

  for (let t = 0; t <= Math.PI * 2; t += 0.01) {
    let x = 16 * Math.pow(Math.sin(t), 3);
    let y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);

    puntosLinea.push(new THREE.Vector3(x * 2.25, y * 2.25 + 48, 1));
  }

  const geoLinea = new THREE.BufferGeometry().setFromPoints(puntosLinea);

  const matLinea = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.9
  });

  heartLine = new THREE.LineLoop(geoLinea, matLinea);
  universo.add(heartLine);
}

function crearTexto(texto, x, y, z, tam = 36) {
  const canvas = document.createElement("canvas");
  canvas.width = 2000;
  canvas.height = 420;

  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 1500, 0);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.4, "#8beeff");
  grad.addColorStop(0.7, "#d29bff");
  grad.addColorStop(1, "#ffffff");

  ctx.font = "bold 95px Segoe UI";
  ctx.fillStyle = grad;
  ctx.shadowColor = "#00eaff";
  ctx.shadowBlur = 65;
  ctx.fillText(texto, 70, 220);

  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 2.5;
  ctx.strokeText(texto, 70, 220);

  const texture = new THREE.CanvasTexture(canvas);

  const mat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    blending: THREE.AdditiveBlending
  });

  const sprite = new THREE.Sprite(mat);
  sprite.position.set(x, y, z);
  sprite.scale.set(tam, tam / 4.4, 1);

  universo.add(sprite);
  words.push(sprite);
}

function crearPalabrasElegantes() {
  const frases = [
    "💙 MI AMOR",
    "✨ MI CIELO",
    "🌙 SIEMPRE TÚ",
    "💫 BRILLAS",
    "🤍 ERES ÚNICO",
    "🫶 MI VIDA",
    "🌌 CONTIGO",
    "💎 VALIOSO",
    "⭐ MI ESTRELLA",
    "💜 TE QUIERO",
    "🌠 MI UNIVERSO",
    "🔥 MI TODO",
    "🌟 ERES ESPECIAL",
    "💙 MI PAZ",
    "✨ MI PERSONA FAVORITA"
  ];

  for (let i = 0; i < frases.length; i++) {
    const angulo = (i / frases.length) * Math.PI * 2;
    const radio = 135 + Math.random() * 70;

    crearTexto(
      frases[i],
      Math.cos(angulo) * radio,
      (Math.random() - 0.5) * 105,
      Math.sin(angulo) * radio,
      i % 4 === 0 ? 48 : 34
    );
  }

  crearTexto("Para ti, mi amor 💙", -85, -78, 50, 58);
}

function animar() {
  requestAnimationFrame(animar);
  time += 0.01;

  stars.rotation.y += 0.00035;

  universo.rotation.y += 0.0015;

  galaxy.rotation.y += 0.0032;
  galaxy.rotation.z += 0.001;

  rings.forEach((r, i) => {
    r.rotation.y += 0.0035 + i * 0.00012;
    r.rotation.z += 0.001;
  });

  heart.rotation.y += 0.014;
  heart.rotation.x = Math.sin(time) * 0.11;
  heart.scale.setScalar(1 + Math.sin(time * 2.2) * 0.035);

  heartLine.rotation.copy(heart.rotation);
  heartLine.scale.copy(heart.scale);

  words.forEach((w, i) => {
    w.position.y += Math.sin(time + i) * 0.014;
    w.lookAt(camera.position);
  });

  camera.position.x = Math.sin(time * 0.08 + rotacionX) * 105;
  camera.position.z = Math.cos(time * 0.08 + rotacionX) * zoom;
  camera.position.y = 60 + rotacionY * 70;

  camera.lookAt(0, 28, 0);

  renderer.render(scene, camera);
}
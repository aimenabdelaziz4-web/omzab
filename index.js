/* ============================
   Data & initial setup
   ============================ */
const startButton = document.getElementById('startButton');
const welcomePage = document.getElementById('welcomePage');
const driverPage = document.getElementById('driverPage');
const driverListEl = document.getElementById('driverList');
const routeFilter = document.getElementById('routeFilter');
const searchInput = document.getElementById('searchInput');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const toastEl = document.getElementById('toastNotification');
const scrollBtn = document.getElementById('scrollToTopBtn');

const routes = ["Oran → Ghardaia","Algiers → Ghardaia","Constantine → Ghardaia","Tunisia → Ghardaia"];

// Consolidated and cleaned driver data
const drivers = [
  { driverName: "Brahim Ouroua", phoneNumber: "0557592632", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=1" }, // Was 61, now 1
  { driverName: "طاكسي بن عومر", phoneNumber: "0676450236", phoneNumber2: "0784040360", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=2" }, // Was 62, now 2
  { driverName: "براهيم وايزي", phoneNumber: "0770322406", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/32.jpg" }, // Was 63, now 3
  { driverName: "Redouane Hadj", phoneNumber: "0668797940", phoneNumber2: "0551865961", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=4" }, // Was 64, now 4
  { driverName: "Hocine Marouf", phoneNumber: "0776354345", phoneNumber2: "0550772316", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=55" }, // Was 65, now 5
  { driverName: "Ilyes Taxi Alg", phoneNumber: "0666981960", phoneNumber2: "0557495708", route: "Algiers → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/25.jpg" }, // Was 66, now 6
  { driverName: "Mohammed Semaoui", phoneNumber: "0664249829", phoneNumber2: "0775065203", route: "Algiers → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/34.jpg" }, // Was 67, now 7
  { driverName: "yahia bahadi", phoneNumber: "0665520593", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=8" }, // Was 68, now 8
  { driverName: "Azize Hdi", phoneNumber: "0699146518", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/31.jpg" }, // Was 69, now 9

  { driverName: "محفوظ ملوديا", phoneNumber: "0799269342", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=60", note: "(تجنينت)" }, // Was 70, now 10 (Name cleaned)
  { driverName: "سليمان حاج سعيد", phoneNumber: "0552870827", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/14.jpg", note: "(تجنينت)" }, // Was 71, now 11
  { driverName: "عمر تكروايت", phoneNumber: "0559560702", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=62", note: "(تجنينت)" }, // Was 72, now 12
  { driverName: "عمر بن عيسى", phoneNumber: "0540009178", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=13", note: "(تجنينت)" }, // Was 73, now 13
  { driverName: "كريمو", phoneNumber: "0556062658", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=14", note: "(تجنينت)" }, // Was 74, now 14
  { driverName: "محمد حاج سعيد", phoneNumber: "0670179396", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/29.jpg", note: "(تجنينت)" }, // Was 75, now 15
  { driverName: "الهندي", phoneNumber: "0657955350", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=64", note: "(تجنينت)" }, // Was 76, now 16
  { driverName: "Mounir Boual", phoneNumber: "0658760422", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=53" }, // Was 77, now 17
  { driverName: "salah echikh dahman", phoneNumber: "0774591811", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=18" }, // Was 78, now 18
  { driverName: "Hamza Messaoudi", phoneNumber: "0550491472", phoneNumber2: "0654732222", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=67", note: "(القرارة)" }, // Was 79, now 19
  { driverName: "Haffar Kacem Oran", phoneNumber: "0699059950", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=66" }, // Was 80, now 20
  { driverName: "Rostom Baba", phoneNumber: "0552718199", phoneNumber2: "0770371391", route: "Algiers → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/28.jpg" }, // Was 81, now 21
  { driverName: "Abdou Sslam", phoneNumber: "0772324554", phoneNumber2: "0540916325", route: "Algiers → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/15.jpg" }, // Was 82, now 22
  { driverName: "Hamid Chikh Blaelhadj", phoneNumber: "0798105039", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/12.jpg", note: "(القرارة)" }, // Was 83, now 23
  { driverName: "رياض عشور", phoneNumber: "0555200931", phoneNumber2: "0699361212", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=61", note: "(القرارة)" }, // Was 84, now 24
  { driverName: "taxi said", phoneNumber: "0542104429", phoneNumber2: "0669115221", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=57" }, // Was 85, now 25
  { driverName: "Doudou Azaden", phoneNumber: "0552905335", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/11.jpg" }, // Was 86, now 26
  { driverName: "Sa Lah", phoneNumber: "0773208704", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=3" }, // Was 87, now 27
  { driverName: "Abde Mosbah", phoneNumber: "0561785306", phoneNumber2: "0657215191", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=63" }, // Was 88, now 28
  { driverName: "unkown", phoneNumber: "0666448552", phoneNumber2: "0560569947", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=58" }, // Was 89, now 29
  { driverName: "HANI", phoneNumber: "0542066002", phoneNumber2: "0673526619", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=65" }, // Was 90, now 30
  { driverName: "AISSA DADI", phoneNumber: "0791626180", phoneNumber2: "0662919771", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=66" }, // Was 91, now 31
  { driverName: "Omar Caddy", phoneNumber: "0552167414", phoneNumber2: "0664327155", route: "Algiers → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/13.jpg" }, // Was 92, now 32
  { driverName: "Rostom Tannouma", phoneNumber: "0559102147", phoneNumber2: "0557202144", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=33" }, // Was 93, now 33
  { driverName: "Mahdi Yacine", phoneNumber: "0555789735", phoneNumber2: "-", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=68" }, // Was 94, now 34
  { driverName: "Bakir Boussada", phoneNumber: "0550534733", phoneNumber2: "0671510600", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=69", note: "(القرارة)" }, // Was 95, now 35
  { driverName: "Nasrou Taxi", phoneNumber: "0797902412", phoneNumber2: "0663466363", route: "Algiers → Ghardaia", photo: "https://i.pravatar.cc/128?img=70", note: "(القرارة)" }, // Was 96, now 36 (Name cleaned)

// ... (You would need to update the rest of your list with this new base URL style as well)
  
  // Tunisia → Ghardaia
  { driverName: "Salah Daoudi", phoneNumber: "0558681546", phoneNumber2: "-", route: "Tunisia → Ghardaia", photo: "https://i.pravatar.cc/128?img=56" },
  { driverName: "Mouha Ghanô", phoneNumber: "0556649023", phoneNumber2: "0663475986", route: "Tunisia → Ghardaia", photo: "https://i.pravatar.cc/128?img=55" },
  { driverName: "Tghawsiwin N imakras", phoneNumber: "0666019909", phoneNumber2: "-", route: "Tunisia → Ghardaia", photo: "https://i.pravatar.cc/128?img=52" },
  { driverName: "Brahim Baamour", phoneNumber: "0666144024", phoneNumber2: "0542093690", route: "Tunisia → Ghardaia", photo: "https://i.pravatar.cc/128?img=54" },
  { driverName: "Hadj Hamou Kaci Moussa", phoneNumber: "0655499048", phoneNumber2: "-", route: "Tunisia → Ghardaia", photo: "https://i.pravatar.cc/128?img=51" },

  // Oran → Ghardaia
  { driverName: "Daoud Babo", phoneNumber: "0552320995", phoneNumber2: "0699841417", route: "Oran → Ghardaia", photo: "https://i.pravatar.cc/128?img=6" },
  { driverName: "Aziz Lartiste", phoneNumber: "0672724829", phoneNumber2: "0550615803", route: "Oran → Ghardaia", photo: "https://i.pravatar.cc/128?img=7" },
  { driverName: "حطوطه روستم", phoneNumber: "0676279288", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://i.pravatar.cc/128?img=8" },
  { driverName: "حموده عزيز", phoneNumber: "0658381804", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/24.jpg" },
  { driverName: "حواش أمين", phoneNumber: "0661859644", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/23.jpg" },
  { driverName: "تاجرونة رشيد", phoneNumber: "0554557088", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://i.pravatar.cc/128?img=11" },
  { driverName: "بوعروة يونس", phoneNumber: "0671550014", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://i.pravatar.cc/128?img=12" },
  { driverName: "قاسم جمال", phoneNumber: "0540215538", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://i.pravatar.cc/128?img=13" },
  { driverName: "أرفيس عمر", phoneNumber: "0667733094", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/16.jpg" },
  { driverName: "مرصاد ياسين", phoneNumber: "0673593477", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/22.jpg" },
  { driverName: "صالح كربوش", phoneNumber: "0675984327", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://i.pravatar.cc/128?img=17" },
  { driverName: "حاجة داود", phoneNumber: "0660887784", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/27.jpg" },
  { driverName: "كالة عيسى", phoneNumber: "0664727017", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://i.pravatar.cc/128?img=18" },
  { driverName: "نغناغ موسى", phoneNumber: "0656053028", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/17.jpg" },
  { driverName: "علواني نوردين", phoneNumber: "0671612469", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/18.jpg" },
  { driverName: "الواهج زكرياء", phoneNumber: "0676513667", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/19.jpg" },
  { driverName: "أنشاشبي صالح", phoneNumber: "0556436115", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://i.pravatar.cc/128?img=22" },
  { driverName: "متليلي أمين", phoneNumber: "0541848691", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://i.pravatar.cc/128?img=23" },
  { driverName: "حمادة صالح", phoneNumber: "0662622793", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/20.jpg" },
  { driverName: "بصوفه جابر", phoneNumber: "0662179602", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/21.jpg" },
  { driverName: "أرفيس عبدالوهاب", phoneNumber: "0699878725", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/5.jpg" },
  { driverName: "كربوش براهيم", phoneNumber: "0676652200", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/6.jpg" },
  { driverName: "صالح بريستيج", phoneNumber: "0670161673", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/33.jpg" },
  { driverName: "مطهري إلياس", phoneNumber: "0698723132", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/4.jpg" },
  { driverName: "كربوش عيسى", phoneNumber: "0676251881", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/3.jpg" },
  { driverName: "أرفيس يوسف", phoneNumber: "0776180906", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/10.jpg" },
  { driverName: "باباوسماعيل جابر", phoneNumber: "0552163932", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://i.pravatar.cc/128?img=7" },
  { driverName: "طبيشة خضير", phoneNumber: "0699131463", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://i.pravatar.cc/128?img=33" },
  { driverName: "قلمونه نذير", phoneNumber: "0654761796", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/9.jpg" },
  { driverName: "الواهج إدريس", phoneNumber: "0675214106", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/1.jpg" },
  { driverName: "طرطورة روستم", phoneNumber: "0665122993", phoneNumber2: "-", route: "Oran → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/2.jpg" },

  // Constantine → Ghardaia
  { driverName: "حمو بوحديبه", phoneNumber: "0551900203", phoneNumber2: "0656968431", route: "Constantine → Ghardaia", photo: "https://i.pravatar.cc/128?img=41" },
  { driverName: "Hou Ssem", phoneNumber: "0659119660", phoneNumber2: "-", route: "Constantine → Ghardaia", photo: "https://xsgames.co/randomusers/assets/avatars/male/36.jpg" }
];

/* ============================
   Map helpers
   ============================ */
let map, carMarker, routeLine, startMarker, endMarker, animationFrameId;
let routeLayerGroup; // <--- NEW GLOBAL VARIABLE
let mapInitialized = false;

function initMapIfNeeded() {
  if (mapInitialized) return;
  map = L.map('leafletMap', { scrollWheelZoom: false }).setView([32.5, 3.5], 6);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    subdomains:'abcd', attribution:'&copy; CARTO'
  }).addTo(map);
  // Initialize the layer group and add it to the map
  routeLayerGroup = L.layerGroup().addTo(map); // <--- INITIALIZE LAYER GROUP
  mapInitialized = true;
}

/* Draw route using OSRM public service */
async function drawRoute(routeName){
  if(!mapInitialized) initMapIfNeeded();

  // clear ALL previous route elements from the layer group (The Fix)
  if(routeLayerGroup) { 
    routeLayerGroup.clearLayers(); 
  }
  
  if(animationFrameId) cancelAnimationFrame(animationFrameId);
  routeLine = startMarker = endMarker = carMarker = null; // Reset for safety

  // route endpoints
  let coords;
  switch(routeName){
    case "Oran → Ghardaia": coords=[[35.697, -0.635],[32.490, 3.670]]; break;
    case "Algiers → Ghardaia": coords=[[36.753, 3.058],[32.490, 3.670]]; break;
    case "Constantine → Ghardaia": coords=[[36.365, 6.614],[32.490, 3.670]]; break;
    case "Tunisia → Ghardaia": coords=[[36.818, 10.165],[32.490, 3.670]]; break;
    default: coords=[[36.753, 3.058],[32.490, 3.670]]; break;
  }

  const url = `https://router.project-osrm.org/route/v1/driving/${coords[0][1]},${coords[0][0]};${coords[1][1]},${coords[1][0]}?overview=full&geometries=geojson`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    if (!data.routes || !data.routes[0]) return;

    const routeCoords = data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
    
    // Add the polyline to the layer group
    routeLine = L.polyline(routeCoords, {color: '#28a745', weight: 6, opacity: 0.88}).addTo(routeLayerGroup);
    map.fitBounds(routeLine.getBounds(), {padding:[40,40]});

    // Add markers to the layer group
    startMarker = L.marker(routeCoords[0], {title:'Start'}).addTo(routeLayerGroup);
    endMarker = L.marker(routeCoords[routeCoords.length-1], {title:'End'}).addTo(routeLayerGroup);

    const carIcon = L.icon({
      iconUrl: 'https://cdn-icons-png.flaticon.com/512/743/743131.png',
      iconSize: [36,36],
      iconAnchor:[18,18]
    });

    // Add animated marker to the layer group
    carMarker = L.rotatedMarker(routeCoords[0], {icon:carIcon, rotationAngle:0}).addTo(routeLayerGroup);

    // animate car along route
    let progress = 0;
    const speed = 0.0017; // adjust for smoothness

    function interpolate(a,b,t){ return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t] }

    function animate(){
      if(!routeCoords || routeCoords.length < 2) return;
      progress += speed;
      if(progress >= 1) progress = 0;
      const total = routeCoords.length - 1;
      const idx = Math.floor(progress * total);
      const next = Math.min(idx+1, total);
      const localT = (progress*total) - idx;
      const p1 = routeCoords[idx];
      const p2 = routeCoords[next];
      const pos = interpolate(p1,p2,localT);

      // angle
      const dLat = p2[0]-p1[0];
      const dLng = p2[1]-p1[1];
      const angle = Math.atan2(dLng,dLat) * 180 / Math.PI;

      carMarker.setLatLng(pos);
      carMarker.setRotationAngle(angle);

      animationFrameId = requestAnimationFrame(animate);
    }
    animate();

  } catch (err) {
    console.error('Route fetch failed', err);
    showToast('Could not load map route.');
  }
}

// NOTE: The rest of the JS functions (renderDrivers, showToast, event listeners, etc.) are missing from the code you provided, but would be needed to make the site fully functional.
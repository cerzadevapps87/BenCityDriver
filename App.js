let score = 0;
let missionIndex = 0;
let missions = [
  {origem:[-8.112,-34.9], destino:[-8.115,-34.91], nome:"Escola → Praça"},
  {origem:[-8.115,-34.91], destino:[-8.118,-34.92], nome:"Praça → Hospital"},
  {origem:[-8.118,-34.92], destino:[-8.120,-34.93], nome:"Hospital → Mercado"}
];

function updateRanking(){
  let medal = "Nenhuma medalha";
  if(score >= 30) medal = "🥇 Ouro";
  else if(score >= 20) medal = "🥈 Prata";
  else if(score >= 10) medal = "🥉 Bronze";
  document.getElementById("medal").innerText = medal;
}

function scanQRCode(){
  alert("QR Code escaneado! Carrinho alinhado ao mapa.");
}

function connectMultiplayer(){
  alert("Modo multijogador ativado! Vários carrinhos conectados.");
}

// IndexedDB para salvar pontuações
function saveScore(){
  let request = indexedDB.open("BenCityDriverDB",1);
  request.onupgradeneeded = e => {
    let db = e.target.result;
    db.createObjectStore("scores",{autoIncrement:true});
  };
  request.onsuccess = e => {
    let db = e.target.result;
    let tx = db.transaction("scores","readwrite");
    tx.objectStore("scores").add({score:score, mission:missionIndex});
  };
}

// Envio de dados quando online
function sendDataByEmail(){
  if(navigator.onLine){
    let data = {score:score, missionsCompleted:missionIndex};
    fetch('/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  }
}
window.addEventListener("online", sendDataByEmail);
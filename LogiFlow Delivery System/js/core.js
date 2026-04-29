// LogiFlow Core Module
let map, currentDriverRouteId=null, optimizedStops=[], markers=[], isRouteStarted=false;
const Storage={get(k){const i=localStorage.getItem(k);return i?JSON.parse(i):null},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
function initDefaultData(){
    if(!Storage.get('drivers'))Storage.set('drivers',[{id:1,name:'John Smith',active:true},{id:2,name:'Mike Johnson',active:true}]);
    if(!Storage.get('routes'))Storage.set('routes',[]);
    if(!Storage.get('products'))Storage.set('products',[{id:1,name:'Spring Water',unitPrice:1.50}]);
    if(!Storage.get('settings'))Storage.set('settings',{startSlipNo:1000});
}
function initMap(){
    map=L.map('map').setView([53.5461,-118.7985],12);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',{attribution:'© OpenStreetMap'}).addTo(map);
}
function displayStops(stops){
    markers.forEach(m=>map.removeLayer(m));markers=[];
    const sl=document.getElementById('stopList');if(sl)sl.innerHTML='';
    if(!stops||stops.length===0){document.getElementById('stopCount').textContent='0';return;}
    document.getElementById('stopCount').textContent=stops.length;
    stops.forEach((s,i)=>{
        if(!s.lat||!s.lng)return;
        const m=L.marker([s.lat,s.lng]).addTo(map);
        m.bindPopup(`<b>${s.company}</b><br>${s.address}`);
        m.on('click',()=>openDeliveryModal(s,i));
        markers.push(m);
        if(sl){
            const d=document.createElement('div');
            d.className='stop-item';
            d.innerHTML=`<strong>${s.company}</strong><br><small>${s.address}</small>`;
            d.onclick=()=>openDeliveryModal(s,i);
            sl.appendChild(d);
        }
    });
}
function openDeliveryModal(s,i){
    currentSelectedStop={stop:s,index:i};
    document.getElementById('deliveryCompany').value=s.company||'';
    document.getElementById('deliveryAddress').value=`${s.address||''} ${s.city||''}`;
    document.getElementById('deliveryPhone').value=s.phone||'';
    document.getElementById('deliveryModalNew').style.display='flex';
}
function initApplication(){
    initDefaultData();initMap();
    document.getElementById('closeDeliveryModalBtn').onclick=()=>document.getElementById('deliveryModalNew').style.display='none';
    document.getElementById('managerPortalBtnTop').onclick=()=>document.getElementById('managerModal').style.display='flex';
    document.getElementById('closeManagerModalBtn').onclick=()=>document.getElementById('managerModal').style.display='none';
    document.getElementById('deliverBtnNew').onclick=()=>{alert('Delivered!');document.getElementById('deliveryModalNew').style.display='none';};
    document.getElementById('notDeliverBtnNew').onclick=()=>{alert('Not delivered');document.getElementById('deliveryModalNew').style.display='none';};
}
document.addEventListener('DOMContentLoaded',initApplication);
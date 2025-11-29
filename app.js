
import { supabase } from './supabaseClient.js';

async function fetchAndRender(table, containerId, mapFn){
  const el = document.getElementById(containerId);
  el.innerText = 'جاري التحميل...';
  const { data, error } = await supabase.from(table).select('*').order('created_at',{ascending:false});
  if(error){ el.innerText = 'حدث خطأ في التحميل'; console.error(error); return; }
  if(!data || !data.length){ el.innerText = 'لا توجد بيانات حالياً'; return; }
  el.innerHTML = data.map(mapFn).join('');
}

window.addEventListener('DOMContentLoaded', ()=>{
  fetchAndRender('products','productsList', p=>`<div class="item"><strong>${p.title}</strong><div>${p.description||''} - ${p.price||''}</div></div>`);
  fetchAndRender('teachers','teachersList', t=>`<div class="item"><strong>${t.name}</strong> - ${t.subject||''}</div>`);
  fetchAndRender('apartments','apartmentsList', a=>`<div class="item"><strong>${a.title}</strong> - ${a.location||''} - ${a.price||''}</div>`);
  fetchAndRender('travel','travelList', r=>`<div class="item"><strong>${r.title}</strong> - ${r.location_from||''} → ${r.location_to||''}</div>`);
  fetchAndRender('shipments','shippingList', s=>`<div class="item"><strong>${s.tracking_number||''}</strong> - ${s.from_city||''} → ${s.to_city||''}</div>`);
  fetchAndRender('doctors','doctorsList', d=>`<div class="item"><strong>${d.name}</strong> - ${d.specialty||''}</div>`);
  fetchAndRender('workers','workersList', w=>`<div class="item"><strong>${w.name}</strong> - ${w.job_type||''}</div>`);
  fetchAndRender('ads','adsList', a=>`<div class="item"><strong>${a.business_name||a.title}</strong> - ${a.description||''} - <a href="https://wa.me/${a.whatsapp||''}">واتساب</a></div>`);
  fetchAndRender('unhcr_applications','unhcrSection', u=>`<div class="item"><strong>${u.applicant_name}</strong> - ${u.phone}</div>`);
  fetchAndRender('news','newsList', n=>`<div class="item"><strong>${n.title}</strong> - ${n.summary||''}</div>`);
  fetchAndRender('event_services','eventsList', e=>`<div class="item"><strong>${e.name}</strong> - ${e.services||''}</div>`);
  fetchAndRender('restaurants','restaurantsList', r=>`<div class="item"><strong>${r.name}</strong> - ${r.cuisine_type||''}</div>`);
  fetchAndRender('bank_services','bankingList', b=>`<div class="item"><strong>${b.service_name}</strong> - ${b.fee||''}</div>`);
  fetchAndRender('certificates','certificatesList', c=>`<div class="item"><strong>${c.certificate_type}</strong> - ${c.price||''}</div>`);
});

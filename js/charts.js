document.addEventListener('DOMContentLoaded', ()=>{
  const $ = id => document.getElementById(id);
  const safe = (path, fallback=[])=>{
    try{ return path.split('.').reduce((o,k)=>o[k], TF_DATA) || fallback; }catch(e){ return fallback; }
  };

  const baseLineOptions = {
    responsive:true,
    maintainAspectRatio:true,
    plugins:{legend:{display:false}},
    scales:{
      x:{ grid:{color:'rgba(255,255,255,0.02)'}, ticks:{color:'rgba(255,255,255,0.55)'} },
      y:{ grid:{color:'rgba(255,255,255,0.02)'}, ticks:{color:'rgba(255,255,255,0.55)'} }
    },
    elements:{
      line:{ tension:0.35, borderWidth:2, borderColor:'#d4af37', backgroundColor:'rgba(212,175,55,0.06)' },
      point:{ radius:3, backgroundColor:'#d4af37', hoverRadius:5 }
    }
  };

  // CEO: Revenue (line)
  if($('ceoRevenue')){
    new Chart($('ceoRevenue'), {
      type:'line',
      data:{ labels:['W1','W2','W3','W4','W5'], datasets:[{ data: safe('ceo.revenue_trend'), label:'Revenue' }] },
      options: baseLineOptions
    });
  }

  if($('ceoStock')){
    new Chart($('ceoStock'), {
      type:'line',
      data:{ labels:['W1','W2','W3','W4','W5'], datasets:[{ data: safe('ceo.stock_trend'), label:'Stock', borderColor:'#cbb790', backgroundColor:'rgba(199,183,141,0.04)' }] },
      options: baseLineOptions
    });
  }

  if($('ceoMkt')){
    new Chart($('ceoMkt'), {
      type:'doughnut',
      data:{ labels:['Paid','Organic','Affiliate'], datasets:[{ data: safe('ceo.marketing_share'), backgroundColor:['#d4af37','#cbb790','#8c7f5a'] }] },
      options:{ responsive:true, plugins:{legend:{position:'bottom', labels:{color:'#fff'}}} }
    });
  }

  // Sales
  if($('salesChannel')){
    new Chart($('salesChannel'), { type:'pie', data:{ labels:['Instagram','Web','Marketplace'], datasets:[{ data:[68,26,6], backgroundColor:['#d4af37','#cbb790','#8c7f5a'] }] }, options:{responsive:true} });
  }
  if($('salesSku')){
    new Chart($('salesSku'), {
      type:'bar',
      data:{ labels: safe('sales.sku_perf').map(s=>s.sku), datasets:[{ data: safe('sales.sku_perf').map(s=>s.sold), backgroundColor:'#d4af37', borderRadius:8 }] },
      options:{ responsive:true, plugins:{legend:{display:false}}, scales:{x:{ticks:{color:'#ddd'}}, y:{ticks:{color:'#ddd'}}} }
    });
  }
  if($('salesImpact')){
    new Chart($('salesImpact'), {
      type:'line',
      data:{ labels:['Jan','Feb','Mar','Apr','May'], datasets:[
        { label:'Sales', data:safe('sales.impact.sales'), borderColor:'#d4af37' },
        { label:'Stock', data:safe('sales.impact.stock'), borderColor:'#cbb790' }
      ]},
      options: baseLineOptions
    });
  }

  // Inventory
  if($('invFast')) new Chart($('invFast'), { type:'bar', data:{ labels:safe('inventory.fast_movers').map(x=>x.sku), datasets:[{ data:safe('inventory.fast_movers').map(x=>x.sold), backgroundColor:'#cbb790' }] }, options:{responsive:true} });
  if($('invTrend')) new Chart($('invTrend'), { type:'line', data:{ labels:['W1','W2','W3','W4','W5'], datasets:[{ data:safe('inventory.stock_trend'), borderColor:'#8c7f5a' }] }, options: baseLineOptions });
  if($('invImpact')) new Chart($('invImpact'), { type:'line', data:{ labels:['Jan','Feb','Mar','Apr','May'], datasets:[ {label:'Stock', data:safe('inventory.stock_trend'), borderColor:'#8c7f5a'},{label:'Sales', data:safe('ceo.revenue_trend'), borderColor:'#d4af37'} ] }, options: baseLineOptions });

  // Marketing
  if($('mktCampaign')) new Chart($('mktCampaign'), { type:'bar', data:{ labels:safe('marketing.campaigns').map(c=>c.name), datasets:[{ data:safe('marketing.campaigns').map(c=>c.reach), backgroundColor:'#cbb790' }] }, options:{responsive:true} });
  if($('mktFollowers')) new Chart($('mktFollowers'), { type:'line', data:{ labels:['D1','D2','D3','D4','D5'], datasets:[{ data:safe('marketing.followers_trend'), borderColor:'#d4af37' }] }, options: baseLineOptions });
  if($('mktImpact')) new Chart($('mktImpact'), { type:'bar', data:{ labels:['Campaign','Organic'], datasets:[{ label:'Conversions', data:[420,120], backgroundColor:['#d4af37','#8c7f5a'] }] }, options:{responsive:true}});

  // Operations
  if($('opsFulfill')) new Chart($('opsFulfill'), { type:'line', data:{ labels:['W1','W2','W3','W4','W5'], datasets:[{ data:safe('operations.fulfill_trend'), borderColor:'#d4af37' }] }, options: baseLineOptions });
  if($('opsDelay')) new Chart($('opsDelay'), { type:'bar', data:{ labels:safe('operations.delays').map(d=>d.order), datasets:[{ data:safe('operations.delays').map(d=>d.days), backgroundColor:'#8c7f5a' }] }, options:{responsive:true} });
  if($('opsImpact')) new Chart($('opsImpact'), { type:'line', data:{ labels:['Jan','Feb','Mar','Apr'], datasets:[{label:'Fulfillment', data:safe('operations.fulfill_trend').slice(0,4), borderColor:'#8c7f5a'},{label:'Sales', data:safe('ceo.revenue_trend').slice(0,4), borderColor:'#d4af37'}] }, options: baseLineOptions });
});

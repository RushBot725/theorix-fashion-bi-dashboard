const TF_DATA = {
  ceo:{
    revenue_trend: [12000, 14600, 16100, 17800, 21000],
    stock_trend:   [820, 780, 760, 720, 690],
    marketing_share:[52, 33, 15],
    top_skus:[ {sku:'TX-001', sold:420},{sku:'TX-002', sold:330},{sku:'TX-003', sold:290} ]
  },
  sales:{
    sku_perf:[ {sku:'TX-001', sold:420},{sku:'TX-002', sold:330},{sku:'TX-003', sold:290} ],
    impact:{ sales:[11000,12500,14000,15500,17000], stock:[820,800,770,740,710] }
  },
  inventory:{
    fast_movers:[ {sku:'TX-001', sold:420},{sku:'TX-005', sold:380} ],
    stock_trend:[900,860,820,780,740]
  },
  marketing:{
    campaigns:[ {name:'Reels Boost', reach:32000},{name:'Influencer', reach:22000},{name:'Paid Ads', reach:15000} ],
    followers_trend:[28000,29500,30500,32000,33600]
  },
  operations:{
    fulfill_trend:[88,89,91,90,92],
    delays:[ {order:'ORD-1001', days:3},{order:'ORD-1002', days:5} ]
  }
};

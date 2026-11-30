export function filter(plans,{budget=Infinity,minBudgetExclusive=-1,cycle, minTraffic=0,unit,noExpiry=false}={}) {
 if (!(budget>=0) || !(minTraffic>=0) || !Number.isFinite(minBudgetExclusive) || minBudgetExclusive < -1 || minBudgetExclusive>budget) throw Error('预算与流量须为非负数');
 if (cycle && !['monthly','quarterly','semiannual','annual','one_time'].includes(cycle)) throw Error('无效付款周期');
 if (minTraffic>0 && !['GB','GiB'].includes(unit)) throw Error('流量筛选须指定 GB 或 GiB');
 return plans.filter(p=>p.price_cny<=budget && p.price_cny>minBudgetExclusive && (!cycle||p.billing_cycle===cycle) && (!noExpiry||p.validity_unlimited_claim===true) && (!unit||p.traffic_unit===unit) && p.traffic_amount>=minTraffic).sort((a,b)=>a.price_cny-b.price_cny);
}

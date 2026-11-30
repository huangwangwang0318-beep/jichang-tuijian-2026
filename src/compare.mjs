import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { filter } from './filter.mjs';
const {values:v}=parseArgs({options:{budget:{type:'string'},'min-budget-exclusive':{type:'string'},cycle:{type:'string'},'min-traffic':{type:'string'},unit:{type:'string'},'no-expiry':{type:'boolean'}}});
const plans=JSON.parse(readFileSync(new URL('../data/plans.json',import.meta.url),'utf8'));
const rows=filter(plans,{budget:v.budget===undefined?Infinity:Number(v.budget),minBudgetExclusive:Number(v['min-budget-exclusive']??-1),cycle:v.cycle,minTraffic:Number(v['min-traffic']??0),unit:v.unit,noExpiry:v['no-expiry']});
console.table(rows.map(p=>({品牌:p.provider,付款:p.price_cny,周期:p.billing_cycle,流量:`${p.traffic_amount} ${p.traffic_unit}`,重置:({monthly:"每月",fixed_total:"固定总量",unknown:"—"})[p.traffic_reset_rule],有效期:p.validity_days?`${p.validity_days}天`:p.validity_unlimited_claim?"商家标示不限时":"—",设备:p.device_limit?`${p.device_limit}台`:p.device_unlimited_claim?"商家标示不限":"—",资料日期:p.observed_date})));

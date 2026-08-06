import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const file = process.env.DELTA_DB_PATH || resolve(root, 'data', 'database.json')

export const seed = {
  users: [
    { id: 'u-admin', username: 'admin', password: 'admin123', name: '施总', role: '运营主管' },
    { id: 'u-player', username: 'player', password: 'player123', name: '夜航星', role: '陪玩打手' }
  ],
  orders: [
    { id: 'DO20260724086', mode: '烽火地带 · 机密行动', customer: '周先生', time: '今天 14:00', amount: 160, player: '夜航星', status: '待服务', updated: '10分钟前', requirement: '航天基地，可语音，稳健打法' },
    { id: 'DO20260724085', mode: '全面战场 · 排位陪玩', customer: '顾小姐', time: '今天 13:30', amount: 240, player: '北辰', status: '服务中', updated: '12分钟前', requirement: '钻石段位以上，可语音' },
    { id: 'DO20260724084', mode: '烽火地带 · 常规行动', customer: '刘先生', time: '今天 14:20', amount: 80, player: '待分配', status: '待抢单', updated: '15分钟前', requirement: '熟悉地图' },
    { id: 'DO20260724083', mode: '全面战场 · 战场支援', customer: '陈先生', time: '今天 13:00', amount: 120, player: '白昼', status: '异常中', updated: '18分钟前', requirement: '团队指挥' },
    { id: 'DO20260724082', mode: '烽火地带 · 机密行动', customer: '赵小姐', time: '今天 12:30', amount: 200, player: '听风', status: '已完成', updated: '22分钟前', requirement: '高价值物资搜集' }
  ],
  players: [
    { id: 'p1', name: '夜航星', status: '在线', skills: ['钻石段位', '语音'], completed: 86, completionRate: 98.2, rating: 4.96, monthlyIncome: 8620 },
    { id: 'p2', name: '北辰', status: '服务中', skills: ['航天基地', '指挥'], completed: 112, completionRate: 96.4, rating: 4.91, monthlyIncome: 12480 },
    { id: 'p3', name: '白昼', status: '离线', skills: ['全面战场', '排位'], completed: 64, completionRate: 91.8, rating: 4.78, monthlyIncome: 6230 },
    { id: 'p4', name: '听风', status: '在线', skills: ['常规行动', '新手'], completed: 43, completionRate: 100, rating: 4.88, monthlyIncome: 3840 }
  ],
  messages: [
    { id: 'm1', conversationId: 'p1', sender: '运营', receiver: '夜航星', content: '订单 #086 将在 14:00 开始，请提前进入游戏并确认设备状态。', createdAt: '2026-07-24T13:18:00+08:00' },
    { id: 'm2', conversationId: 'p1', sender: '夜航星', receiver: '运营', content: '收到，我已经进入游戏，随时可以开始。', createdAt: '2026-07-24T13:19:00+08:00' }
  ],
  withdrawals: [
    { id: 'w1', player: '夜航星', amount: 420, method: '微信 · 尾号 3288', balance: 1280, status: '待审核', createdAt: '2026-07-24T13:12:00+08:00' },
    { id: 'w2', player: '听风', amount: 680, method: '支付宝 · l***@qq.com', balance: 2040, status: '待审核', createdAt: '2026-07-24T12:48:00+08:00' }
  ],
  complaints: [
    { id: 'QA2026072408', title: '未按时开始服务', orderId: 'DO20260724083', priority: '高', status: '待处理', createdAt: '2026-07-24T13:06:00+08:00' },
    { id: 'QA2026072407', title: '沟通态度问题', orderId: 'DO20260724076', priority: '中', status: '处理中', createdAt: '2026-07-24T12:20:00+08:00' }
  ]
}

let queue = Promise.resolve()
export async function ensureDb() {
  await mkdir(dirname(file), { recursive: true })
  try { await readFile(file, 'utf8') } catch { await writeFile(file, JSON.stringify(seed, null, 2), 'utf8') }
}
export async function readDb() {
  await ensureDb(); const db=JSON.parse(await readFile(file, 'utf8')); let changed=false
  if(db.serviceTypes===undefined){db.serviceTypes=[{id:'st1',name:'烽火地带 · 机密行动'},{id:'st2',name:'全面战场 · 排位陪玩'},{id:'st3',name:'萌新带玩 · 基础教学'}];changed=true}
  const businessDefaults={
    members:[
      {id:'m1',name:'施总',phone:'183****3663',role:'运营主管',group:'管理员',status:'启用',joinedAt:'2026-07-01'},
      {id:'m2',name:'小林',phone:'137****2728',role:'客服',group:'客服组',status:'启用',joinedAt:'2026-07-10'},
      {id:'m3',name:'阿哲',phone:'151****1788',role:'财务',group:'财务组',status:'启用',joinedAt:'2026-07-12'}
    ],
    memberGroups:[{id:'g1',name:'管理员',permissions:['全部权限']},{id:'g2',name:'客服组',permissions:['订单','客户','聊天']},{id:'g3',name:'财务组',permissions:['财务','提现','报表']}],
    customers:[
      {id:'c1',number:'C202607001',name:'周先生',phone:'178****4026',type:'会员',level:'VIP1',balance:860,totalRecharge:1280,totalConsumption:420,status:'正常',createdAt:'2026-07-05'},
      {id:'c2',number:'C202607002',name:'顾小姐',phone:'151****4663',type:'散户',level:'普通',balance:240,totalRecharge:480,totalConsumption:240,status:'正常',createdAt:'2026-07-12'},
      {id:'c3',number:'C202607003',name:'陈先生',phone:'185****9205',type:'会员',level:'VIP0',balance:0,totalRecharge:360,totalConsumption:360,status:'冻结',createdAt:'2026-07-15'}
    ],
    customerTransactions:[
      {id:'t1',customerId:'c1',customer:'周先生',type:'充值',amount:1280,bonus:80,balanceAfter:1360,channel:'微信支付',note:'新客会员充值',createdAt:'2026-07-05T10:20:00+08:00'},
      {id:'t2',customerId:'c1',customer:'周先生',type:'消费',amount:-420,bonus:0,balanceAfter:860,channel:'订单 DO20260724086',note:'陪玩服务',createdAt:'2026-07-24T14:00:00+08:00'},
      {id:'t3',customerId:'c2',customer:'顾小姐',type:'充值',amount:480,bonus:0,balanceAfter:480,channel:'支付宝',note:'订单充值',createdAt:'2026-07-12T09:12:00+08:00'}
    ],
    dailyExpenses:[{id:'e1',date:'2026-07-24',category:'场地与设备',amount:260,payee:'电竞空间',operator:'施总',note:'网络与设备维护'},{id:'e2',date:'2026-07-24',category:'运营推广',amount:180,payee:'内容投放',operator:'施总',note:'社群活动'}],
    applications:[{id:'a1',name:'林深',phone:'188****7782',game:'三角洲行动',rank:'钻石',experience:'6个月陪玩经验',status:'待审核',appliedAt:'2026-07-24'},{id:'a2',name:'小满',phone:'176****8124',game:'三角洲行动',rank:'大师',experience:'擅长带新手',status:'已通过',appliedAt:'2026-07-23'}],
    suggestions:[{id:'s1',source:'客户',content:'希望增加预约提醒功能',status:'待处理',createdAt:'2026-07-24'},{id:'s2',source:'陪玩打手',content:'建议支持固定排班',status:'采纳',createdAt:'2026-07-22'}]
  }
  for(const [key,value] of Object.entries(businessDefaults))if(db[key]===undefined){db[key]=value;changed=true}
  const defaults={settings:{teamName:'三角洲行动电竞陪玩',timezone:'UTC+8',serviceHours:'09:00 - 24:00',protectionHours:24,twoFactor:false,confirmRiskyActions:true},auditLogs:[],notifications:[],conversations:[{id:'p1',name:'夜航星',type:'陪玩打手',unread:2},{id:'p2',name:'北辰',type:'陪玩打手',unread:1},{id:'team-daily',name:'今日订单协调群',type:'运营群聊',unread:5}]}
  for(const [key,value] of Object.entries(defaults))if(db[key]===undefined){db[key]=value;changed=true}
  if(changed)await writeFile(file,JSON.stringify(db,null,2),'utf8')
  return db
}
export function updateDb(mutator) {
  queue = queue.then(async () => {
    const db = await readDb(); const result = await mutator(db)
    const tmp = `${file}.tmp`; await writeFile(tmp, JSON.stringify(db, null, 2), 'utf8'); await rename(tmp, file)
    return result
  })
  return queue
}

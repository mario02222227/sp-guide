/*!
 * Source: Closure Wiki - 模组资料
 * https://closure.wiki/zh-cn/modules
 * Operators missing from that scrape are filled from the game data tables
 * (uniequip_table / battle_equip_table): trait and talent text per level,
 * attribute bonus on stats. Added by tools/fetch-operator-modules.mjs.
 * License: see NOTICE.md (Closure Wiki, non-commercial fan project; game assets belong to their rights holders).
 */
window.SP_MODULES = {
 "uniequip_002_billro": {
  "id": "uniequip_002_billro",
  "operatorId": "char_426_billro",
  "operatorName": "卡涅利安",
  "name": "风信子与匕首",
  "type": "PLX-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +200 / 攻击力 +66",
    "effect": "通常时不攻击且防御力和法术抗性更大幅度提升，技能开启时保留部分效果且攻击造成群体法术伤害"
   },
   {
    "lv": 2,
    "stats": "生命值 +230 / 攻击力 +76",
    "effect": "[生命之餐] 技能期间提高自身30%生命值上限，开启技能时立即恢复40%最大生命值；蓄力时效果翻倍"
   },
   {
    "lv": 3,
    "stats": "生命值 +260 / 攻击力 +85",
    "effect": "[生命之餐] 技能期间提高自身45%生命值上限，开启技能时立即恢复45%最大生命值；蓄力时效果翻倍"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_billro"
 },
 "uniequip_002_aglina": {
  "id": "uniequip_002_aglina",
  "operatorId": "char_291_aglina",
  "operatorName": "安洁莉娜",
  "name": "重力校准模块",
  "type": "DEC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +90 / 攻击力 +35",
    "effect": "攻击造成法术伤害，并对敌人造成较长的停顿"
   },
   {
    "lv": 2,
    "stats": "生命值 +110 / 攻击力 +45",
    "effect": "[兼职工作] 技能未开启时，全场友方单位每秒回复30点生命"
   },
   {
    "lv": 3,
    "stats": "生命值 +120 / 攻击力 +50",
    "effect": "[兼职工作] 技能未开启时，全场友方单位每秒回复35点生命"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_aglina"
 },
 "uniequip_002_archet": {
  "id": "uniequip_002_archet",
  "operatorId": "archet",
  "operatorName": "空弦",
  "name": "“明天的种子”",
  "type": "MAR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +17 / 防御力 +17 / 攻击速度 +2",
    "effect": "范围内存在地面敌人时攻击速度+8"
   },
   {
    "lv": 2,
    "stats": "攻击力 +22 / 防御力 +22 / 攻击速度 +3",
    "effect": "[铁弦] 部署后立即获得5点技力与一层护盾，护盾破裂后获得7点技力"
   },
   {
    "lv": 3,
    "stats": "攻击力 +24 / 防御力 +24 / 攻击速度 +4",
    "effect": "[铁弦] 部署后立即获得9点技力与一层护盾，护盾破裂后获得7点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_archet"
 },
 "uniequip_002_blaze2": {
  "id": "uniequip_002_blaze2",
  "operatorId": "char_1040_blaze2",
  "operatorName": "烛煌",
  "name": "热切的期盼",
  "type": "PRI-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +52 / 防御力 +10",
    "effect": "对处于元素爆发期间的敌人造成的伤害提升至110%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +66 / 防御力 +20",
    "effect": "[熔点引爆] 全场有敌人灼燃损伤爆发开始时，立即对其造成相当于攻击力390%的元素伤害并回复12%最大生命，且在10秒内攻击力+5%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +82 / 防御力 +25",
    "effect": "[熔点引爆] 全场有敌人灼燃损伤爆发开始时，立即对其造成相当于攻击力420%的元素伤害并回复15%最大生命，且在10秒内攻击力+10%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_blaze2"
 },
 "uniequip_002_bldsk": {
  "id": "uniequip_002_bldsk",
  "operatorId": "bldsk",
  "operatorName": "华法琳",
  "name": "应急储备",
  "type": "PHY-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +40 / 攻击力 +30",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +65 / 攻击力 +40",
    "effect": "[血液样本回收] 攻击范围内有敌人倒下时，为自身和范围内随机一名友方单位回复2点技力，敌人为精英或领袖时技力额外回复1点"
   },
   {
    "lv": 3,
    "stats": "生命值 +80 / 攻击力 +47",
    "effect": "[血液样本回收] 攻击范围内有敌人倒下时，为自身和范围内随机一名友方单位回复2点技力，敌人为精英或领袖时技力额外回复2点"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_bldsk"
 },
 "uniequip_002_blemsh": {
  "id": "uniequip_002_blemsh",
  "operatorId": "char_423_blemsh",
  "operatorName": "瑕光",
  "name": "工匠团的回响",
  "type": "GUA-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +35 / 防御力 +35",
    "effect": "受到的伤害减少15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +210 / 攻击力 +43 / 防御力 +43",
    "effect": "[剑盾骑士] 在场时所有受击回复的技能在干员攻击时也回复1点技力，其他卡西米尔干员部署时自身获得2点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +270 / 攻击力 +50 / 防御力 +50",
    "effect": "[剑盾骑士] 在场时所有受击回复的技能在干员攻击时也回复1点技力，其他卡西米尔干员部署时自身获得3点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_blemsh"
 },
 "uniequip_002_branch": {
  "id": "uniequip_002_branch",
  "operatorId": "char_4207_branch",
  "operatorName": "折桠",
  "name": "“时间的痕迹”",
  "type": "UNY-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +210 / 防御力 +35",
    "effect": "受到来自自身阻挡单位的伤害降低15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +300 / 防御力 +53",
    "effect": "[简易包扎] 技能期间防御力+15%；技能结束时恢复自身60%最大生命值"
   },
   {
    "lv": 3,
    "stats": "生命值 +385 / 防御力 +68",
    "effect": "[简易包扎] 技能期间防御力+18%；技能结束时恢复自身70%最大生命值"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_branch"
 },
 "uniequip_002_blkkgt": {
  "id": "uniequip_002_blkkgt",
  "operatorId": "degen",
  "operatorName": "锏",
  "name": "“过往的注脚”",
  "type": "SWO-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击力 +35 / 防御力 +35",
    "effect": "技能造成的伤害提升10%"
   },
   {
    "lv": 2,
    "stats": "生命值 +100 / 攻击力 +44 / 防御力 +44",
    "effect": "[“天生的武者”] 造成伤害时有10%的几率攻击力提升至165%，并使目标战栗5秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +120 / 攻击力 +50 / 防御力 +50",
    "effect": "[“天生的武者”] 造成伤害时有10%的几率攻击力提升至170%，并使目标战栗5秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_blkkgt"
 },
 "uniequip_002_agoat2": {
  "id": "uniequip_002_agoat2",
  "operatorId": "char_1016_agoat2",
  "operatorName": "纯烬艾雅法拉",
  "name": "想要留住的声音",
  "type": "WDM-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +110 / 攻击力 +25",
    "effect": "恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）"
   },
   {
    "lv": 2,
    "stats": "生命值 +125 / 攻击力 +36",
    "effect": "[火山灰疗愈] 攻击范围内的友方单位生命上限+6%，且受到的元素损伤降低14%"
   },
   {
    "lv": 3,
    "stats": "生命值 +140 / 攻击力 +44",
    "effect": "[火山灰疗愈] 攻击范围内的友方单位生命上限+8%，且受到的元素损伤降低14%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_agoat2"
 },
 "uniequip_002_bubble": {
  "id": "uniequip_002_bubble",
  "operatorId": "char_381_bubble",
  "operatorName": "泡泡",
  "name": "泡泡闪光必杀剑",
  "type": "PRO-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +180 / 防御力 +50",
    "effect": "阻挡敌人时防御力+20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +220 / 防御力 +60",
    "effect": "[尖刺盾] 敌人攻击泡泡后，攻击力下降10%，持续5秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +250 / 防御力 +65",
    "effect": "[尖刺盾] 敌人攻击泡泡后，攻击力下降12%，持续5秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_bubble"
 },
 "uniequip_002_cathy": {
  "id": "uniequip_002_cathy",
  "operatorId": "char_4162_cathy",
  "operatorName": "凯瑟琳",
  "name": "闲暇时分",
  "type": "CRA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +20 / 防御力 +20 / 部署费用 -2 / max_deck_stack_cnt +1",
    "effect": "<支援装置>的持有上限+1且部署费用减少"
   },
   {
    "lv": 2,
    "stats": "生命值 +160 / 攻击力 +25 / 防御力 +25 / 部署费用 -2 / max_deck_stack_cnt +1",
    "effect": "[定向支援信号] 携带3个支援装置（最多部署2个），使一名干员获得相当于凯瑟琳生命上限25%的屏障（若目标最近5秒内未受攻击，则每秒补充相当于凯瑟琳生命上限6%的屏障，不超过初始上限），装置效果不叠加"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +30 / 防御力 +30 / 部署费用 -2 / max_deck_stack_cnt +1",
    "effect": "[定向支援信号] 携带3个支援装置（最多部署2个），使一名干员获得相当于凯瑟琳生命上限28%的屏障（若目标最近5秒内未受攻击，则每秒补充相当于凯瑟琳生命上限6%的屏障，不超过初始上限），装置效果不叠加"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_cathy"
 },
 "uniequip_002_demkni": {
  "id": "uniequip_002_demkni",
  "operatorId": "char_202_demkni",
  "operatorName": "塞雷娅",
  "name": "闲置的拳击手套",
  "type": "GUA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +50",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +250 / 攻击力 +60",
    "effect": "[精神回复] 每次回复友方单位生命值时额外回复该单位2点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +350 / 攻击力 +70",
    "effect": "[精神回复] 每次回复友方单位生命值时额外回复该单位2点技力，【莱茵生命】干员单位回复3点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_demkni"
 },
 "uniequip_002_cetsyr": {
  "id": "uniequip_002_cetsyr",
  "operatorId": "cetsyr",
  "operatorName": "魔王",
  "name": "故事的结局",
  "type": "BAR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +180 / 攻击力 +20",
    "effect": "攻击范围内存在2名及以上其他干员时，攻击力+8%（不受技能影响）"
   },
   {
    "lv": 2,
    "stats": "生命值 +238 / 攻击力 +24",
    "effect": "[过往尘埃] 魔王周围持续围绕3枚“微尘”，“微尘”碰撞友方干员时，消失并使该干员受到魔王特性效果提升至1.6倍，持续6秒，消失的“微尘”在6秒后重生，干员受到“微尘”效果影响时立刻恢复相当于魔王20%攻击力的生命值"
   },
   {
    "lv": 3,
    "stats": "生命值 +280 / 攻击力 +27",
    "effect": "[过往尘埃] 魔王周围持续围绕3枚“微尘”，“微尘”碰撞友方干员时，消失并使该干员受到魔王特性效果提升至1.6倍，持续6秒，消失的“微尘”在6秒后重生，干员受到“微尘”效果影响时立刻恢复相当于魔王30%攻击力的生命值"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_cetsyr"
 },
 "uniequip_002_dusk": {
  "id": "uniequip_002_dusk",
  "operatorId": "char_2015_dusk",
  "operatorName": "夕",
  "name": "无题长卷",
  "type": "SPC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +55",
    "effect": "攻击范围扩大"
   },
   {
    "lv": 2,
    "stats": "生命值 +165 / 攻击力 +68",
    "effect": "[化境] 夕与\"小自在\"击杀一名敌人时，夕获得2%攻击力，最多可叠加20层"
   },
   {
    "lv": 3,
    "stats": "生命值 +190 / 攻击力 +80",
    "effect": "[化境] 夕与\"小自在\"击杀一名敌人时，夕获得2%攻击力，最多可叠加21层"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_dusk"
 },
 "uniequip_002_etlchi": {
  "id": "uniequip_002_etlchi",
  "operatorId": "char_4010_etlchi",
  "operatorName": "隐德来希",
  "name": "易枯萎的航船",
  "type": "REA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +50 / 防御力 +20",
    "effect": "无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数"
   },
   {
    "lv": 2,
    "stats": "攻击力 +60 / 防御力 +38",
    "effect": "[重盈] 生命值低于25%时，仅一次立刻回复70%最大生命值，且自身之后受到的物理伤害降低15%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +70 / 防御力 +50",
    "effect": "[重盈] 生命值低于25%时，仅一次立刻回复85%最大生命值，且自身之后受到的物理伤害降低20%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_etlchi"
 },
 "uniequip_002_estell": {
  "id": "uniequip_002_estell",
  "operatorId": "char_127_estell",
  "operatorName": "艾丝黛尔",
  "name": "荒野地的饯别礼",
  "type": "CEN-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +70 / 攻击力 +32",
    "effect": "生命值高于50%时受到的物理伤害降低20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +100 / 攻击力 +43",
    "effect": "[自愈能力] 周围8格内有敌人倒下时，恢复自身最大生命值14%的生命"
   },
   {
    "lv": 3,
    "stats": "生命值 +120 / 攻击力 +52",
    "effect": "[自愈能力] 周围8格内有敌人倒下时，恢复自身最大生命值16%的生命"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_estell"
 },
 "uniequip_002_f12yin": {
  "id": "uniequip_002_f12yin",
  "operatorId": "char_264_f12yin",
  "operatorName": "山",
  "name": "“自由的代价”",
  "type": "FGT-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +35 / 防御力 +15",
    "effect": "能够阻挡一个敌人，生命值高于50%时攻击速度+10"
   },
   {
    "lv": 2,
    "stats": "生命值 +175 / 攻击力 +50 / 防御力 +20",
    "effect": "[巨力重拳] 攻击时有23%的几率攻击力提升至165%，并在3秒内使目标攻击力降低15%（不可叠加）"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +60 / 防御力 +20",
    "effect": "[巨力重拳] 攻击时有25%的几率攻击力提升至170%，并在3秒内使目标攻击力降低15%（不可叠加）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_f12yin"
 },
 "uniequip_002_ghost2": {
  "id": "uniequip_002_ghost2",
  "operatorId": "char_1023_ghost2",
  "operatorName": "归溟幽灵鲨",
  "name": "“唱片”收藏箱",
  "type": "PUM-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +200 / 攻击力 +50",
    "effect": "受到致命伤时不撤退，切换成<替身>作战（替身阻挡数为0但攻击力提升），持续20秒后自身再次替换<替身>"
   },
   {
    "lv": 2,
    "stats": "生命值 +230 / 攻击力 +69 / 防御力 +20",
    "effect": "[拥抱自我] <替身>使周围敌人移动速度-50%且每秒造成相当于60%攻击力的法术伤害，替换时自身额外获得8点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +250 / 攻击力 +83 / 防御力 +30",
    "effect": "[拥抱自我] <替身>使周围敌人移动速度-60%且每秒造成相当于80%攻击力的法术伤害，替换时自身额外获得15点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_ghost2"
 },
 "uniequip_002_ghost": {
  "id": "uniequip_002_ghost",
  "operatorId": "char_143_ghost",
  "operatorName": "幽灵鲨",
  "name": "幽明烛光",
  "type": "CEN-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +34 / 防御力 +30",
    "effect": "同时攻击阻挡的所有敌人，攻击被阻挡的敌人攻击力提升至110%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +52 / 防御力 +42",
    "effect": "[溶于血的经验] 在场时，所有【深海猎人】干员造成的伤害提升3%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 防御力 +48",
    "effect": "[溶于血的经验] 在场时，所有【深海猎人】干员造成的伤害提升5%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_ghost"
 },
 "uniequip_002_fartth": {
  "id": "uniequip_002_fartth",
  "operatorId": "char_430_fartth",
  "operatorName": "远牙",
  "name": "首战支援套组",
  "type": "DEA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +70 / 攻击速度 +5",
    "effect": "攻击越远的敌人造成的伤害越高（最高提升15%）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +85 / 攻击速度 +6",
    "effect": "[凝神] 最近8秒内未受伤害时，攻击力+20%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +100 / 攻击速度 +7",
    "effect": "[凝神] 最近6秒内未受伤害时，攻击力+22%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_fartth"
 },
 "uniequip_002_flamtl": {
  "id": "uniequip_002_flamtl",
  "operatorId": "char_420_flamtl",
  "operatorName": "焰尾",
  "name": "红松的起点",
  "type": "SOL-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +175 / 攻击力 +35",
    "effect": "首次部署时部署费用-4"
   },
   {
    "lv": 2,
    "stats": "生命值 +240 / 攻击力 +40",
    "effect": "[前锋剑术] 触发闪避时，下次攻击攻击力提升至115％并变为二连击，且攻击所有阻挡的敌人"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +45",
    "effect": "[前锋剑术] 触发闪避时，下次攻击攻击力提升至120％并变为二连击，且攻击所有阻挡的敌人"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_flamtl"
 },
 "uniequip_002_glady": {
  "id": "uniequip_002_glady",
  "operatorId": "char_474_glady",
  "operatorName": "歌蕾蒂娅",
  "name": "执政官手镜",
  "type": "HOK-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +110 / 攻击力 +45",
    "effect": "拖拽期间敌人受到正比于距离的法术伤害"
   },
   {
    "lv": 2,
    "stats": "生命值 +170 / 攻击力 +59",
    "effect": "[阿戈尔的波涛] 在场时，所有【深海猎人】干员每秒回复3%最大生命值且受到敌人的物理与法术伤害降低28%"
   },
   {
    "lv": 3,
    "stats": "生命值 +210 / 攻击力 +70",
    "effect": "[阿戈尔的波涛] 在场时，所有【深海猎人】干员每秒回复3.5%最大生命值且受到敌人的物理与法术伤害降低30%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_glady"
 },
 "uniequip_002_gnosis": {
  "id": "uniequip_002_gnosis",
  "operatorId": "gnosis",
  "operatorName": "灵知",
  "name": "“誓言”",
  "type": "UMD-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +105 / 攻击力 +15 / 防御力 +15",
    "effect": "并对目标造成10％虚弱效果，持续2秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +125 / 攻击力 +20 / 防御力 +20",
    "effect": "[坚冰] 攻击造成1秒寒冷；范围内寒冷的敌人受到28%的脆弱，范围内冻结的敌人脆弱效果提升至2倍"
   },
   {
    "lv": 3,
    "stats": "生命值 +145 / 攻击力 +25 / 防御力 +30",
    "effect": "[坚冰] 攻击造成1秒寒冷；范围内寒冷的敌人受到30%的脆弱，范围内冻结的敌人脆弱效果提升至2倍"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_gnosis"
 },
 "uniequip_002_gravel": {
  "id": "uniequip_002_gravel",
  "operatorId": "char_237_gravel",
  "operatorName": "砾",
  "name": "隐秘行动工具包",
  "type": "EXE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 防御力 +40",
    "effect": "撤退时返还大量该次部署费用"
   },
   {
    "lv": 2,
    "stats": "生命值 +120 / 防御力 +50",
    "effect": "[战场附庸] 部署时，使正在再部署的【卡西米尔】阵营干员缩短3秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +135 / 防御力 +60",
    "effect": "[战场附庸] 部署时，使正在再部署的【卡西米尔】阵营干员缩短5秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_gravel"
 },
 "uniequip_002_halo2": {
  "id": "uniequip_002_halo2",
  "operatorId": "char_1047_halo2",
  "operatorName": "溯光星源",
  "name": "探索者的收藏",
  "type": "DEC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +85 / 攻击力 +35",
    "effect": "攻击造成法术伤害，并对敌人造成较长的停顿"
   },
   {
    "lv": 2,
    "stats": "生命值 +105 / 攻击力 +45",
    "effect": "[数据建模] 对敌人造成停顿效果时，使自身的攻击速度+1，最多叠加23次"
   },
   {
    "lv": 3,
    "stats": "生命值 +115 / 攻击力 +50",
    "effect": "[数据建模] 对敌人造成停顿效果时，使自身的攻击速度+1，最多叠加25次；叠满后使自身攻击力+12%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_halo2"
 },
 "uniequip_002_indigo": {
  "id": "uniequip_002_indigo",
  "operatorId": "char_469_indigo",
  "operatorName": "深靛",
  "name": "法杖保养套装",
  "type": "MSC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +45 / 攻击速度 +3",
    "effect": "攻击造成法术伤害，在找不到攻击目标时可以将攻击能量储存起来之后一齐发射（最多4个）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +59 / 攻击速度 +4",
    "effect": "[柔光缚目] 攻击时有23%的几率使目标束缚4秒，不以束缚状态的敌人为攻击目标"
   },
   {
    "lv": 3,
    "stats": "攻击力 +70 / 攻击速度 +4",
    "effect": "[柔光缚目] 攻击时有25%的几率使目标束缚4秒，不以束缚状态的敌人为攻击目标"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_indigo"
 },
 "uniequip_002_harold": {
  "id": "uniequip_002_harold",
  "operatorId": "harold",
  "operatorName": "哈洛德",
  "name": "腿部护理套装",
  "type": "WDM-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +70 / 攻击力 +20",
    "effect": "恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）"
   },
   {
    "lv": 2,
    "stats": "生命值 +80 / 攻击力 +27",
    "effect": "[我即军营] 攻击范围内元素损伤累计超过一半的目标受到的元素损伤降低20%"
   },
   {
    "lv": 3,
    "stats": "生命值 +90 / 攻击力 +32",
    "effect": "[我即军营] 攻击范围内元素损伤累计超过一半的目标受到的元素损伤降低23%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_harold"
 },
 "uniequip_002_kazema": {
  "id": "uniequip_002_kazema",
  "operatorId": "char_4016_kazema",
  "operatorName": "风丸",
  "name": "旧物",
  "type": "PUM-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +45 / 防御力 +25",
    "effect": "受到致命伤时不撤退，切换成<替身>作战（替身阻挡数为0但攻击力提升），持续20秒后自身再次替换<替身>"
   },
   {
    "lv": 2,
    "stats": "攻击力 +55 / 防御力 +35",
    "effect": "[折纸生花] <替身>出现时对其周围8格内所有敌方单位造成相当于其攻击力280%的法术伤害"
   },
   {
    "lv": 3,
    "stats": "攻击力 +65 / 防御力 +40",
    "effect": "[折纸生花] <替身>出现时对其周围8格内所有敌方单位造成相当于其攻击力285%的法术伤害"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_kazema"
 },
 "uniequip_002_kjera": {
  "id": "uniequip_002_kjera",
  "operatorId": "kjera",
  "operatorName": "耶拉",
  "name": "以雪为线",
  "type": "FUN-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +65 / 攻击力 +18",
    "effect": "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（最高造成干员120%攻击力的伤害）"
   },
   {
    "lv": 2,
    "stats": "生命值 +90 / 攻击力 +23",
    "effect": "[低眉] 攻击力+15%，攻击范围内存在2格以上的地面地形时，改为攻击力+21%"
   },
   {
    "lv": 3,
    "stats": "生命值 +102 / 攻击力 +28",
    "effect": "[低眉] 攻击力+18%，攻击范围内存在2格以上的地面地形时，改为攻击力+24%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_kjera"
 },
 "uniequip_002_lemuen": {
  "id": "uniequip_002_lemuen",
  "operatorId": "char_4193_lemuen",
  "operatorName": "蕾缪安",
  "name": "“弹匣与花窗”",
  "type": "DEA-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击力 +80",
    "effect": "攻击的敌人未被击倒时自身额外获得1点技力"
   },
   {
    "lv": 2,
    "stats": "生命值 +100 / 攻击力 +100",
    "effect": "[逃犯引渡手续] 在场20秒后，攻击力+15%，自身弹药类技能弹药上限+2"
   },
   {
    "lv": 3,
    "stats": "生命值 +120 / 攻击力 +120",
    "effect": "[逃犯引渡手续] 在场15秒后，攻击力+18%，自身弹药类技能弹药上限+2，其他拉特兰干员弹药类技能弹药上限+1"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_lemuen"
 },
 "uniequip_002_malist": {
  "id": "uniequip_002_malist",
  "operatorId": "char_4054_malist",
  "operatorName": "至简",
  "name": "“新家园”",
  "type": "FUN-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +60 / 攻击力 +20",
    "effect": "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（最高造成干员120%攻击力的伤害）"
   },
   {
    "lv": 2,
    "stats": "生命值 +85 / 攻击力 +25",
    "effect": "[忽有所悟] 攻击时，30％几率当次攻击的攻击力提升至155％"
   },
   {
    "lv": 3,
    "stats": "生命值 +100 / 攻击力 +30",
    "effect": "[忽有所悟] 攻击时，30％几率当次攻击的攻击力提升至160％"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_malist"
 },
 "uniequip_002_mizuki": {
  "id": "uniequip_002_mizuki",
  "operatorId": "char_437_mizuki",
  "operatorName": "水月",
  "name": "使者之约",
  "type": "AMB-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +60",
    "effect": "攻击范围内所有敌人移动速度-20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +75",
    "effect": "[创伤性癔症] 攻击时对攻击目标中生命值最少的2名敌人额外造成相当于攻击力55%的法术伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +220 / 攻击力 +90",
    "effect": "[创伤性癔症] 攻击时对攻击目标中生命值最少的2名敌人额外造成相当于攻击力60%的法术伤害"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_mizuki"
 },
 "uniequip_002_lumen": {
  "id": "uniequip_002_lumen",
  "operatorId": "char_4042_lumen",
  "operatorName": "流明",
  "name": "纯铜单筒望远镜",
  "type": "WAH-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +30",
    "effect": "自身获得抵抗且更不容易受到敌人的攻击"
   },
   {
    "lv": 2,
    "stats": "生命值 +140 / 攻击力 +40",
    "effect": "[凡人之愿] 治疗的目标获得5秒抵抗，若目标生命值高于75%则改为7秒抵抗"
   },
   {
    "lv": 3,
    "stats": "生命值 +160 / 攻击力 +45",
    "effect": "[凡人之愿] 治疗的目标获得5秒抵抗，若目标生命值高于75%则改为8秒抵抗"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_lumen"
 },
 "uniequip_002_lisa": {
  "id": "uniequip_002_lisa",
  "operatorId": "lisa",
  "operatorName": "铃兰",
  "name": "怀中御守",
  "type": "DEC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击速度 +4",
    "effect": "攻击范围内存在敌人时技力自然恢复速度+0.2/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +140 / 攻击速度 +5",
    "effect": "[技力光环·辅助] 在场时所有【辅助】干员的技力自然回复速度+0.4/秒（同类效果取最高），攻击力+6%"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 攻击速度 +6",
    "effect": "[技力光环·辅助] 在场时所有【辅助】干员的技力自然回复速度+0.4/秒（同类效果取最高），攻击力+9%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_lisa"
 },
 "uniequip_002_mlynar": {
  "id": "uniequip_002_mlynar",
  "operatorId": "char_4064_mlynar",
  "operatorName": "玛恩纳",
  "name": "“鞘中人”",
  "type": "LIB-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +225 / 攻击力 +18 / 攻击速度 +5",
    "effect": "部署后获得+100%加成"
   },
   {
    "lv": 2,
    "stats": "生命值 +270 / 攻击力 +27 / 攻击速度 +6",
    "effect": "[游侠] 攻击敌人时攻击力提升至115%。周围存在3名及以上敌人时攻击力提升至120%且受到的伤害减少20%"
   },
   {
    "lv": 3,
    "stats": "生命值 +360 / 攻击力 +35 / 攻击速度 +7",
    "effect": "[游侠] 攻击敌人时攻击力提升至120%。周围存在3名及以上敌人时攻击力提升至125%且受到的伤害减少25%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_mlynar"
 },
 "uniequip_002_mlyss": {
  "id": "uniequip_002_mlyss",
  "operatorId": "char_249_mlyss",
  "operatorName": "缪尔赛思",
  "name": "梳妆流形",
  "type": "TAC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +15 / 防御力 +20",
    "effect": "可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +20 / 防御力 +25",
    "effect": "[净水即生命] 可召唤流形来复制待部署干员的大部分属性（生命上限、攻击、防御、法抗、阻挡数、攻击间隔、攻击范围、伤害类型、根据近/远程位获得特殊特性）协助作战，首次部署后立即获得5点技力，其被击败后会在25秒后自动刷新"
   },
   {
    "lv": 3,
    "stats": "生命值 +190 / 攻击力 +25 / 防御力 +30",
    "effect": "[净水即生命] 可召唤流形来复制待部署干员的全部属性（生命上限、攻击、防御、法抗、阻挡数、攻击间隔、攻击范围、伤害类型、根据近/远程位获得特殊特性）协助作战，首次部署后立即获得5点技力，其被击败后会在25秒后自动刷新"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_mlyss"
 },
 "uniequip_002_nymph": {
  "id": "uniequip_002_nymph",
  "operatorId": "char_4146_nymph",
  "operatorName": "妮芙",
  "name": "心声",
  "type": "PRI-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +50",
    "effect": "对处于元素爆发期间的敌人造成的伤害提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +125 / 攻击力 +65",
    "effect": "[窥心钥] 全场有敌人凋亡损伤爆发时，攻击力+2%，最多可叠加10层，叠至10层后，攻击速度+7"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +80",
    "effect": "[窥心钥] 全场有敌人凋亡损伤爆发时，攻击力+3%，最多可叠加10层，叠至10层后，攻击速度+12"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_nymph"
 },
 "uniequip_002_nearl2": {
  "id": "uniequip_002_nearl2",
  "operatorId": "char_1014_nearl2",
  "operatorName": "耀骑士临光",
  "name": "耀阳锋刃",
  "type": "DRE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +230 / 攻击力 +70",
    "effect": "攻击被阻挡的敌人时攻击力提升至115%"
   },
   {
    "lv": 2,
    "stats": "生命值 +290 / 攻击力 +95",
    "effect": "[破晓] 攻击无视敌人25%的防御力"
   },
   {
    "lv": 3,
    "stats": "生命值 +330 / 攻击力 +105",
    "effect": "[破晓] 攻击无视敌人28%的防御力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_nearl2"
 },
 "uniequip_002_pepe": {
  "id": "uniequip_002_pepe",
  "operatorId": "char_4058_pepe",
  "operatorName": "佩佩",
  "name": "晴雨",
  "type": "HAM-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +200 / 攻击力 +87",
    "effect": "溅射范围内有大于或等于3个敌人时，使当次攻击力提升至115%"
   },
   {
    "lv": 2,
    "stats": "生命值 +250 / 攻击力 +102",
    "effect": "[往昔传承] 技能期间每击倒1名敌人，技能结束时获得2点技力，至多回复14点"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +113",
    "effect": "[往昔传承] 技能期间每击倒1名敌人，技能结束时获得2点技力，至多回复17点"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_pepe"
 },
 "uniequip_002_podego": {
  "id": "uniequip_002_podego",
  "operatorId": "char_258_podego",
  "operatorName": "波登可",
  "name": "“不谢的苗圃”",
  "type": "DEC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +70 / 攻击力 +25",
    "effect": "攻击范围内存在敌人时技力自然恢复速度+0.2/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +90 / 攻击力 +35",
    "effect": "[园丁] 在场时，所有【辅助】干员攻击力+9%，攻击速度+3"
   },
   {
    "lv": 3,
    "stats": "生命值 +110 / 攻击力 +40",
    "effect": "[园丁] 在场时，所有【辅助】干员攻击力+9%，攻击速度+5"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_podego"
 },
 "uniequip_002_pasngr": {
  "id": "uniequip_002_pasngr",
  "operatorId": "char_472_pasngr",
  "operatorName": "异客",
  "name": "电磁调节器",
  "type": "CHA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +65 / 攻击速度 +5",
    "effect": "攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害降低10%并造成一定时间停顿"
   },
   {
    "lv": 2,
    "stats": "攻击力 +80 / 攻击速度 +5",
    "effect": "[孤卒] 当周围4格没有敌人时，攻击力+8%，技力自然回复速度+0.15/秒"
   },
   {
    "lv": 3,
    "stats": "攻击力 +90 / 攻击速度 +5",
    "effect": "[孤卒] 当周围4格没有敌人时，攻击力+8%，技力自然回复速度+0.25/秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_pasngr"
 },
 "uniequip_002_papyrs": {
  "id": "uniequip_002_papyrs",
  "operatorId": "char_4139_papyrs",
  "operatorName": "莎草",
  "name": "小小的种子",
  "type": "XAH-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +38 / 防御力 +23",
    "effect": "恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +50 / 防御力 +28",
    "effect": "[博览古卷] 治疗会为目标干员附加相当于自身23%攻击力的屏障，持续8秒"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 防御力 +33",
    "effect": "[博览古卷] 治疗会为目标干员附加相当于自身27%攻击力的屏障，持续10秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_papyrs"
 },
 "uniequip_002_qiubai": {
  "id": "uniequip_002_qiubai",
  "operatorId": "char_4082_qiubai",
  "operatorName": "仇白",
  "name": "雪浸过的斗笠",
  "type": "LOR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +35 / 防御力 +20 / 攻击速度 +5",
    "effect": "攻击附带10%攻击力的法术伤害"
   },
   {
    "lv": 2,
    "stats": "攻击力 +48 / 防御力 +35 / 攻击速度 +6",
    "effect": "[入隙] 攻击处于停顿、束缚的敌人时，额外造成相当于攻击力45%的法术伤害，目标同时处于停顿和束缚时该伤害提升至原本的1.1倍"
   },
   {
    "lv": 3,
    "stats": "攻击力 +55 / 防御力 +45 / 攻击速度 +7",
    "effect": "[入隙] 攻击处于停顿、束缚的敌人时，额外造成相当于攻击力45%的法术伤害，目标同时处于停顿和束缚时该伤害提升至原本的1.2倍"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_qiubai"
 },
 "uniequip_002_rosmon": {
  "id": "uniequip_002_rosmon",
  "operatorId": "char_391_rosmon",
  "operatorName": "迷迭香",
  "name": "“记事”",
  "type": "BOM-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +175 / 攻击力 +55",
    "effect": "攻击对小范围的地面敌人造成三次物理伤害（后两次为余震，伤害降低至攻击力的50％）"
   },
   {
    "lv": 2,
    "stats": "生命值 +250 / 攻击力 +65",
    "effect": "[歼灭战装备] 攻击无视目标190防御力"
   },
   {
    "lv": 3,
    "stats": "生命值 +275 / 攻击力 +75",
    "effect": "[歼灭战装备] 攻击无视目标220防御力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_rosmon"
 },
 "uniequip_002_sbell2": {
  "id": "uniequip_002_sbell2",
  "operatorId": "sbell2",
  "operatorName": "圣聆初雪",
  "name": "千分之一的心",
  "type": "PLX-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +50 / 防御力 +20",
    "effect": "范围内敌人越多造成的伤害越高（最高提升15%）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +62 / 防御力 +30",
    "effect": "[无垠的雪景] 攻击范围内的地面每隔5秒产生一层积雪，地面敌人经过时立即受到相当于攻击力90%的法术伤害，每层积雪使经过的所有敌人移动速度下降12%，最多叠加5层（首个敌人离开该地块时积雪消失）"
   },
   {
    "lv": 3,
    "stats": "攻击力 +75 / 防御力 +38",
    "effect": "[无垠的雪景] 攻击范围内的地面每隔5秒产生一层积雪，地面敌人经过时立即受到相当于攻击力100%的法术伤害，每层积雪使经过的所有敌人移动速度下降12%，最多叠加5层（首个敌人离开该地块时积雪消失），部署后立刻使攻击范围内的地面产生一层积雪"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_sbell2"
 },
 "uniequip_002_siege2": {
  "id": "uniequip_002_siege2",
  "operatorId": "char_1019_siege2",
  "operatorName": "维娜·维多利亚",
  "name": "城主的冒险",
  "type": "AFT-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +260 / 攻击力 +28",
    "effect": "未阻挡敌人时攻击速度+8"
   },
   {
    "lv": 2,
    "stats": "生命值 +360 / 攻击力 +45",
    "effect": "[诸王的叹息] 自身与周围8格友方单位受到的物理伤害减少24%，且此范围内每个友方单位使维娜攻击力+6%"
   },
   {
    "lv": 3,
    "stats": "生命值 +440 / 攻击力 +56",
    "effect": "[诸王的叹息] 自身与周围8格友方单位受到的物理伤害减少26%，且此范围内每个友方单位使维娜攻击力+7%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_siege2"
 },
 "uniequip_002_skadi": {
  "id": "uniequip_002_skadi",
  "operatorId": "char_263_skadi",
  "operatorName": "斯卡蒂",
  "name": "潮湿的剑袋",
  "type": "DRE-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +300 / 攻击力 +55",
    "effect": "被击倒时不撤退且回复所有生命但生命上限-60%，攻击速度+30（单次部署只触发1次）"
   },
   {
    "lv": 2,
    "stats": "生命值 +400 / 攻击力 +75",
    "effect": "[深海掠食者] 编入队伍时，所有【深海猎人】干员的攻击力+18%，生命值+10%"
   },
   {
    "lv": 3,
    "stats": "生命值 +450 / 攻击力 +85",
    "effect": "[深海掠食者] 编入队伍时，所有【深海猎人】干员的攻击力+22%，生命值+20%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_skadi"
 },
 "uniequip_002_skadi2": {
  "id": "uniequip_002_skadi2",
  "operatorId": "char_1012_skadi2",
  "operatorName": "浊心斯卡蒂",
  "name": "蜕化的残迹",
  "type": "BAR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +84 / 攻击力 +26 / 防御力 +12",
    "effect": "攻击范围内存在2名及以上其他干员时，攻击力+8%（不受技能影响）"
   },
   {
    "lv": 2,
    "stats": "生命值 +110 / 攻击力 +32 / 防御力 +15 / 再部署 -3",
    "effect": "[远古血亲] 可以使用一个持续28秒的海嗣，海嗣的攻击范围视为自身攻击范围的延伸，海嗣的再部署时间-3秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +130 / 攻击力 +35 / 防御力 +17 / 再部署 -5",
    "effect": "[远古血亲] 可以使用一个持续30秒的海嗣，海嗣的攻击范围视为自身攻击范围的延伸，海嗣的再部署时间-5秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_skadi2"
 },
 "uniequip_002_slbell": {
  "id": "uniequip_002_slbell",
  "operatorId": "pramanix",
  "operatorName": "初雪",
  "name": "“续针”",
  "type": "UMD-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击速度 +4",
    "effect": "并对目标造成10％虚弱效果，持续2秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +140 / 攻击速度 +6",
    "effect": "[双响] 攻击时同时攻击两个目标，攻击有20%概率造成1秒寒冷"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 攻击速度 +8",
    "effect": "[双响] 攻击时同时攻击两个目标，攻击有25%概率造成1秒寒冷"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_slbell"
 },
 "uniequip_002_snakek": {
  "id": "uniequip_002_snakek",
  "operatorId": "char_150_snakek",
  "operatorName": "蛇屠箱",
  "name": "超强棒球套装",
  "type": "PRO-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +130 / 防御力 +60",
    "effect": "阻挡敌人时防御力+20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +150 / 防御力 +70",
    "effect": "[防御专精] 防御力+15%"
   },
   {
    "lv": 3,
    "stats": "生命值 +170 / 防御力 +80",
    "effect": "[防御专精] 防御力+18%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_snakek"
 },
 "uniequip_002_sntlla": {
  "id": "uniequip_002_sntlla",
  "operatorId": "char_341_sntlla",
  "operatorName": "寒檀",
  "name": "“冰焰”",
  "type": "SPC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "部署费用 -8 / 生命值 +80 / 攻击力 +40",
    "effect": "部署费用减少"
   },
   {
    "lv": 2,
    "stats": "部署费用 -8 / 生命值 +125 / 攻击力 +60",
    "effect": "[生于冰寒] 在战场停留15秒后，攻击力+18%且获得抵抗"
   },
   {
    "lv": 3,
    "stats": "部署费用 -8 / 生命值 +155 / 攻击力 +70",
    "effect": "[生于冰寒] 在战场停留15秒后，攻击力+20%且获得抵抗"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_sntlla"
 },
 "uniequip_002_snhunt": {
  "id": "uniequip_002_snhunt",
  "operatorId": "snhunt",
  "operatorName": "雪猎",
  "name": "过去的狩猎",
  "type": "HUN-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +140 / 攻击力 +50",
    "effect": "子弹数量为空时下次装填额外加装1发子弹"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +65",
    "effect": "[裂云一击] 开启技能时，派出裂云兽进行攻击，造成相当于攻击力195%的物理伤害和3秒寒冷"
   },
   {
    "lv": 3,
    "stats": "生命值 +210 / 攻击力 +75",
    "effect": "[裂云一击] 开启技能时，派出裂云兽进行攻击，造成相当于攻击力205%的物理伤害和3秒寒冷"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_snhunt"
 },
 "uniequip_002_svash2": {
  "id": "uniequip_002_svash2",
  "operatorId": "svash2",
  "operatorName": "凛御银灰",
  "name": "邀约",
  "type": "CSR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +190 / 攻击力 +40",
    "effect": "首次部署时，待部署区最左侧的干员部署费用-4"
   },
   {
    "lv": 2,
    "stats": "生命值 +210 / 攻击力 +50",
    "effect": "[开放性开局] 在场时向待部署区中加入“风雪之眼”，且使待部署区按照部署费用排列；位于“风雪之眼”左侧的干员与自身初始技力+4，攻击力+7%，下次再部署时间-25%"
   },
   {
    "lv": 3,
    "stats": "生命值 +230 / 攻击力 +65",
    "effect": "[开放性开局] 在场时向待部署区中加入“风雪之眼”，且使待部署区按照部署费用排列；位于“风雪之眼”左侧的干员与自身初始技力+4，攻击力+10%，下次再部署时间-25%，且撤退后部署费用的增加上限减少25%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_svash2"
 },
 "uniequip_002_surtr": {
  "id": "uniequip_002_surtr",
  "operatorId": "char_350_surtr",
  "operatorName": "史尔特尔",
  "name": "萨米的不灭心脏碎片",
  "type": "AFT-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +30 / 法术抗性 +5",
    "effect": "未阻挡敌人时攻击速度+8"
   },
   {
    "lv": 2,
    "stats": "攻击力 +48 / 法术抗性 +5",
    "effect": "[熔火] 无视攻击目标24法术抗性"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 法术抗性 +5",
    "effect": "[熔火] 无视攻击目标26法术抗性"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_surtr"
 },
 "uniequip_002_thorn2": {
  "id": "uniequip_002_thorn2",
  "operatorId": "char_1039_thorn2",
  "operatorName": "引星棘刺",
  "name": "三面的金币",
  "type": "ALC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击力 +30",
    "effect": "场上存在炼金单元时，技力自然恢复速度+0.1/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +100 / 攻击力 +40",
    "effect": "[心相] 攻击力+10%，攻击范围内存在其他干员时，自身投掷的炼金单元持续时间延长4秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +120 / 攻击力 +50",
    "effect": "[心相] 攻击力+15%，攻击范围内存在其他干员时，自身投掷的炼金单元持续时间延长4秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_thorn2"
 },
 "uniequip_002_tinman": {
  "id": "uniequip_002_tinman",
  "operatorId": "char_4151_tinman",
  "operatorName": "锡人",
  "name": "“颅相学”",
  "type": "ALC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击力 +20",
    "effect": "场上存在炼金单元时，技力自然恢复速度+0.1/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +90 / 攻击力 +30",
    "effect": "[凋敝魂灵] 使自身炼金单元影响范围内地面敌人受到的持续伤害提高23%"
   },
   {
    "lv": 3,
    "stats": "生命值 +100 / 攻击力 +35",
    "effect": "[凋敝魂灵] 使自身炼金单元影响范围内地面敌人受到的持续伤害提高25%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_tinman"
 },
 "uniequip_002_udflow": {
  "id": "uniequip_002_udflow",
  "operatorId": "char_4137_udflow",
  "operatorName": "深巡",
  "name": "基于咖啡的神经活性剂",
  "type": "SPT-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +38 / 防御力 +30",
    "effect": "攻击范围内敌人的隐匿效果失效"
   },
   {
    "lv": 2,
    "stats": "攻击力 +47 / 防御力 +38",
    "effect": "[细胞活性抑制剂] 攻击使目标在3秒内每秒受到90点法术伤害（对【海怪】敌人伤害加倍）"
   },
   {
    "lv": 3,
    "stats": "攻击力 +52 / 防御力 +43",
    "effect": "[细胞活性抑制剂] 攻击使目标在3秒内每秒受到100点法术伤害（对【海怪】敌人伤害加倍）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_udflow"
 },
 "uniequip_002_ulpia": {
  "id": "uniequip_002_ulpia",
  "operatorId": "char_4145_ulpia",
  "operatorName": "乌尔比安",
  "name": "乌尔比安的衣橱",
  "type": "CRU-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +330 / 攻击力 +84",
    "effect": "受到的治疗效果提升20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +430 / 攻击力 +107",
    "effect": "[本性的坚守] 每次受到伤害时，治疗自身120点生命值；生命值低于50%时，治疗效果提升至170点生命值"
   },
   {
    "lv": 3,
    "stats": "生命值 +510 / 攻击力 +120",
    "effect": "[本性的坚守] 每次受到伤害时，治疗自身130点生命值；生命值低于60%时，治疗效果提升至175点生命值"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_ulpia"
 },
 "uniequip_002_utage": {
  "id": "uniequip_002_utage",
  "operatorId": "char_337_utage",
  "operatorName": "宴",
  "name": "翻盖手机",
  "type": "SBL-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +45",
    "effect": "生命值低于50%时，获得25%的庇护"
   },
   {
    "lv": 2,
    "stats": "生命值 +210 / 攻击力 +55",
    "effect": "[冷血] 生命值低于50%时，攻击力+3%，防御力+3%"
   },
   {
    "lv": 3,
    "stats": "生命值 +240 / 攻击力 +60",
    "effect": "[冷血] 生命值低于50%时，攻击力+4%，防御力+4%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_utage"
 },
 "uniequip_002_vigil": {
  "id": "uniequip_002_vigil",
  "operatorId": "char_427_vigil",
  "operatorName": "伺夜",
  "name": "叙拉古式入门礼",
  "type": "TAC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +20 / 防御力 +15",
    "effect": "可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%"
   },
   {
    "lv": 2,
    "stats": "生命值 +170 / 攻击力 +25 / 防御力 +20",
    "effect": "[狼群领袖] 可以在战术点召唤由初始三只“狼影”构成的狼群协助作战，“狼影”的数量每25秒增加一只（至多3只；每只“狼影”使狼群阻挡数+1且攻击额外造成一次伤害，每次“狼影”损失时使狼群7秒内获得30%的物理闪避）"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 攻击力 +30 / 防御力 +25",
    "effect": "[狼群领袖] 可以在战术点召唤由初始三只“狼影”构成的狼群协助作战，“狼影”的数量每25秒增加一只（至多3只；每只“狼影”使狼群阻挡数+1且攻击额外造成一次伤害，每次“狼影”损失时使狼群10秒内获得50%的物理闪避）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_vigil"
 },
 "uniequip_002_vulpis": {
  "id": "uniequip_002_vulpis",
  "operatorId": "char_4026_vulpis",
  "operatorName": "忍冬",
  "name": "杀手也有假期",
  "type": "SOL-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +175 / 攻击力 +35",
    "effect": "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％"
   },
   {
    "lv": 2,
    "stats": "生命值 +240 / 攻击力 +40",
    "effect": "[追凶] 对每个敌人造成首次伤害后，10秒内忍冬对该敌人造成伤害时额外造成攻击力35%的法术伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +45",
    "effect": "[追凶] 对每个敌人造成首次伤害后，10秒内忍冬对该敌人造成伤害时额外造成攻击力40%的法术伤害"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_vulpis"
 },
 "uniequip_002_whitew": {
  "id": "uniequip_002_whitew",
  "operatorId": "char_140_whitew",
  "operatorName": "拉普兰德",
  "name": "“幼狼的牙齿”",
  "type": "LOR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +110 / 攻击力 +20 / 攻击速度 +4",
    "effect": "攻击附带10%攻击力的法术伤害"
   },
   {
    "lv": 2,
    "stats": "生命值 +150 / 攻击力 +32 / 攻击速度 +5",
    "effect": "[精神摧毁] 攻击使目标的特殊能力失效并获得4%的脆弱，持续6秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +175 / 攻击力 +40 / 攻击速度 +6",
    "effect": "[精神摧毁] 攻击使目标的特殊能力失效并获得8%的脆弱，持续6秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_whitew"
 },
 "uniequip_002_whitw2": {
  "id": "uniequip_002_whitw2",
  "operatorId": "char_1038_whitw2",
  "operatorName": "荒芜拉普兰德",
  "name": "狼时",
  "type": "FUN-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +95 / 攻击力 +20",
    "effect": "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（单元初始伤害提高，最高造成干员110%攻击力的伤害）"
   },
   {
    "lv": 2,
    "stats": "生命值 +130 / 攻击力 +29",
    "effect": "[叙拉古的荣幸] 编入队伍时所有【叙拉古】干员的初始技力+5，且首次触发技能后攻击速度+6"
   },
   {
    "lv": 3,
    "stats": "生命值 +160 / 攻击力 +33",
    "effect": "[叙拉古的荣幸] 编入队伍时所有【叙拉古】干员的初始技力+5，且首次触发技能后攻击速度+10"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_whitw2"
 },
 "uniequip_002_yak": {
  "id": "uniequip_002_yak",
  "operatorId": "yak",
  "operatorName": "角峰",
  "name": "父亲的袍子",
  "type": "PRO-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +200 / 防御力 +30 / 阻挡数 +1",
    "effect": "能够阻挡四个敌人"
   },
   {
    "lv": 2,
    "stats": "生命值 +300 / 防御力 +40 / 阻挡数 +1",
    "effect": "[雪原卫士] 法术抗性+18"
   },
   {
    "lv": 3,
    "stats": "生命值 +380 / 防御力 +50 / 阻挡数 +1",
    "effect": "[雪原卫士] 法术抗性+20"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_yak"
 },
 "uniequip_002_wildmn": {
  "id": "uniequip_002_wildmn",
  "operatorId": "char_496_wildmn",
  "operatorName": "野鬃",
  "name": "长枪替补套装",
  "type": "CHG-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +40 / 攻击速度 +3",
    "effect": "击杀敌人后获得2点部署费用，撤退时返还该次部署费用"
   },
   {
    "lv": 2,
    "stats": "攻击力 +50 / 攻击速度 +4",
    "effect": "[一致向前] 自身再部署时间减少10秒；部署后，所有未部署的【近卫】干员的部署费用-1（每个干员每次被部署前，最多可被减少5费）"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 攻击速度 +5",
    "effect": "[一致向前] 自身再部署时间减少15秒；部署后，所有未部署的【近卫】干员的部署费用-1（每个干员每次被部署前，最多可被减少5费）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_wildmn"
 },
 "uniequip_002_yu": {
  "id": "uniequip_002_yu",
  "operatorId": "char_2026_yu",
  "operatorName": "余",
  "name": "人间百味",
  "type": "PRP-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +200 / 攻击力 +55",
    "effect": "阻挡敌人时，自身造成的元素损伤提升15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +300 / 攻击力 +70",
    "effect": "[闲云隐市] 场上干员数量不低于3时，自身每秒回复相当于生命上限1.5%的生命与元素损伤；不低于5时，自身对处于灼燃损伤爆发期间的目标造成的法术伤害提升9%"
   },
   {
    "lv": 3,
    "stats": "生命值 +400 / 攻击力 +85",
    "effect": "[闲云隐市] 场上干员数量不低于2时，自身每秒回复相当于生命上限1.5%的生命与元素损伤；不低于4时，自身对处于灼燃损伤爆发期间的目标造成的法术伤害提升14%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_yu"
 },
 "uniequip_002_frncat": {
  "id": "uniequip_002_frncat",
  "operatorId": "t8_01",
  "operatorName": "慕斯",
  "name": "美爪套装二象性",
  "type": "AFT-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +20",
    "effect": "未阻挡敌人时攻击速度+8"
   },
   {
    "lv": 2,
    "stats": "生命值 +190 / 攻击力 +30",
    "effect": "[连击] 攻击时有23%的几率连续攻击两次"
   },
   {
    "lv": 3,
    "stats": "生命值 +220 / 攻击力 +35",
    "effect": "[连击] 攻击时有25%的几率连续攻击两次"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_frncat"
 },
 "uniequip_002_varkis": {
  "id": "uniequip_002_varkis",
  "operatorId": "t8_04",
  "operatorName": "摆渡人",
  "name": "回家的路",
  "type": "CEN-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +48",
    "effect": "生命值高于50%时受到的物理伤害降低20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +170 / 攻击力 +58",
    "effect": "[永志不忘] 在场时，所有【米诺斯】干员攻击生命比例不高于自身的敌人时攻击力提升至113%"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +66",
    "effect": "[永志不忘] 在场时，所有【米诺斯】干员攻击生命比例不高于自身的敌人时攻击力提升至116%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_varkis"
 },
 "uniequip_002_swllow": {
  "id": "uniequip_002_swllow",
  "operatorId": "t8_02",
  "operatorName": "灰喉",
  "name": "母爱的倒影",
  "type": "MAR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +24",
    "effect": "范围内存在地面敌人时攻击速度+8"
   },
   {
    "lv": 2,
    "stats": "生命值 +150 / 攻击力 +29",
    "effect": "[顺风] 攻击速度+6，攻击时有18%的概率攻击力提升至150%"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 攻击力 +33",
    "effect": "[顺风] 攻击速度+6，攻击时有21%的概率攻击力提升至150%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_swllow"
 },
 "uniequip_002_cammou": {
  "id": "uniequip_002_cammou",
  "operatorId": "t8_03",
  "operatorName": "卡达",
  "name": "大菲林脱敏实验",
  "type": "FUN-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +15 / 防御力 +10",
    "effect": "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（最高造成干员120%攻击力的伤害）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +20 / 防御力 +13",
    "effect": "[协调一致] 自身与浮游单元的攻击速度+15"
   },
   {
    "lv": 3,
    "stats": "攻击力 +25 / 防御力 +15",
    "effect": "[协调一致] 自身与浮游单元的攻击速度+18"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_cammou"
 },
 "uniequip_002_jaksel": {
  "id": "uniequip_002_jaksel",
  "operatorId": "t8_06",
  "operatorName": "杰克",
  "name": "D32钢椅",
  "type": "FGT-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +20 / 防御力 +10",
    "effect": "能够阻挡一个敌人，拥有15%的物理闪避"
   },
   {
    "lv": 2,
    "stats": "生命值 +130 / 攻击力 +25 / 防御力 +15",
    "effect": "[极速闪避] 获得35%的物理闪避，闪避成功后攻击速度+12（持续5秒，不可叠加）"
   },
   {
    "lv": 3,
    "stats": "生命值 +140 / 攻击力 +30 / 防御力 +20",
    "effect": "[极速闪避] 获得37%的物理闪避，闪避成功后攻击速度+12（持续5秒，不可叠加）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_jaksel"
 },
 "uniequip_002_frostl": {
  "id": "uniequip_002_frostl",
  "operatorId": "t8_07",
  "operatorName": "霜叶",
  "name": "不歇律动",
  "type": "LOR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +34 / 防御力 +22",
    "effect": "攻击附带10%攻击力的法术伤害"
   },
   {
    "lv": 2,
    "stats": "攻击力 +41 / 防御力 +30",
    "effect": "[掩护打击] 攻击范围扩大，攻击有15%概率造成1.5秒寒冷，但攻击间隔略微增大"
   },
   {
    "lv": 3,
    "stats": "攻击力 +50 / 防御力 +35",
    "effect": "[掩护打击] 攻击范围扩大，攻击有25%概率造成1.5秒寒冷，但攻击间隔略微增大"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_frostl"
 },
 "uniequip_002_quercu": {
  "id": "uniequip_002_quercu",
  "operatorId": "t8_05",
  "operatorName": "夏栎",
  "name": "锈枝",
  "type": "BLS-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +60 / 攻击力 +15 / 防御力 +10",
    "effect": "攻击造成法术伤害，技能开启后改为治疗友方单位（治疗量相当于100%攻击力）"
   },
   {
    "lv": 2,
    "stats": "生命值 +90 / 攻击力 +20 / 防御力 +15",
    "effect": "[丛林的荫庇] 攻击范围内的友军生命大于70%时，使其获得16%的庇护"
   },
   {
    "lv": 3,
    "stats": "生命值 +110 / 攻击力 +30 / 防御力 +25",
    "effect": "[丛林的荫庇] 攻击范围内的友军生命大于60%时，使其获得16%的庇护"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_quercu"
 },
 "uniequip_002_bison": {
  "id": "uniequip_002_bison",
  "operatorId": "t8_08",
  "operatorName": "拜松",
  "name": "“一路以来”",
  "type": "PRO-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 防御力 +60",
    "effect": "阻挡敌人时防御力+20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +200 / 防御力 +75",
    "effect": "[交叉掩护] 在场时自身防御力+60，自己身后的如果是【先锋】或【近卫】干员也能享受到相同效果"
   },
   {
    "lv": 3,
    "stats": "生命值 +250 / 防御力 +85",
    "effect": "[交叉掩护] 在场时自身防御力+80，自己身后的干员也能享受到相同效果"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_bison"
 },
 "uniequip_002_chnut": {
  "id": "uniequip_002_chnut",
  "operatorId": "t8_09",
  "operatorName": "褐果",
  "name": "地上巡旅纪念灯",
  "type": "WDM-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +50 / 攻击力 +15",
    "effect": "恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）"
   },
   {
    "lv": 2,
    "stats": "生命值 +60 / 攻击力 +24",
    "effect": "[脚踏实地] 治疗地面单位，元素损伤回复量提高25%"
   },
   {
    "lv": 3,
    "stats": "生命值 +70 / 攻击力 +30",
    "effect": "[脚踏实地] 治疗地面单位，元素损伤回复量提高27%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_chnut"
 },
 "uniequip_002_leto": {
  "id": "uniequip_002_leto",
  "operatorId": "t8_10",
  "operatorName": "烈夏",
  "name": "旧衣服",
  "type": "LOR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +40 / 防御力 +25",
    "effect": "攻击范围内存在2名及以上敌人时攻击速度+12"
   },
   {
    "lv": 2,
    "stats": "攻击力 +52 / 防御力 +39",
    "effect": "[快点快点！] 开启技能时，【乌萨斯学生自治团】干员攻击速度+27，持续至技能结束"
   },
   {
    "lv": 3,
    "stats": "攻击力 +59 / 防御力 +50",
    "effect": "[快点快点！] 开启技能时，【乌萨斯学生自治团】干员攻击速度+32，持续至技能结束"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_leto"
 },
 "uniequip_002_skgoat": {
  "id": "uniequip_002_skgoat",
  "operatorId": "t8_12",
  "operatorName": "地灵",
  "name": "待确认的申请表",
  "type": "DEC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +90 / 防御力 +20",
    "effect": "攻击造成法术伤害，并对敌人造成较长的停顿"
   },
   {
    "lv": 2,
    "stats": "生命值 +110 / 防御力 +30",
    "effect": "[地质勘探] 延长特性停顿的持续时间"
   },
   {
    "lv": 3,
    "stats": "生命值 +130 / 防御力 +38",
    "effect": "[地质勘探] 进一步延长特性停顿的持续时间"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_skgoat"
 },
 "uniequip_002_kaitou": {
  "id": "uniequip_002_kaitou",
  "operatorId": "t8_13",
  "operatorName": "折光",
  "name": "凡石",
  "type": "PRI-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +60 / 攻击力 +35",
    "effect": "对处于元素爆发期间的敌人造成的伤害提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +70 / 攻击力 +50",
    "effect": "[预先告知] 攻击范围内存在处于凋亡损伤爆发期间的敌方单位时，攻击力+21%"
   },
   {
    "lv": 3,
    "stats": "生命值 +80 / 攻击力 +65",
    "effect": "[预先告知] 攻击范围内存在处于凋亡损伤爆发期间的敌方单位时，攻击力+23%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_kaitou"
 },
 "uniequip_002_bluep": {
  "id": "uniequip_002_bluep",
  "operatorId": "t8_14",
  "operatorName": "蓝毒",
  "name": "标准比色卡",
  "type": "MAR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +20 / 攻击速度 +2",
    "effect": "范围内存在地面敌人时攻击速度+8"
   },
   {
    "lv": 2,
    "stats": "攻击力 +26 / 攻击速度 +3",
    "effect": "[神经毒素] 攻击使目标中毒，在3秒内每秒受到85点法术伤害"
   },
   {
    "lv": 3,
    "stats": "攻击力 +30 / 攻击速度 +4",
    "effect": "[神经毒素] 攻击使目标中毒，在3秒内每秒受到95点法术伤害"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_bluep"
 },
 "uniequip_002_meteo": {
  "id": "uniequip_002_meteo",
  "operatorId": "t8_11",
  "operatorName": "陨星",
  "name": "无名的身份牌",
  "type": "ART-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +37",
    "effect": "攻击时无视敌人100点的防御力"
   },
   {
    "lv": 2,
    "stats": "生命值 +150 / 攻击力 +52",
    "effect": "[爆破附着改装] 普通攻击和技能释放时，40%几率当次攻击的攻击力+60%"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 攻击力 +65",
    "effect": "[爆破附着改装] 普通攻击和技能释放时，50%几率当次攻击的攻击力+60%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_meteo"
 },
 "uniequip_002_liesel": {
  "id": "uniequip_002_liesel",
  "operatorId": "t8_15",
  "operatorName": "复奏",
  "name": "“暮约”",
  "type": "SPC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "部署费用 -8 / 生命值 +75 / 攻击力 +55",
    "effect": "部署费用减少"
   },
   {
    "lv": 2,
    "stats": "部署费用 -8 / 生命值 +95 / 攻击力 +68",
    "effect": "[执棒素养] 攻击溅射范围内有大于或等于3个敌人时，使当次攻击造成的伤害提升至125%"
   },
   {
    "lv": 3,
    "stats": "部署费用 -8 / 生命值 +120 / 攻击力 +75",
    "effect": "[执棒素养] 攻击溅射范围内有大于或等于3个敌人时，使当次攻击造成的伤害提升至130%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_liesel"
 },
 "uniequip_002_aosta": {
  "id": "uniequip_002_aosta",
  "operatorId": "t8_16",
  "operatorName": "奥斯塔",
  "name": "逃亡路上的应急小包",
  "type": "RPR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +35",
    "effect": "攻击范围内的所有敌人，对自己前方一横排的敌人攻击力提升至160%"
   },
   {
    "lv": 2,
    "stats": "生命值 +170 / 攻击力 +44",
    "effect": "[尖钉] 攻击使未被阻挡的敌人流血，每秒受到相当于奥斯塔攻击力23%的法术伤害（不受特性影响），持续4秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +50",
    "effect": "[尖钉] 攻击使未被阻挡的敌人流血，每秒受到相当于奥斯塔攻击力25%的法术伤害（不受特性影响），持续5秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_aosta"
 },
 "uniequip_002_christ": {
  "id": "uniequip_002_christ",
  "operatorId": "t8_17",
  "operatorName": "Miss.Christine",
  "name": "“黑色”贩卖机",
  "type": "PRI-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +60 / 攻击力 +35",
    "effect": "对处于元素爆发期间的敌人造成的伤害提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +70 / 攻击力 +50",
    "effect": "[诱人美馔] 攻击处于麻痹状态的目标时，攻击力提升至110%，攻击范围内的敌人触发麻痹时立即受到相当于攻击力130%的元素伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +80 / 攻击力 +65",
    "effect": "[诱人美馔] 攻击处于麻痹状态的目标时，攻击力提升至120%，攻击范围内的敌人触发麻痹时立即受到相当于攻击力140%的元素伤害"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_christ"
 },
 "uniequip_002_greyy2": {
  "id": "uniequip_002_greyy2",
  "operatorId": "t8_19",
  "operatorName": "承曦格雷伊",
  "name": "新型电控设备技术原型",
  "type": "BOM-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +20 / 防御力 +10",
    "effect": "攻击对小范围的地面敌人造成三次物理伤害（后两次为余震，伤害降低至攻击力的50％）"
   },
   {
    "lv": 2,
    "stats": "生命值 +200 / 攻击力 +30 / 防御力 +12",
    "effect": "[窃光链缚] 攻击时有40%的几率对攻击目标造成2秒的停顿，对处于停顿中的敌人造成的伤害提升10％"
   },
   {
    "lv": 3,
    "stats": "生命值 +240 / 攻击力 +40 / 防御力 +15",
    "effect": "[窃光链缚] 攻击时有40%的几率对攻击目标造成2秒的停顿，对处于停顿中的敌人造成的伤害提升15％"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_greyy2"
 },
 "uniequip_002_mitm": {
  "id": "uniequip_002_mitm",
  "operatorId": "t8_20",
  "operatorName": "渡桥",
  "name": "内敛锋芒",
  "type": "TAC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +25",
    "effect": "可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%"
   },
   {
    "lv": 2,
    "stats": "生命值 +140 / 攻击力 +35",
    "effect": "[废品战车] 可以在战术点召唤樱桃三号协助作战，其被击败后会在15秒后自动刷新，并在周围四格生成生命值更高的残骸"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +40",
    "effect": "[废品战车] 可以在战术点召唤樱桃三号协助作战，其被击败后会在15秒后自动刷新，并在周围四格生成生命值进一步提高的残骸"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_mitm"
 },
 "uniequip_002_ju": {
  "id": "uniequip_002_ju",
  "operatorId": "t8_21",
  "operatorName": "矩",
  "name": "田间吓兽人",
  "type": "SIE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +90 / 攻击力 +45",
    "effect": "攻击重量较重（重量等级大于等于3）的敌人时，攻击力提升至115%"
   },
   {
    "lv": 2,
    "stats": "生命值 +115 / 攻击力 +55",
    "effect": "[墨守] 对生命值低于一半的单位造成的伤害提升8%；造成致命伤害时使敌人保留1点生命并使其重伤（击杀者技力+2）；矩不攻击重伤单位"
   },
   {
    "lv": 3,
    "stats": "生命值 +130 / 攻击力 +70",
    "effect": "[墨守] 对生命值低于一半的单位造成的伤害提升12%；造成致命伤害时使敌人保留1点生命并使其重伤（击杀者技力+2）；矩不攻击重伤单位"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_ju"
 },
 "uniequip_002_astesi": {
  "id": "uniequip_002_astesi",
  "operatorId": "t8_22",
  "operatorName": "星极",
  "name": "未卜星图",
  "type": "AFT-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +25 / 防御力 +25",
    "effect": "自身阻挡的敌人受到10%的法术脆弱效果"
   },
   {
    "lv": 2,
    "stats": "攻击力 +36 / 防御力 +36",
    "effect": "[天体仪] 每在场上停留20秒，攻击速度+6，防御力+3%，最多可以叠加5次"
   },
   {
    "lv": 3,
    "stats": "攻击力 +42 / 防御力 +42",
    "effect": "[天体仪] 每在场上停留20秒，攻击速度+7，防御力+4%，最多可以叠加5次"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_astesi"
 },
 "uniequip_002_glassb": {
  "id": "uniequip_002_glassb",
  "operatorId": "t8_24",
  "operatorName": "真理",
  "name": "读书笔记",
  "type": "DEC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击速度 +3",
    "effect": "攻击造成法术伤害，并对敌人造成较长的停顿"
   },
   {
    "lv": 2,
    "stats": "生命值 +120 / 攻击速度 +4",
    "effect": "[探知者] 防御力-35%，但攻击速度+21，技能期间攻速加成额外提升5"
   },
   {
    "lv": 3,
    "stats": "生命值 +160 / 攻击速度 +5",
    "effect": "[探知者] 防御力-35%，但攻击速度+21，技能期间攻速加成额外提升10"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_glassb"
 },
 "uniequip_002_rosesa": {
  "id": "uniequip_002_rosesa",
  "operatorId": "t8_23",
  "operatorName": "瑰盐",
  "name": "多彩盐漠生活",
  "type": "RIN-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +70 / 攻击力 +25",
    "effect": "攻击范围扩大"
   },
   {
    "lv": 2,
    "stats": "生命值 +88 / 攻击力 +38",
    "effect": "[最好的草药医生] 自身攻击力-5%，但攻击范围内的友方干员受到的治疗效果提升18%"
   },
   {
    "lv": 3,
    "stats": "生命值 +100 / 攻击力 +47",
    "effect": "[最好的草药医生] 自身攻击力-5%，但攻击范围内的友方干员受到的治疗效果提升20%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_rosesa"
 },
 "uniequip_002_halo": {
  "id": "uniequip_002_halo",
  "operatorId": "t8_26",
  "operatorName": "星源",
  "name": "未组装的钟表",
  "type": "CHA-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +50 / 攻击力 +45",
    "effect": "攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害不再降低并造成短暂的停顿"
   },
   {
    "lv": 2,
    "stats": "生命值 +70 / 攻击力 +62",
    "effect": "[科研热忱] 每在场上停留10秒，攻击速度+4，最多可以叠加6次"
   },
   {
    "lv": 3,
    "stats": "生命值 +120 / 攻击力 +74",
    "effect": "[科研热忱] 每在场上停留10秒，攻击速度+4，最多可以叠加7次"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_halo"
 },
 "uniequip_002_cuttle": {
  "id": "uniequip_002_cuttle",
  "operatorId": "t8_27",
  "operatorName": "安哲拉",
  "name": "枪支调试工具组",
  "type": "DEA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +70 / 攻击力 +65",
    "effect": "攻击越远的敌人造成的伤害越高（最高提升15%）"
   },
   {
    "lv": 2,
    "stats": "生命值 +95 / 攻击力 +81",
    "effect": "[深海直觉] 编入队伍时，所有【深海猎人】干员攻击速度+17"
   },
   {
    "lv": 3,
    "stats": "生命值 +121 / 攻击力 +91",
    "effect": "[深海直觉] 编入队伍时，所有【深海猎人】干员攻击速度+20"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_cuttle"
 },
 "uniequip_002_sidero": {
  "id": "uniequip_002_sidero",
  "operatorId": "t8_25",
  "operatorName": "铸铁",
  "name": "漫游者的压舱石",
  "type": "AFT-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +200 / 攻击力 +25",
    "effect": "自身阻挡的敌人受到10%的法术脆弱效果"
   },
   {
    "lv": 2,
    "stats": "生命值 +270 / 攻击力 +30",
    "effect": "[佣兵之韧] 击杀6个敌人后获得攻击速度+20和抵抗"
   },
   {
    "lv": 3,
    "stats": "生命值 +320 / 攻击力 +40",
    "effect": "[佣兵之韧] 击杀5个敌人后获得攻击速度+23和抵抗"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_sidero"
 },
 "uniequip_002_pianst": {
  "id": "uniequip_002_pianst",
  "operatorId": "t8_28",
  "operatorName": "车尔尼",
  "name": "“日复一日”",
  "type": "AST-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 防御力 +35",
    "effect": "技能开启时普通攻击会造成法术伤害，且攻击和受到攻击时对目标额外造成10％攻击力的法术伤害"
   },
   {
    "lv": 2,
    "stats": "生命值 +225 / 防御力 +50",
    "effect": "[回声] 法术抗性+10，每次受到法术攻击时对目标造成相当于车尔尼攻击力100%的法术伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +275 / 防御力 +57",
    "effect": "[回声] 法术抗性+10，每次受到法术攻击时对目标造成相当于车尔尼攻击力110%的法术伤害"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_pianst"
 },
 "uniequip_002_highmo": {
  "id": "uniequip_002_highmo",
  "operatorId": "t8_30",
  "operatorName": "海沫",
  "name": "“启航”",
  "type": "REA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击速度 +4",
    "effect": "无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数"
   },
   {
    "lv": 2,
    "stats": "生命值 +230 / 攻击速度 +5",
    "effect": "[收割，给养] 每攻击到一个敌人回复自身35元素损伤，最大生效数等于阻挡数"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击速度 +6",
    "effect": "[收割，给养] 每攻击到一个敌人回复自身40元素损伤，最大生效数等于阻挡数"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_highmo"
 },
 "uniequip_002_turdus": {
  "id": "uniequip_002_turdus",
  "operatorId": "t8_29",
  "operatorName": "乌啾",
  "name": "“睡前故事”",
  "type": "XAH-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +165 / 攻击力 +38",
    "effect": "恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +185 / 攻击力 +50",
    "effect": "[久病良医] 受到自身的跳跃治疗时，治疗量提升至125%，并额外进行一次不衰减的治疗跳跃"
   },
   {
    "lv": 3,
    "stats": "生命值 +205 / 攻击力 +60",
    "effect": "[久病良医] 受到自身的跳跃治疗时，治疗量提升至130%，并额外进行一次不衰减的治疗跳跃"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_turdus"
 },
 "uniequip_002_hbound": {
  "id": "uniequip_002_hbound",
  "operatorId": "t8_31",
  "operatorName": "旅骨",
  "name": "看不见的大海",
  "type": "ALC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +20",
    "effect": "场上存在炼金单元时，技力自然恢复速度+0.1/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +120 / 攻击力 +25",
    "effect": "[潜水作业] 使自身炼金单元影响范围内地面敌人的物理和法术命中率-12%；若敌人重量大于等于3，改为物理和法术命中率-16%"
   },
   {
    "lv": 3,
    "stats": "生命值 +130 / 攻击力 +30",
    "effect": "[潜水作业] 使自身炼金单元影响范围内地面敌人的物理和法术命中率-14%；若敌人重量大于等于3，改为物理和法术命中率-18%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_hbound"
 },
 "uniequip_002_aurora": {
  "id": "uniequip_002_aurora",
  "operatorId": "t8_33",
  "operatorName": "极光",
  "name": "盾用摄制模块",
  "type": "HES-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +250 / 攻击力 +60",
    "effect": "缓慢回复技力，只有阻挡敌人时恢复技力回复速度"
   },
   {
    "lv": 2,
    "stats": "生命值 +320 / 攻击力 +75",
    "effect": "[低温休憩] 未开启技能且技力小于或等于最大值一半时，停止攻击并每秒恢复3.5%最大生命值"
   },
   {
    "lv": 3,
    "stats": "生命值 +380 / 攻击力 +90",
    "effect": "[低温休憩] 未开启技能且技力小于或等于最大值一半时，停止攻击并每秒恢复4%最大生命值"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_aurora"
 },
 "uniequip_002_brigid": {
  "id": "uniequip_002_brigid",
  "operatorId": "t8_34",
  "operatorName": "水灯心",
  "name": "风的颜色",
  "type": "LPS-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +18",
    "effect": "攻击周围8格的敌人时攻击力提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +30",
    "effect": "[结绳老手] 造成18次伤害后，攻击力+6%，获得40%物理闪避"
   },
   {
    "lv": 3,
    "stats": "生命值 +210 / 攻击力 +40",
    "effect": "[结绳老手] 造成16次伤害后，攻击力+10%，获得45%物理闪避"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_brigid"
 },
 "uniequip_002_kichi": {
  "id": "uniequip_002_kichi",
  "operatorId": "t8_35",
  "operatorName": "吉星",
  "name": "可疑的宣传页",
  "type": "RPR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +110 / 攻击力 +37",
    "effect": "攻击范围内的所有敌人，对自己前方一横排的敌人攻击力提升至160%"
   },
   {
    "lv": 2,
    "stats": "生命值 +160 / 攻击力 +42",
    "effect": "[好运连击！] 上场后每击倒过一种敌人，自身造成的伤害+8%，最多叠加3次"
   },
   {
    "lv": 3,
    "stats": "生命值 +190 / 攻击力 +52",
    "effect": "[好运连击！] 上场后每击倒过一种敌人，自身造成的伤害+8%，最多叠加4次"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_kichi"
 },
 "uniequip_002_robrta": {
  "id": "uniequip_002_robrta",
  "operatorId": "t8_37",
  "operatorName": "罗比菈塔",
  "name": "半自动造型工具套组",
  "type": "CRA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 防御力 +28 / 部署费用 -2 / max_deck_stack_cnt +1",
    "effect": "<支援装置>的持有上限+1且部署费用减少"
   },
   {
    "lv": 2,
    "stats": "生命值 +200 / 防御力 +38 / 部署费用 -2 / max_deck_stack_cnt +1",
    "effect": "[造型仪调试] 携带3个造型仪（最多部署3个），使一名近战位上的单位防御力+36%并获得2层护盾（持续25秒，防御加成不叠加）"
   },
   {
    "lv": 3,
    "stats": "生命值 +250 / 防御力 +46 / 部署费用 -2 / max_deck_stack_cnt +1",
    "effect": "[造型仪调试] 携带3个造型仪（最多部署3个），使一名近战位上的单位防御力+40%并获得2层护盾（持续25秒，防御加成不叠加）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_robrta"
 },
 "uniequip_002_nothin": {
  "id": "uniequip_002_nothin",
  "operatorId": "t8_38",
  "operatorName": "乌有",
  "name": "“檐下听雨”",
  "type": "MER-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +45",
    "effect": "再部署时间减少，撤退时不返还部署费用，在场时每3秒消耗2点部署费用（不足时自动撤退）"
   },
   {
    "lv": 2,
    "stats": "生命值 +200 / 攻击力 +55",
    "effect": "[出其不意] 如果4秒内没有主动攻击过，下一次攻击的攻击力提升至165%并晕眩目标5秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +240 / 攻击力 +65",
    "effect": "[出其不意] 如果3秒内没有主动攻击过，下一次攻击的攻击力提升至175%并晕眩目标5秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_nothin"
 },
 "uniequip_002_ethan": {
  "id": "uniequip_002_ethan",
  "operatorId": "t8_36",
  "operatorName": "伊桑",
  "name": "超级喷漆套装",
  "type": "AMB-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +35",
    "effect": "攻击范围内所有敌人移动速度-20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +250 / 攻击力 +50",
    "effect": "[缠绕] 攻击时有25%的几率使目标束缚3.5秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +60",
    "effect": "[缠绕] 攻击时有28%的几率使目标束缚3.5秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_ethan"
 },
 "uniequip_002_fang2": {
  "id": "uniequip_002_fang2",
  "operatorId": "t8_39",
  "operatorName": "历阵锐枪芬",
  "name": "一往无前",
  "type": "CHG-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +40 / 攻击速度 +3",
    "effect": "击杀敌人后获得2点部署费用，撤退时返还该次部署费用"
   },
   {
    "lv": 2,
    "stats": "攻击力 +55 / 攻击速度 +4",
    "effect": "[轻装上阵] 自身初次部署费用-4；撤退后使下一名干员部署费用-1"
   },
   {
    "lv": 3,
    "stats": "攻击力 +65 / 攻击速度 +5",
    "effect": "[轻装上阵] 自身初次部署费用-4；撤退后使下一名干员部署费用-2"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_fang2"
 },
 "uniequip_002_alga": {
  "id": "uniequip_002_alga",
  "operatorId": "t8_40",
  "operatorName": "奥尔佳",
  "name": "来自昨天",
  "type": "INS-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +20 / 防御力 +20",
    "effect": "可以攻击到较远敌人，攻击自身未阻挡的敌人时攻击力提升至130%"
   },
   {
    "lv": 2,
    "stats": "生命值 +175 / 攻击力 +28 / 防御力 +28",
    "effect": "[先声夺人] 周围8格内所有干员攻击力+5%， 自身攻击范围内存在精英及领袖敌人时周围所有干员攻击力额外+8%且自身优先攻击攻击力最高的精英及领袖敌人"
   },
   {
    "lv": 3,
    "stats": "生命值 +190 / 攻击力 +32 / 防御力 +32",
    "effect": "[先声夺人] 周围8格内所有干员攻击力+5%， 自身攻击范围内存在精英及领袖敌人时周围所有干员攻击力额外+10%且自身优先攻击攻击力最高的精英及领袖敌人"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_alga"
 },
 "uniequip_002_buildr": {
  "id": "uniequip_002_buildr",
  "operatorId": "t8_41",
  "operatorName": "青枳",
  "name": "寻乡人的启明星",
  "type": "SOL-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +180 / 防御力 +32",
    "effect": "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％"
   },
   {
    "lv": 2,
    "stats": "生命值 +225 / 防御力 +35",
    "effect": "[拆迁队守则] 在战场停留30秒后，生命上限+18%"
   },
   {
    "lv": 3,
    "stats": "生命值 +260 / 防御力 +37",
    "effect": "[拆迁队守则] 在战场停留30秒后，生命上限+20%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_buildr"
 },
 "uniequip_002_amgoat": {
  "id": "uniequip_002_amgoat",
  "operatorId": "t8_43",
  "operatorName": "艾雅法拉",
  "name": "“错过的声音”",
  "type": "CCR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +130 / 攻击力 +40",
    "effect": "无视目标10点法术抗性"
   },
   {
    "lv": 2,
    "stats": "生命值 +160 / 攻击力 +55",
    "effect": "[炎息] 携带时，所有友方【术师】职业干员的攻击力+18%"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 攻击力 +65",
    "effect": "[炎息] 携带时，所有友方【术师】职业干员的攻击力+22%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_amgoat"
 },
 "uniequip_002_ebnhlz": {
  "id": "uniequip_002_ebnhlz",
  "operatorId": "t8_42",
  "operatorName": "黑键",
  "name": "源石骰子收纳盒",
  "type": "MSC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +58 / 攻击速度 +3",
    "effect": "攻击造成法术伤害，在找不到攻击目标时可以将攻击能量储存起来之后一齐发射（最多4个）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +75 / 攻击速度 +4",
    "effect": "[强弱法] 储存的攻击能量造成的伤害提升至140%，可额外储存1份只用于攻击精英或领袖敌人的攻击能量"
   },
   {
    "lv": 3,
    "stats": "攻击力 +90 / 攻击速度 +5",
    "effect": "[强弱法] 储存的攻击能量造成的伤害提升至143%，可额外储存1份只用于攻击精英或领袖敌人的攻击能量"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_ebnhlz"
 },
 "uniequip_002_helage": {
  "id": "uniequip_002_helage",
  "operatorId": "t8_44",
  "operatorName": "赫拉格",
  "name": "藏锋",
  "type": "SBL-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +230 / 攻击力 +55",
    "effect": "生命值低于50%时，获得25%的庇护"
   },
   {
    "lv": 2,
    "stats": "生命值 +300 / 攻击力 +75",
    "effect": "[月盈星亏] 在场时，自身获得最高+120攻击速度的坚忍（损失60%生命值时达到最大加成）"
   },
   {
    "lv": 3,
    "stats": "生命值 +350 / 攻击力 +90",
    "effect": "[月盈星亏] 在场时，自身获得最高+130攻击速度的坚忍（损失50%生命值时达到最大加成）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_helage"
 },
 "uniequip_002_veen": {
  "id": "uniequip_002_veen",
  "operatorId": "t8_45",
  "operatorName": "维伊",
  "name": "军械库",
  "type": "MSC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击力 +85",
    "effect": "拥有已储存的攻击能量时，攻击速度+30"
   },
   {
    "lv": 2,
    "stats": "生命值 +125 / 攻击力 +112",
    "effect": "[战争技艺] 攻击和储存的能量使目标在5秒内每秒受到100点法术伤害（至多叠加4次，发射转置能量可以叠加3次），维伊不以该效果影响的敌人为攻击目标"
   },
   {
    "lv": 3,
    "stats": "生命值 +190 / 攻击力 +120",
    "effect": "[战争技艺] 攻击和储存的能量使目标在5秒内每秒受到120点法术伤害（至多叠加4次，发射转置能量可以叠加3次），维伊不以该效果影响的敌人为攻击目标"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_veen"
 },
 "uniequip_002_weedy": {
  "id": "uniequip_002_weedy",
  "operatorId": "t8_46",
  "operatorName": "温蒂",
  "name": "仿生海龙改型",
  "type": "PUS-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +140 / 攻击力 +50",
    "effect": "同时攻击阻挡的所有敌人 可以放置于远程位，并返还该次部署费用的一半"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +64",
    "effect": "[蓄水炮强化] 蓄水炮普通攻击和技能的推力增加一级，且在温蒂周围4格内时令其每2.5秒获得1点技力，攻击力额外+15%"
   },
   {
    "lv": 3,
    "stats": "生命值 +210 / 攻击力 +72",
    "effect": "[蓄水炮强化] 蓄水炮普通攻击和技能的推力增加一级，且在温蒂周围4格内时令其每2秒获得1点技力，攻击力额外+20%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_weedy"
 },
 "uniequip_002_jesca2": {
  "id": "uniequip_002_jesca2",
  "operatorId": "t8_48",
  "operatorName": "涤火杰西卡",
  "name": "“私家英雄”",
  "type": "SPT-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +180 / 攻击力 +50 / 防御力 +25",
    "effect": "攻击范围内敌人的隐匿效果失效"
   },
   {
    "lv": 2,
    "stats": "生命值 +220 / 攻击力 +57 / 防御力 +31 / 生命值 +300 / 防御力 +57",
    "effect": "[灵活应变] 可以使用一个持续55秒属性更强的机动盾牌，机动盾牌只能放置于涤火杰西卡四周，机动盾牌部署后，涤火杰西卡立刻转向盾牌且自身与身后的单位防御力+15%"
   },
   {
    "lv": 3,
    "stats": "生命值 +250 / 攻击力 +65 / 防御力 +37 / 生命值 +380 / 防御力 +79",
    "effect": "[灵活应变] 可以使用一个持续60秒属性进一步增强的机动盾牌，机动盾牌只能放置于涤火杰西卡四周，机动盾牌部署后，涤火杰西卡立刻转向盾牌且自身与身后的单位防御力+15%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_jesca2"
 },
 "uniequip_002_zumama": {
  "id": "uniequip_002_zumama",
  "operatorId": "t8_47",
  "operatorName": "森蚺",
  "name": "祖玛玛的工具箱",
  "type": "HES-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +80 / 防御力 +70",
    "effect": "缓慢回复技力，只有阻挡敌人时恢复技力回复速度"
   },
   {
    "lv": 2,
    "stats": "攻击力 +95 / 防御力 +80",
    "effect": "[愈战愈勇] 阻挡敌人时技力回复速度+0.4/秒"
   },
   {
    "lv": 3,
    "stats": "攻击力 +105 / 防御力 +85",
    "effect": "[愈战愈勇] 阻挡敌人时技力回复速度+0.55/秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_zumama"
 },
 "uniequip_002_ironmn": {
  "id": "uniequip_002_ironmn",
  "operatorId": "t8_49",
  "operatorName": "白铁",
  "name": "铁钳号·爬行者",
  "type": "CRA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +25 / 防御力 +25 / 攻击速度 +5 / 部署费用 -1 / max_deck_stack_cnt +1 / 部署费用 -1 / max_deck_stack_cnt +1 / 部署费用 -4 / max_deck_stack_cnt +1",
    "effect": "<支援装置>的持有上限+1且部署费用减少"
   },
   {
    "lv": 2,
    "stats": "攻击力 +35 / 防御力 +35 / 攻击速度 +5 / 部署费用 -1 / max_deck_stack_cnt +1 / 部署费用 -1 / max_deck_stack_cnt +1 / 部署费用 -4 / max_deck_stack_cnt +1",
    "effect": "[节约经费] 当白铁周围8格存在自身装置时技力回复速度+0.1/秒，当这些装置损毁时有80%的几率回收使白铁额外获得1个装置"
   },
   {
    "lv": 3,
    "stats": "攻击力 +45 / 防御力 +45 / 攻击速度 +5 / 部署费用 -1 / max_deck_stack_cnt +1 / 部署费用 -1 / max_deck_stack_cnt +1 / 部署费用 -4 / max_deck_stack_cnt +1",
    "effect": "[节约经费] 当白铁周围8格存在自身装置时技力回复速度+0.2/秒，当这些装置损毁时有90%的几率回收使白铁额外获得1个装置"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_ironmn"
 },
 "uniequip_002_cqbw": {
  "id": "uniequip_002_cqbw",
  "operatorId": "t8_51",
  "operatorName": "W",
  "name": "佣兵的行囊",
  "type": "ART-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +130 / 攻击力 +54",
    "effect": "攻击被阻挡的敌人时攻击力提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +68",
    "effect": "[落井下石] 攻击范围内的敌人在被晕眩时受到的物理伤害+21%，击倒敌人时获得1点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +210 / 攻击力 +78",
    "effect": "[落井下石] 攻击范围内的敌人在被晕眩时受到的物理伤害+24%，击倒敌人时获得1点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_cqbw"
 },
 "uniequip_002_slent2": {
  "id": "uniequip_002_slent2",
  "operatorId": "t8_53",
  "operatorName": "淬羽赫默",
  "name": "难得清醒",
  "type": "BLS-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +45",
    "effect": "攻击造成法术伤害，技能开启后改为治疗友方单位（治疗量相当于100%攻击力）"
   },
   {
    "lv": 2,
    "stats": "生命值 +130 / 攻击力 +60",
    "effect": "[丰润羽翼] 攻击范围内友军的最大生命值+6%且生命低于50%时每秒恢复相当于淬羽赫默攻击力6%的生命，【莱茵生命】干员的效果翻倍"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +70",
    "effect": "[丰润羽翼] 攻击范围内友军的最大生命值+10%且生命低于50%时每秒恢复相当于淬羽赫默攻击力7%的生命，【莱茵生命】干员的效果翻倍"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_slent2"
 },
 "uniequip_002_heyak": {
  "id": "uniequip_002_heyak",
  "operatorId": "t8_52",
  "operatorName": "霍尔海雅",
  "name": "“图书馆”",
  "type": "CCR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +40",
    "effect": "无视目标10点法术抗性"
   },
   {
    "lv": 2,
    "stats": "生命值 +150 / 攻击力 +55",
    "effect": "[传承终焉] 攻击空中目标时攻击力提升至130%，并使其特殊能力失效4秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +175 / 攻击力 +65",
    "effect": "[传承终焉] 攻击空中目标时攻击力提升至135%，并使其特殊能力失效5秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_heyak"
 },
 "uniequip_002_judge": {
  "id": "uniequip_002_judge",
  "operatorId": "t8_50",
  "operatorName": "斥罪",
  "name": "通往未来的荆棘之路",
  "type": "UNY-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +35 / 防御力 +15",
    "effect": "受到来自自身阻挡单位的伤害降低15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +230 / 攻击力 +43 / 防御力 +26",
    "effect": "[律法卫士] 部署后立即获得相当于生命上限60%的屏障，每击倒一名敌人时获得相当于生命上限11%的屏障（最多不超过生命上限300%）"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +50 / 防御力 +33",
    "effect": "[律法卫士] 部署后立即获得相当于生命上限70%的屏障，每击倒一名敌人时获得相当于生命上限12%的屏障（最多不超过生命上限300%）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_judge"
 },
 "uniequip_002_cgbird": {
  "id": "uniequip_002_cgbird",
  "operatorId": "t8_55",
  "operatorName": "夜莺",
  "name": "“封闭的希望”",
  "type": "RIN-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +40 / 法术抗性 +5",
    "effect": "攻击范围扩大"
   },
   {
    "lv": 2,
    "stats": "攻击力 +55 / 法术抗性 +5",
    "effect": "[白恶魔的庇护] 攻击范围内的友方单位法术抗性+15且受到的治疗效果提升3%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +65 / 法术抗性 +5",
    "effect": "[白恶魔的庇护] 攻击范围内的友方单位法术抗性+15且受到的治疗效果提升5%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_cgbird"
 },
 "uniequip_002_hodrer": {
  "id": "uniequip_002_hodrer",
  "operatorId": "t8_54",
  "operatorName": "赫德雷",
  "name": "新的生活",
  "type": "CRU-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +290 / 攻击力 +92",
    "effect": "受到的治疗效果提升20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +380 / 攻击力 +112",
    "effect": "[余火之氅] 使自身与身后一格的友军获得24%的庇护，且造成的物理伤害提升6%"
   },
   {
    "lv": 3,
    "stats": "生命值 +450 / 攻击力 +130",
    "effect": "[余火之氅] 使自身与身后一格的友军获得28%的庇护，且造成的物理伤害提升10%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_hodrer"
 },
 "uniequip_002_headb2": {
  "id": "uniequip_002_headb2",
  "operatorId": "t8_56",
  "operatorName": "怒潮凛冬",
  "name": "迟到的勋章",
  "type": "HAM-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +250 / 攻击力 +63 / 防御力 +21",
    "effect": "溅射范围内有大于或等于3个敌人时，使当次攻击力提升至115%"
   },
   {
    "lv": 2,
    "stats": "生命值 +320 / 攻击力 +75 / 防御力 +26",
    "effect": "[汹涌怒火] 特性溅射造成的物理伤害提升32%，且溅射到的每个高台对周围四格所有地面敌人造成相当于攻击力24%的物理伤害和0.5秒停顿"
   },
   {
    "lv": 3,
    "stats": "生命值 +380 / 攻击力 +83 / 防御力 +30",
    "effect": "[汹涌怒火] 特性溅射造成的物理伤害提升40%，且溅射到的每个高台对周围四格所有地面敌人造成相当于攻击力24%的物理伤害和0.5秒停顿"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_headb2"
 },
 "uniequip_002_irene": {
  "id": "uniequip_002_irene",
  "operatorId": "t8_57",
  "operatorName": "艾丽妮",
  "name": "厚重的经卷",
  "type": "SWO-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +50 / 防御力 +35",
    "effect": "攻击时无视敌人70点的防御力"
   },
   {
    "lv": 2,
    "stats": "攻击力 +59 / 防御力 +44",
    "effect": "[净化之剑] 攻击速度+18，攻击力+3%，场上有【海怪】敌人时效果翻倍"
   },
   {
    "lv": 3,
    "stats": "攻击力 +65 / 防御力 +50",
    "effect": "[净化之剑] 攻击速度+18，攻击力+5%，场上有【海怪】敌人时效果翻倍"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_irene"
 },
 "uniequip_002_shu": {
  "id": "uniequip_002_shu",
  "operatorId": "t8_59",
  "operatorName": "黍",
  "name": "“钦天司时”",
  "type": "GUA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +30 / 防御力 +30",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +210 / 攻击力 +40 / 防御力 +40",
    "effect": "[百谷长青] 治疗干员时对其与周围四格地块进行播种施加如下效果：每秒恢复80生命、获得10%庇护"
   },
   {
    "lv": 3,
    "stats": "生命值 +270 / 攻击力 +50 / 防御力 +50",
    "effect": "[百谷长青] 治疗干员时对其与周围四格地块进行播种施加如下效果：每秒恢复80生命、获得15%庇护，部署时立即给所处地块播种该效果"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_shu"
 },
 "uniequip_002_thorns": {
  "id": "uniequip_002_thorns",
  "operatorId": "t8_58",
  "operatorName": "棘刺",
  "name": "“盐与沙”",
  "type": "LOR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +39 / 攻击速度 +5",
    "effect": "攻击附带10%攻击力的法术伤害"
   },
   {
    "lv": 2,
    "stats": "生命值 +215 / 攻击力 +48 / 攻击速度 +6",
    "effect": "[神经腐蚀] 攻击使目标中毒，在3秒内每秒受到125点法术伤害，可叠加3次（对会远程攻击的目标伤害加倍）"
   },
   {
    "lv": 3,
    "stats": "生命值 +260 / 攻击力 +55 / 攻击速度 +7",
    "effect": "[神经腐蚀] 攻击使目标中毒，在3秒内每秒受到135点法术伤害，可叠加4次（对会远程攻击的目标伤害加倍）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_thorns"
 },
 "uniequip_002_demetr": {
  "id": "uniequip_002_demetr",
  "operatorId": "t8_61",
  "operatorName": "贝洛内",
  "name": "实用的工具",
  "type": "FGT-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +140 / 攻击力 +50",
    "effect": "能够阻挡一个敌人，生命值高于50%时攻击速度+10"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +65",
    "effect": "[家族手段] 攻击使目标在10秒内防御力降低7%（最多叠加5次），并且目标剩余生命值比例越低自身对其造成的伤害越高，在剩余20%以下生命值时伤害提高到最高142%"
   },
   {
    "lv": 3,
    "stats": "生命值 +230 / 攻击力 +80",
    "effect": "[家族手段] 攻击使目标在10秒内防御力降低8%（最多叠加5次），并且目标剩余生命值比例越低自身对其造成的伤害越高，在剩余20%以下生命值时伤害提高到最高142%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_demetr"
 },
 "uniequip_002_lmlee": {
  "id": "uniequip_002_lmlee",
  "operatorId": "t8_62",
  "operatorName": "老鲤",
  "name": "“无问吉凶”",
  "type": "MER-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +200 / 攻击力 +55",
    "effect": "再部署时间减少，撤退时不返还部署费用，在场时每3秒消耗2点部署费用（不足时自动撤退）"
   },
   {
    "lv": 2,
    "stats": "生命值 +260 / 攻击力 +67",
    "effect": "[有备无患] 特性消耗费用时，若费用足够则改为消耗5费用，抵消自身受到的下一次晕眩/冻结，并使攻击来源晕眩4秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +74",
    "effect": "[有备无患] 特性消耗费用时，若费用足够则改为消耗4费用，抵消自身受到的下一次晕眩/冻结，并使攻击来源晕眩4秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_lmlee"
 },
 "uniequip_002_monstr": {
  "id": "uniequip_002_monstr",
  "operatorId": "t8_63",
  "operatorName": "Mon3tr",
  "name": "记忆存档",
  "type": "XAH-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +40 / 防御力 +30",
    "effect": "恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +55 / 防御力 +35",
    "effect": "[自我修复] 可以在攻击范围内的地面使用一个仅可被自身治疗的重构体，重构体周围友方单位的攻击力+20%，重构体受到自身和Mon3tr治疗时，可额外进行一次不会衰减的治疗跳跃"
   },
   {
    "lv": 3,
    "stats": "攻击力 +65 / 防御力 +40",
    "effect": "[自我修复] 可以在攻击范围内的地面使用一个仅可被自身治疗的重构体，重构体周围友方单位的攻击力+25%，重构体受到自身和Mon3tr治疗时，可额外进行一次不会衰减的治疗跳跃，且下次跳跃也不衰减"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_monstr"
 },
 "uniequip_002_closur": {
  "id": "uniequip_002_closur",
  "operatorId": "t8_64",
  "operatorName": "可露希尔",
  "name": "给自己的小奖杯",
  "type": "TAC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +20 / 防御力 +15",
    "effect": "可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%"
   },
   {
    "lv": 2,
    "stats": "生命值 +170 / 攻击力 +25 / 防御力 +20",
    "effect": "[极限调度] 携带可露希尔时，部署费用下限降低4，【罗德岛】干员攻击力+6%"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 攻击力 +30 / 防御力 +25",
    "effect": "[极限调度] 携带可露希尔时，部署费用下限降低5，【罗德岛】干员攻击力+8%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_closur"
 },
 "uniequip_002_bgsnow": {
  "id": "uniequip_002_bgsnow",
  "operatorId": "t8_65",
  "operatorName": "鸿雪",
  "name": "打字机色带",
  "type": "ARC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +130 / 攻击力 +55",
    "effect": "攻击正前方的敌人时攻击力提升至105%且无视其物理闪避"
   },
   {
    "lv": 2,
    "stats": "生命值 +150 / 攻击力 +65 / 攻击力 +50",
    "effect": "[自动打字机] 可使用一个持续25秒属性较强的“打字机”，“打字机”拥有和自己一样的技能，拥有独立的再部署时间"
   },
   {
    "lv": 3,
    "stats": "生命值 +170 / 攻击力 +75 / 攻击力 +70",
    "effect": "[自动打字机] 可使用一个持续25秒属性更强的“打字机”，“打字机”拥有和自己一样的技能，拥有独立的再部署时间"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_bgsnow"
 },
 "uniequip_002_amiya": {
  "id": "uniequip_002_amiya",
  "operatorId": "t8_67",
  "operatorName": "阿米娅",
  "name": "DWDB-221E",
  "type": "CCR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +30",
    "effect": "普通攻击命中精英或领袖敌人时获得1点技力"
   },
   {
    "lv": 2,
    "stats": "生命值 +130 / 攻击力 +40",
    "effect": "[情绪吸收] 攻击敌人时额外回复3点技力，消灭敌人后额外获得8点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +50",
    "effect": "[情绪吸收] 攻击敌人时额外回复3点技力，消灭敌人后额外获得10点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_amiya"
 },
 "uniequip_002_phatm2": {
  "id": "uniequip_002_phatm2",
  "operatorId": "t8_69",
  "operatorName": "酒神",
  "name": "酒神之心",
  "type": "RIT-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +125 / 攻击力 +30",
    "effect": "对精英和领袖敌人造成的元素损伤提升18%"
   },
   {
    "lv": 2,
    "stats": "生命值 +165 / 攻击力 +37",
    "effect": "[堕梦] 在场时，全场处于神经损伤爆发期间的敌人攻击速度-17；攻击范围内的敌人普通攻击时受到80点神经损伤"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +42",
    "effect": "[堕梦] 在场时，全场处于神经损伤爆发期间的敌人攻击速度-20；攻击范围内的敌人普通攻击时受到90点神经损伤"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_phatm2"
 },
 "uniequip_002_mantra": {
  "id": "uniequip_002_mantra",
  "operatorId": "t8_71",
  "operatorName": "真言",
  "name": "中枢神经探测模块",
  "type": "PRI-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +90 / 攻击力 +43",
    "effect": "对处于元素爆发期间的敌人造成的伤害提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +125 / 攻击力 +69",
    "effect": "[噤声限域] 场上敌人触发麻痹效果时立即受到相当于真言攻击力155%的元素伤害，且触发麻痹时有10%概率不消耗麻痹层数"
   },
   {
    "lv": 3,
    "stats": "生命值 +145 / 攻击力 +87",
    "effect": "[噤声限域] 场上敌人触发麻痹效果时立即受到相当于真言攻击力160%的元素伤害，且触发麻痹时有15%概率不消耗麻痹层数"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_mantra"
 },
 "uniequip_002_haruka": {
  "id": "uniequip_002_haruka",
  "operatorId": "t8_72",
  "operatorName": "遥",
  "name": "迟来的纪念",
  "type": "BLS-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +130 / 攻击力 +30",
    "effect": "攻击对2个目标造成法术伤害，技能开启后改为治疗2个友方单位（治疗量相当于75%攻击力）"
   },
   {
    "lv": 2,
    "stats": "生命值 +175 / 攻击力 +40",
    "effect": "[扶摇花火] 浮泡破碎时，为所在的单位治疗相当于遥攻击力25%的生命值，并有10%的概率回复1点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +210 / 攻击力 +52",
    "effect": "[扶摇花火] 浮泡破碎时，为所在的单位治疗相当于遥攻击力25%的生命值，并有20%的概率回复1点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_haruka"
 },
 "uniequip_002_pallas": {
  "id": "uniequip_002_pallas",
  "operatorId": "t8_75",
  "operatorName": "帕拉斯",
  "name": "“故乡的山岩”",
  "type": "INS-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +55",
    "effect": "可以攻击到较远敌人，攻击自身未阻挡的敌人时攻击力提升至130%"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +73",
    "effect": "[英雄的诞生] 在场时，所有【米诺斯】干员生命值高于50%时获得+27%攻击力的精力充沛"
   },
   {
    "lv": 3,
    "stats": "生命值 +210 / 攻击力 +83",
    "effect": "[英雄的诞生] 在场时，所有【米诺斯】干员生命值高于50%时获得+30%攻击力的精力充沛"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_pallas"
 },
 "uniequip_003_gnosis": {
  "id": "uniequip_003_gnosis",
  "operatorId": "gnosis",
  "operatorName": "灵知",
  "name": "一号项目模型",
  "type": "UMD-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +90 / 攻击力 +35",
    "effect": "攻击范围内存在精英或领袖敌人时技力自然恢复速度+0.25/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +110 / 攻击力 +45",
    "effect": "[殊途同归] 灵知在场且部署后经过10秒时，使所有【谢拉格】干员获得抵抗，且攻击力+10%"
   },
   {
    "lv": 3,
    "stats": "生命值 +120 / 攻击力 +55",
    "effect": "[殊途同归] 灵知在场且部署后经过10秒时，使所有【谢拉格】干员获得抵抗，且攻击力+15%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_gnosis"
 },
 "uniequip_003_blkkgt": {
  "id": "uniequip_003_blkkgt",
  "operatorId": "degen",
  "operatorName": "锏",
  "name": "新合同",
  "type": "SWO-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +50",
    "effect": "攻击时无视敌人70点的防御力"
   },
   {
    "lv": 2,
    "stats": "生命值 +130 / 攻击力 +67",
    "effect": "[活着的传奇] 攻击力+5%，攻击被战栗的目标时，无视目标30%的防御力，地面敌人首次进入自身攻击范围时，使其战栗6秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +80",
    "effect": "[活着的传奇] 攻击力+8%，攻击被战栗的目标时，无视目标33%的防御力，地面敌人首次进入自身攻击范围时，使其战栗6秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_blkkgt"
 },
 "uniequip_003_archet": {
  "id": "uniequip_003_archet",
  "operatorId": "archet",
  "operatorName": "空弦",
  "name": "旧日重现",
  "type": "MAR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +90 / 攻击力 +32",
    "effect": "攻击空中单位时攻击力提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +130 / 攻击力 +40",
    "effect": "[兰登战术] 在场时所有【狙击】干员的攻击回复技能每2.3秒回复1点技力，场上存在其他【狙击】干员时自身改为每2秒回复1点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +160 / 攻击力 +48",
    "effect": "[兰登战术] 在场时所有【狙击】干员的攻击回复技能每2.2秒回复1点技力，场上存在其他【狙击】干员时自身改为每1.8秒回复1点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_archet"
 },
 "uniequip_003_lisa": {
  "id": "uniequip_003_lisa",
  "operatorId": "lisa",
  "operatorName": "铃兰",
  "name": "孩子们",
  "type": "DEC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +90 / 攻击力 +38",
    "effect": "攻击造成法术伤害，并对敌人造成较长的停顿"
   },
   {
    "lv": 2,
    "stats": "生命值 +110 / 攻击力 +43",
    "effect": "[画地为牢] 攻击范围内被停顿的敌人在下一瞬间起还会受到等长时间的21%的脆弱效果和5％虚弱效果"
   },
   {
    "lv": 3,
    "stats": "生命值 +120 / 攻击力 +46",
    "effect": "[画地为牢] 攻击范围内被停顿的敌人在下一瞬间起还会受到等长时间的22%的脆弱效果和8％虚弱效果"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_lisa"
 },
 "uniequip_003_skadi": {
  "id": "uniequip_003_skadi",
  "operatorId": "char_263_skadi",
  "operatorName": "斯卡蒂",
  "name": "往日残梦",
  "type": "DRE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +200 / 攻击力 +70",
    "effect": "攻击被阻挡的敌人时攻击力提升至115%"
   },
   {
    "lv": 2,
    "stats": "生命值 +270 / 攻击力 +90",
    "effect": "[迅捷出击] 自身再部署时间-20秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +320 / 攻击力 +105",
    "effect": "[迅捷出击] 自身再部署时间-30秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_skadi"
 },
 "uniequip_003_blemsh": {
  "id": "uniequip_003_blemsh",
  "operatorId": "char_423_blemsh",
  "operatorName": "瑕光",
  "name": "“长骑”",
  "type": "GUA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +230 / 攻击力 +53",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +350 / 攻击力 +60",
    "effect": "[仁慈] 自身可以攻击并优先攻击沉睡的目标且攻击力提升至150%；部署后，使自身这格内的所有地面敌人陷入5秒沉睡"
   },
   {
    "lv": 3,
    "stats": "生命值 +460 / 攻击力 +69",
    "effect": "[仁慈] 自身可以攻击并优先攻击沉睡的目标且攻击力提升至160%；部署后，使自身这格内的所有地面敌人陷入8秒沉睡"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_blemsh"
 },
 "uniequip_003_vulpis": {
  "id": "uniequip_003_vulpis",
  "operatorId": "char_4026_vulpis",
  "operatorName": "忍冬",
  "name": "剑舞",
  "type": "SOL-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击力 +35 / 防御力 +10",
    "effect": "首次部署时部署费用-4"
   },
   {
    "lv": 2,
    "stats": "生命值 +105 / 攻击力 +47 / 防御力 +15",
    "effect": "[蓄势] 在场时，部署费用的自然回复速度+13%，若4秒内自身未受到伤害，则每秒恢复4%的最大生命值，首次部署后获得迷彩直至开启技能"
   },
   {
    "lv": 3,
    "stats": "生命值 +120 / 攻击力 +55 / 防御力 +20",
    "effect": "[蓄势] 在场时，部署费用的自然回复速度+15%，若4秒内自身未受到伤害，则每秒恢复4%的最大生命值，首次部署后获得迷彩直至开启技能"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_vulpis"
 },
 "uniequip_003_vigil": {
  "id": "uniequip_003_vigil",
  "operatorId": "char_427_vigil",
  "operatorName": "伺夜",
  "name": "时光不再",
  "type": "TAC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +125 / 攻击力 +30",
    "effect": "可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%"
   },
   {
    "lv": 2,
    "stats": "生命值 +140 / 攻击力 +40",
    "effect": "[狼群天性] 敌人被狼群阻挡时，伺夜和狼群对其的攻击无视其175防御力，并偷取其15点防御力（最高100点）"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +50",
    "effect": "[狼群天性] 敌人被狼群阻挡时，伺夜和狼群对其的攻击无视其225防御力，并偷取其20点防御力（最高100点）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_vigil"
 },
 "uniequip_003_mizuki": {
  "id": "uniequip_003_mizuki",
  "operatorId": "char_437_mizuki",
  "operatorName": "水月",
  "name": "深蓝之籽",
  "type": "AMB-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +50 / 攻击速度 +5",
    "effect": "对攻击范围内所有敌人造成伤害 拥有65%的物理和法术闪避且不容易成为敌人的攻击目标"
   },
   {
    "lv": 2,
    "stats": "攻击力 +62 / 攻击速度 +6",
    "effect": "[反移情] 攻击范围内存在生命值低于一半的敌人时，攻击力+15%；每击杀一名敌人，回复5%的最大生命"
   },
   {
    "lv": 3,
    "stats": "攻击力 +70 / 攻击速度 +7",
    "effect": "[反移情] 攻击范围内存在生命值低于一半的敌人时，攻击力+20%；每击杀一名敌人，回复10%的最大生命"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_mizuki"
 },
 "uniequip_003_glady": {
  "id": "uniequip_003_glady",
  "operatorId": "char_474_glady",
  "operatorName": "歌蕾蒂娅",
  "name": "淡金坠饰",
  "type": "HOK-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +50 / 防御力 +30",
    "effect": "技能可以使敌人产生位移，向自身拖拽较远的敌人时力度提升一个等级 可以放置于远程位"
   },
   {
    "lv": 2,
    "stats": "攻击力 +63 / 防御力 +40",
    "effect": "[弱肉强食] 攻击重量小于等于3的敌人时攻击力提升至140%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +74 / 防御力 +45",
    "effect": "[弱肉强食] 攻击重量小于等于3的敌人时攻击力提升至145%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_glady"
 },
 "uniequip_003_flamtl": {
  "id": "uniequip_003_flamtl",
  "operatorId": "char_420_flamtl",
  "operatorName": "焰尾",
  "name": "她们的未来",
  "type": "SOL-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +44 / 防御力 +30",
    "effect": "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％"
   },
   {
    "lv": 2,
    "stats": "攻击力 +58 / 防御力 +40",
    "effect": "[红松骑士团团长] 在场时，所有【卡西米尔】势力的干员获得27%的物理闪避，且部署其他【卡西米尔】势力干员后获得2点费用"
   },
   {
    "lv": 3,
    "stats": "攻击力 +70 / 防御力 +48",
    "effect": "[红松骑士团团长] 在场时，所有【卡西米尔】势力的干员获得30%的物理闪避，且部署其他【卡西米尔】势力干员后获得3点费用"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_flamtl"
 },
 "uniequip_003_fartth": {
  "id": "uniequip_003_fartth",
  "operatorId": "char_430_fartth",
  "operatorName": "远牙",
  "name": "支持者来信",
  "type": "DEA-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击力 +80",
    "effect": "攻击的敌人未被击倒时自身额外获得1点技力"
   },
   {
    "lv": 2,
    "stats": "生命值 +100 / 攻击力 +100",
    "effect": "[凝神] 最近5秒内未受伤害时，攻击力+15%，攻击速度+4"
   },
   {
    "lv": 3,
    "stats": "生命值 +120 / 攻击力 +120",
    "effect": "[凝神] 最近3秒内未受伤害时，攻击力+15%，攻击速度+7"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_fartth"
 },
 "uniequip_003_ulpia": {
  "id": "uniequip_003_ulpia",
  "operatorId": "char_4145_ulpia",
  "operatorName": "乌尔比安",
  "name": "“前路”",
  "type": "CRU-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +360 / 攻击力 +100",
    "effect": "对被阻挡的敌人伤害提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +410 / 攻击力 +130",
    "effect": "[血脉的哺养] 在场时，【深海猎人】每次击倒一名敌人时，乌尔比安的生命上限提高140，攻击力提高35，最多叠加9次，其他【深海猎人】干员获得55%的提高效果，叠加9层后乌尔比安的阻挡数+1"
   },
   {
    "lv": 3,
    "stats": "生命值 +460 / 攻击力 +150",
    "effect": "[血脉的哺养] 在场时，【深海猎人】每次击倒一名敌人时，乌尔比安的生命上限提高150，攻击力提高38，最多叠加9次，其他【深海猎人】干员获得60%的提高效果，叠加9层后乌尔比安的阻挡数+1"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_ulpia"
 },
 "uniequip_003_blaze2": {
  "id": "uniequip_003_blaze2",
  "operatorId": "char_1040_blaze2",
  "operatorName": "烛煌",
  "name": "沟通小助手",
  "type": "PRI-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击力 +58",
    "effect": "攻击范围内存在元素损伤爆发的敌人时，技力自然恢复速度+0.2/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +105 / 攻击力 +72",
    "effect": "[绝处重燃] 被击倒时倒地并获得6000点屏障，倒地期间不能攻击，无法被治疗，每秒回复4%生命，每次受到攻击时对目标造成烛煌攻击力100%的法术伤害和相当于法术伤害20%的灼燃损伤；生命回满后复活并使附近的敌人晕眩5秒，且自身回复4点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +120 / 攻击力 +87",
    "effect": "[绝处重燃] 被击倒时倒地并获得6000点屏障，倒地期间不能攻击，无法被治疗，每秒回复4%生命，每次受到攻击时对目标造成烛煌攻击力120%的法术伤害和相当于法术伤害30%的灼燃损伤；生命回满后复活并使附近的敌人晕眩5秒，且自身回复8点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_blaze2"
 },
 "uniequip_003_billro": {
  "id": "uniequip_003_billro",
  "operatorId": "char_426_billro",
  "operatorName": "卡涅利安",
  "name": "乡音",
  "type": "PLX-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +65 / 防御力 +30",
    "effect": "范围内敌人越多造成的伤害越高（最高提升15%）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +85 / 防御力 +35",
    "effect": "[蓄势待发] 技力超过上限时，技力自然回复速度+0.8/秒；蓄力状态开启技能时，更不容易受到敌人攻击"
   },
   {
    "lv": 3,
    "stats": "攻击力 +95 / 防御力 +38",
    "effect": "[蓄势待发] 技力超过上限时，技力自然回复速度+1.0/秒；蓄力状态开启技能时，更不容易受到敌人攻击"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_billro"
 },
 "uniequip_003_etlchi": {
  "id": "uniequip_003_etlchi",
  "operatorId": "char_4010_etlchi",
  "operatorName": "隐德来希",
  "name": "玫瑰色故事集",
  "type": "REA-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +220 / 攻击力 +62 / 攻击速度 +5",
    "effect": "攻击范围内存在2名及以上敌人时攻击速度+12"
   },
   {
    "lv": 2,
    "stats": "生命值 +270 / 攻击力 +70 / 攻击速度 +6",
    "effect": "[萃血] 每次攻击敌人时偷取目标100点生命上限（最高1800）并使目标每秒受到350点法术伤害持续5秒，场上存在该法术伤害效果时，自身每秒回复2.5%最大生命值"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +75 / 攻击速度 +7",
    "effect": "[萃血] 每次攻击敌人时偷取目标120点生命上限（最高2160）并使目标每秒受到450点法术伤害持续6秒，场上存在该法术伤害效果时，自身每秒回复3.5%最大生命值"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_etlchi"
 },
 "uniequip_003_dusk": {
  "id": "uniequip_003_dusk",
  "operatorId": "char_2015_dusk",
  "operatorName": "夕",
  "name": "“终夜无寐”",
  "type": "SPC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "部署费用 -8 / 攻击力 +51 / 攻击速度 +5",
    "effect": "部署费用减少"
   },
   {
    "lv": 2,
    "stats": "部署费用 -8 / 攻击力 +68 / 攻击速度 +6 / 生命值 +250 / 攻击力 +15 / 防御力 +15",
    "effect": "[点睛] 部署后首次攻击敌人时，在目标位置和周围4格（可部署地面）召唤2个“小自在”（持续25秒）；所有小自在属性更强且每2.5秒为夕回复1点技力"
   },
   {
    "lv": 3,
    "stats": "部署费用 -8 / 攻击力 +82 / 攻击速度 +7 / 生命值 +400 / 攻击力 +25 / 防御力 +25",
    "effect": "[点睛] 部署后首次攻击敌人时，在目标位置和周围4格（可部署地面）召唤2个“小自在”（持续25秒）；所有小自在属性更强且每1.5秒为夕回复1点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_dusk"
 },
 "uniequip_003_ghost2": {
  "id": "uniequip_003_ghost2",
  "operatorId": "char_1023_ghost2",
  "operatorName": "归溟幽灵鲨",
  "name": "未竟之美",
  "type": "PUM-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +200 / 攻击力 +25 / 防御力 +40",
    "effect": "受到致命伤时不撤退，切换成<替身>作战（替身阻挡数为0但生命值提升），持续20秒后自身再次替换<替身>"
   },
   {
    "lv": 2,
    "stats": "生命值 +230 / 攻击力 +33 / 防御力 +48",
    "effect": "[阿戈尔的深邃] 编入队伍时，所有【深海猎人】干员的生命值+25%，且技力回复+0.3/秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +250 / 攻击力 +40 / 防御力 +55",
    "effect": "[阿戈尔的深邃] 编入队伍时，所有【深海猎人】干员的生命值+30%，且技力回复+0.5/秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_ghost2"
 },
 "uniequip_003_demkni": {
  "id": "uniequip_003_demkni",
  "operatorId": "char_202_demkni",
  "operatorName": "塞雷娅",
  "name": "科技新星",
  "type": "GUA-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +35 / 防御力 +35",
    "effect": "受到的伤害减少15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +210 / 攻击力 +43 / 防御力 +43",
    "effect": "[莱茵充能护服] 每在场上停留18秒，攻击力+6%，防御力+5%，最多叠加5层"
   },
   {
    "lv": 3,
    "stats": "生命值 +270 / 攻击力 +50 / 防御力 +50",
    "effect": "[莱茵充能护服] 每在场上停留18秒，攻击力+7%，防御力+6%，最多叠加5层"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_demkni"
 },
 "uniequip_003_surtr": {
  "id": "uniequip_003_surtr",
  "operatorId": "char_350_surtr",
  "operatorName": "史尔特尔",
  "name": "旅游必需品",
  "type": "AFT-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +45 / 防御力 +42",
    "effect": "自身阻挡的敌人受到10%的法术脆弱效果"
   },
   {
    "lv": 2,
    "stats": "攻击力 +55 / 防御力 +56",
    "effect": "[余烬] 受到致命伤害时持续使生命值不低于1，期间攻击速度+20，8秒后强制退出战场"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 防御力 +65",
    "effect": "[余烬] 受到致命伤害时持续使生命值不低于1，期间攻击速度+30，9秒后强制退出战场"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_surtr"
 },
 "uniequip_003_aglina": {
  "id": "uniequip_003_aglina",
  "operatorId": "char_291_aglina",
  "operatorName": "安洁莉娜",
  "name": "实验用反重力模块",
  "type": "DEC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +60 / 攻击力 +10 / 攻击速度 +4",
    "effect": "攻击范围内存在敌人时技力自然恢复速度+0.2/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +80 / 攻击力 +15 / 攻击速度 +5",
    "effect": "[加速力场] 全场友方单位攻速+7，自身攻击范围内的友方单位攻速额外+3"
   },
   {
    "lv": 3,
    "stats": "生命值 +100 / 攻击力 +20 / 攻击速度 +6",
    "effect": "[加速力场] 全场友方单位攻速+7，自身攻击范围内的友方单位攻速额外+5"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_aglina"
 },
 "uniequip_003_f12yin": {
  "id": "uniequip_003_f12yin",
  "operatorId": "char_264_f12yin",
  "operatorName": "山",
  "name": "“夜深人静”",
  "type": "FGT-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +45",
    "effect": "能够阻挡一个敌人，拥有15%的物理闪避"
   },
   {
    "lv": 2,
    "stats": "生命值 +200 / 攻击力 +60",
    "effect": "[强壮肉体] 防御力+14%，获得20%的物理闪避；触发闪避时下次攻击使目标战栗1秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +250 / 攻击力 +75",
    "effect": "[强壮肉体] 防御力+20%，获得25%的物理闪避；触发闪避时下次攻击使目标战栗3秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_f12yin"
 },
 "uniequip_003_nymph": {
  "id": "uniequip_003_nymph",
  "operatorId": "char_4146_nymph",
  "operatorName": "妮芙",
  "name": "烦恼问诊匣",
  "type": "PRI-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +50",
    "effect": "攻击范围内存在元素损伤爆发的敌人时，技力自然恢复速度+0.2/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +150 / 攻击力 +60",
    "effect": "[失魂] 攻击处于凋亡损伤爆发期间的敌人时使其每0.8秒受到相当于攻击力40%的元素伤害，持续至凋亡损伤爆发结束"
   },
   {
    "lv": 3,
    "stats": "生命值 +170 / 攻击力 +75",
    "effect": "[失魂] 攻击处于凋亡损伤爆发期间的敌人时使其每0.7秒受到相当于攻击力40%的元素伤害，持续至凋亡损伤爆发结束"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_nymph"
 },
 "uniequip_003_skadi2": {
  "id": "uniequip_003_skadi2",
  "operatorId": "char_1012_skadi2",
  "operatorName": "浊心斯卡蒂",
  "name": "新生代",
  "type": "BAR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +22 / 防御力 +22",
    "effect": "自身技能期间，攻击范围内的友军获得30点物理与法术伤害减免"
   },
   {
    "lv": 2,
    "stats": "攻击力 +27 / 防御力 +29",
    "effect": "[捕食习性] 自身或海嗣攻击范围内存在我方干员时，自身攻击力+8%，防御力+6%；存在【深海猎人】干员时攻击力改为+15%，防御力+6%；我方干员部署于自身或海嗣范围内后，自身立刻获得2点技力"
   },
   {
    "lv": 3,
    "stats": "攻击力 +30 / 防御力 +33",
    "effect": "[捕食习性] 自身或海嗣攻击范围内存在我方干员时，自身攻击力+9%，防御力+8%；存在【深海猎人】干员时攻击力改为+20%，防御力+8%；我方干员部署于自身或海嗣范围内后，自身立刻获得3点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_skadi2"
 },
 "uniequip_003_pasngr": {
  "id": "uniequip_003_pasngr",
  "operatorId": "char_472_pasngr",
  "operatorName": "异客",
  "name": "王权金币",
  "type": "CHA-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +20 / 攻击力 +70",
    "effect": "攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害不再降低并造成短暂的停顿"
   },
   {
    "lv": 2,
    "stats": "生命值 +40 / 攻击力 +85",
    "effect": "[机理分析] 攻击命中生命值在80%以上的敌人时，4秒内异客对其造成的伤害提升25%"
   },
   {
    "lv": 3,
    "stats": "生命值 +60 / 攻击力 +100",
    "effect": "[机理分析] 攻击命中生命值在70%以上的敌人时，4秒内异客对其造成的伤害提升28%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_pasngr"
 },
 "uniequip_003_siege2": {
  "id": "uniequip_003_siege2",
  "operatorId": "char_1019_siege2",
  "operatorName": "维娜·维多利亚",
  "name": "秩序圣“球”",
  "type": "AFT-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +50 / 防御力 +25",
    "effect": "自身及自身召唤物阻挡的敌人受到10%的脆弱效果"
   },
   {
    "lv": 2,
    "stats": "攻击力 +65 / 防御力 +38",
    "effect": "[无拘的锋芒] 对每个敌人首次造成伤害时，使其战栗4秒，对精英及领袖敌人改为使其战栗8秒。维娜·维多利亚及其召唤物对战栗的目标造成伤害提升10％"
   },
   {
    "lv": 3,
    "stats": "攻击力 +75 / 防御力 +43",
    "effect": "[无拘的锋芒] 对每个敌人首次造成伤害时，使其战栗6秒，对精英及领袖敌人改为使其战栗12秒。维娜·维多利亚及其召唤物对战栗的目标造成伤害提升15％"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_siege2"
 },
 "uniequip_003_lumen": {
  "id": "uniequip_003_lumen",
  "operatorId": "char_4042_lumen",
  "operatorName": "流明",
  "name": "“幸运”",
  "type": "WAH-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +30 / 防御力 +20",
    "effect": "拥有较大治疗范围，治疗较远目标时治疗量不再降低"
   },
   {
    "lv": 2,
    "stats": "攻击力 +40 / 防御力 +25",
    "effect": "[应急处理] 攻击范围内的友方受到异常状态时，立刻治疗目标相当于流明攻击力90%的生命，该效果有11秒冷却时间"
   },
   {
    "lv": 3,
    "stats": "攻击力 +45 / 防御力 +28",
    "effect": "[应急处理] 攻击范围内的友方受到异常状态时，立刻治疗目标相当于流明攻击力100%的生命，该效果有10秒冷却时间"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_lumen"
 },
 "uniequip_003_qiubai": {
  "id": "uniequip_003_qiubai",
  "operatorId": "char_4082_qiubai",
  "operatorName": "仇白",
  "name": "欲雪时",
  "type": "LOR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +190 / 攻击力 +30 / 攻击速度 +5",
    "effect": "攻击范围内存在2名及以上敌人时攻击速度+12"
   },
   {
    "lv": 2,
    "stats": "生命值 +240 / 攻击力 +40 / 攻击速度 +6",
    "effect": "[落英] 攻击时有23%的几率使目标束缚1.5秒，首次命中敌人时提升至100%且束缚时间提升至3秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +280 / 攻击力 +50 / 攻击速度 +7",
    "effect": "[落英] 攻击时有25%的几率使目标束缚1.5秒，首次命中敌人时提升至100%且束缚时间提升至3秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_qiubai"
 },
 "uniequip_003_mlyss": {
  "id": "uniequip_003_mlyss",
  "operatorId": "char_249_mlyss",
  "operatorName": "缪尔赛思",
  "name": "落叶四季",
  "type": "TAC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +142 / 攻击力 +21 / 防御力 +17",
    "effect": "可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%"
   },
   {
    "lv": 2,
    "stats": "生命值 +155 / 攻击力 +25 / 防御力 +22",
    "effect": "[开源节流] 携带时【莱茵生命】干员部署费用-2，首名【莱茵生命】干员部署费用额外-1。使用流形复制【莱茵生命】干员时，缪尔赛思立刻获得8技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +170 / 攻击力 +28 / 防御力 +28",
    "effect": "[开源节流] 携带时【莱茵生命】干员部署费用-2，首名【莱茵生命】干员部署费用额外-1。使用流形复制【莱茵生命】干员时，缪尔赛思立刻获得10技力；且部署当前复制的【莱茵生命】干员时使其立刻获得10技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_mlyss"
 },
 "uniequip_003_halo2": {
  "id": "uniequip_003_halo2",
  "operatorId": "char_1047_halo2",
  "operatorName": "溯光星源",
  "name": "远方问候",
  "type": "DEC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 防御力 +15 / 攻击速度 +5",
    "effect": "攻击范围内存在敌人时技力自然恢复速度+0.2/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +150 / 防御力 +20 / 攻击速度 +6",
    "effect": "[能源解析] 溯光星源与周围4格的干员获得8%术法充盈，攻击范围内的敌人受到10%的脆弱效果，敌人在溯光星源的攻击范围内停留超过6秒后，脆弱效果提升至18%"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 防御力 +25 / 攻击速度 +7",
    "effect": "[能源解析] 溯光星源与周围4格的干员获得12%术法充盈，攻击范围内的敌人受到10%的脆弱效果，敌人在溯光星源的攻击范围内停留超过5秒后，脆弱效果提升至19%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_halo2"
 },
 "uniequip_003_nearl2": {
  "id": "uniequip_003_nearl2",
  "operatorId": "char_1014_nearl2",
  "operatorName": "耀骑士临光",
  "name": "“骑士家族”",
  "type": "DRE-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +65 / 防御力 +30",
    "effect": "被击倒时不撤退且回复所有生命但生命上限-60%，攻击速度+30（单次部署只触发1次）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +79 / 防御力 +38",
    "effect": "[不畏苦暗] 部署时及首次被击倒时对周围四格敌人造成80%攻击力的真实伤害并晕眩3秒，上一名部署干员势力为【卡西米尔】时额外造成一次伤害"
   },
   {
    "lv": 3,
    "stats": "攻击力 +90 / 防御力 +45",
    "effect": "[不畏苦暗] 部署时及首次被击倒时对周围四格敌人造成100%攻击力的真实伤害并晕眩4秒，上一名部署干员势力为【卡西米尔】时额外造成一次伤害"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_nearl2"
 },
 "uniequip_003_agoat2": {
  "id": "uniequip_003_agoat2",
  "operatorId": "char_1016_agoat2",
  "operatorName": "纯烬艾雅法拉",
  "name": "想要留下的生命",
  "type": "WDM-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +35",
    "effect": "攻击范围内存在受到元素损伤的友方单位时，攻击速度+8"
   },
   {
    "lv": 2,
    "stats": "攻击力 +48",
    "effect": "[氤氲] 普通治疗使目标每秒额外受到一次治疗量和元素损伤回复量为12%的增益治疗，持续7秒（最多叠加3层）"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60",
    "effect": "[氤氲] 普通治疗使目标每秒额外受到一次治疗量和元素损伤回复量为13%的增益治疗，持续8秒（最多叠加3层）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_agoat2"
 },
 "uniequip_003_amgoat": {
  "id": "uniequip_003_amgoat",
  "operatorId": "t8_43",
  "operatorName": "艾雅法拉",
  "name": "宠物大赛第一名",
  "type": "CCR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +180 / 攻击力 +25",
    "effect": "普通攻击命中精英或领袖敌人时获得1点技力"
   },
   {
    "lv": 2,
    "stats": "生命值 +210 / 攻击力 +40",
    "effect": "[乱火] 部署后立即随机获得7~15点技力；部署后范围内存在精英或领袖敌人时，获得的技力取最大值"
   },
   {
    "lv": 3,
    "stats": "生命值 +230 / 攻击力 +50",
    "effect": "[乱火] 部署后立即随机获得7~15点技力并随机提升6~15的攻击速度；部署后范围内存在精英或领袖敌人时，获得的技力和提升的攻击速度取最大值"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_amgoat"
 },
 "uniequip_003_ebnhlz": {
  "id": "uniequip_003_ebnhlz",
  "operatorId": "t8_42",
  "operatorName": "黑键",
  "name": "“乐理阐释者”",
  "type": "MSC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击力 +88",
    "effect": "拥有已储存的攻击能量时，攻击速度+30"
   },
   {
    "lv": 2,
    "stats": "生命值 +120 / 攻击力 +112",
    "effect": "[倚音] 若攻击目标周围没有其他敌人，攻击对其额外造成相当于攻击力18%的法术伤害，反之则对其周围造成相当于攻击力25%的法术伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +175 / 攻击力 +135",
    "effect": "[倚音] 若攻击目标周围没有其他敌人，攻击对其额外造成相当于攻击力20%的法术伤害，反之则对其周围造成相当于攻击力36%的法术伤害"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_ebnhlz"
 },
 "uniequip_003_helage": {
  "id": "uniequip_003_helage",
  "operatorId": "t8_44",
  "operatorName": "赫拉格",
  "name": "“热的雪”",
  "type": "SBL-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +55 / 防御力 +50",
    "effect": "被击倒时不撤退且回复30%生命（单次部署只触发1次）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +75 / 防御力 +55",
    "effect": "[运筹帷幄] 未阻挡敌人或生命值低于30%时每秒回复70生命"
   },
   {
    "lv": 3,
    "stats": "攻击力 +90 / 防御力 +60",
    "effect": "[运筹帷幄] 未阻挡敌人或生命值低于30%时每秒回复80生命"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_helage"
 },
 "uniequip_003_weedy": {
  "id": "uniequip_003_weedy",
  "operatorId": "t8_46",
  "operatorName": "温蒂",
  "name": "新型仿生原型",
  "type": "PUS-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +46 / 防御力 +30",
    "effect": "同时攻击阻挡的所有敌人，阻挡2个及以上敌人时自身推力增加一级 可以放置于远程位"
   },
   {
    "lv": 2,
    "stats": "攻击力 +60 / 防御力 +36 / 再部署 -5",
    "effect": "[工程蓄水炮] 可以使用一个持续20秒的蓄水炮，能攻击单个敌人并将其小力度地推开，蓄水炮的再部署时间减少5秒"
   },
   {
    "lv": 3,
    "stats": "攻击力 +68 / 防御力 +40 / 再部署 -8",
    "effect": "[工程蓄水炮] 可以使用一个持续20秒的蓄水炮，能攻击单个敌人并将其小力度地推开，蓄水炮的再部署时间减少8秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_weedy"
 },
 "uniequip_003_jesca2": {
  "id": "uniequip_003_jesca2",
  "operatorId": "t8_48",
  "operatorName": "涤火杰西卡",
  "name": "未曾风化",
  "type": "SPT-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +180 / 攻击力 +52",
    "effect": "攻击距离+1（不受技能攻击范围变化影响）"
   },
   {
    "lv": 2,
    "stats": "生命值 +260 / 攻击力 +69",
    "effect": "[蓄能释放] 机动盾牌受到伤害时，有55%的概率使涤火杰西卡获得1点技力并使机动盾牌自身再部署时间-1s（最多至-11s）"
   },
   {
    "lv": 3,
    "stats": "生命值 +325 / 攻击力 +83",
    "effect": "[蓄能释放] 机动盾牌受到伤害时，有60%的概率使涤火杰西卡获得1点技力并使机动盾牌自身再部署时间-1s（最多至-14s）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_jesca2"
 },
 "uniequip_003_zumama": {
  "id": "uniequip_003_zumama",
  "operatorId": "t8_47",
  "operatorName": "森蚺",
  "name": "“小小的丑东西”",
  "type": "HES-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +70 / 防御力 +80",
    "effect": "不阻挡敌人时无法自我回复技力，阻挡敌人时恢复技力回复速度且攻击力+15%，防御力+15%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +80 / 防御力 +95",
    "effect": "[勇冠三军] 生命值高于一半时，攻击造成120%伤害；生命值不高于一半时，获得25%的庇护"
   },
   {
    "lv": 3,
    "stats": "攻击力 +85 / 防御力 +110",
    "effect": "[勇冠三军] 生命值高于一半时，攻击造成123%伤害；生命值不高于一半时，获得28%的庇护"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_zumama"
 },
 "uniequip_003_judge": {
  "id": "uniequip_003_judge",
  "operatorId": "t8_50",
  "operatorName": "斥罪",
  "name": "“无罪”",
  "type": "UNY-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +60 / 防御力 +48",
    "effect": "周围8格没有友方干员时攻击力和防御力+8%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +75 / 防御力 +60",
    "effect": "[荆棘环身] 拥有来源于自身的屏障时，每次受到攻击对目标造成相当于斥罪攻击力55%的法术伤害"
   },
   {
    "lv": 3,
    "stats": "攻击力 +85 / 防御力 +70",
    "effect": "[荆棘环身] 拥有来源于自身的屏障时，每次受到攻击对目标造成相当于斥罪攻击力58%的法术伤害"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_judge"
 },
 "uniequip_003_ironmn": {
  "id": "uniequip_003_ironmn",
  "operatorId": "t8_49",
  "operatorName": "白铁",
  "name": "海布里印记",
  "type": "CRA-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +260 / 防御力 +45 / 再部署 -5 / 再部署 -5 / 再部署 -10",
    "effect": "<支援装置>的再部署时间减少"
   },
   {
    "lv": 2,
    "stats": "生命值 +340 / 防御力 +54 / 再部署 -5 / 再部署 -5 / 再部署 -10",
    "effect": "[战地工程师] 可以携带3个<支援装置>(最多可部署2个)，效果根据技能改变而改变，自身装置天赋生效的干员攻击速度+4（此效果不受技能影响）"
   },
   {
    "lv": 3,
    "stats": "生命值 +400 / 防御力 +60 / 再部署 -5 / 再部署 -5 / 再部署 -10",
    "effect": "[战地工程师] 可以携带3个<支援装置>(最多可部署2个)，效果根据技能改变而改变，自身装置天赋生效的干员攻击速度+6（此效果不受技能影响）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_ironmn"
 },
 "uniequip_003_cqbw": {
  "id": "uniequip_003_cqbw",
  "operatorId": "t8_51",
  "operatorName": "W",
  "name": "刺棱钝刃",
  "type": "ART-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +45",
    "effect": "攻击时无视敌人100点的防御力"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +65",
    "effect": "[设伏] 在战场停留10秒后获得60%的物理和法术闪避，且不容易成为敌人的攻击目标。未受到伤害时20秒内攻击力逐渐提升至最高+10％，受到伤害时重置攻击力"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +85",
    "effect": "[设伏] 在战场停留8秒后获得60%的物理和法术闪避，且不容易成为敌人的攻击目标。未受到伤害时16秒内攻击力逐渐提升至最高+20％，受到伤害时重置攻击力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_cqbw"
 },
 "uniequip_003_slent2": {
  "id": "uniequip_003_slent2",
  "operatorId": "t8_53",
  "operatorName": "淬羽赫默",
  "name": "可控动量",
  "type": "BLS-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +40",
    "effect": "攻击对2个目标造成法术伤害，技能开启后改为治疗2个友方单位（治疗量相当于75%攻击力）"
   },
   {
    "lv": 2,
    "stats": "生命值 +170 / 攻击力 +50",
    "effect": "[丰润羽翼] 攻击范围内生命低于50%的友军每秒恢复相当于淬羽赫默攻击力5%的生命，且其中每个干员低于50%生命时仅一次立刻获得淬羽赫默生命上限35%的屏障，【莱茵生命】干员的效果翻倍"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +62",
    "effect": "[丰润羽翼] 攻击范围内生命低于50%的友军每秒恢复相当于淬羽赫默攻击力5%的生命，且其中每个干员低于50%生命时仅一次立刻获得淬羽赫默生命上限50%的屏障，【莱茵生命】干员的效果翻倍"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_slent2"
 },
 "uniequip_003_heyak": {
  "id": "uniequip_003_heyak",
  "operatorId": "t8_52",
  "operatorName": "霍尔海雅",
  "name": "羽蛇的时间博物馆",
  "type": "CCR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +105 / 攻击力 +32 / 防御力 +15",
    "effect": "普通攻击命中精英或领袖敌人时获得1点技力"
   },
   {
    "lv": 2,
    "stats": "生命值 +125 / 攻击力 +40 / 防御力 +20",
    "effect": "[曾有羽翼] 攻击范围内所有生命值高于60%的敌人失重，生命值低于50%的敌人获得10%的【法术脆弱】"
   },
   {
    "lv": 3,
    "stats": "生命值 +140 / 攻击力 +45 / 防御力 +25",
    "effect": "[曾有羽翼] 攻击范围内所有生命值高于50%的敌人失重，生命值低于50%的敌人获得20%的【法术脆弱】"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_heyak"
 },
 "uniequip_003_hodrer": {
  "id": "uniequip_003_hodrer",
  "operatorId": "t8_54",
  "operatorName": "赫德雷",
  "name": "笔迹",
  "type": "CRU-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +300 / 攻击力 +110",
    "effect": "对被阻挡的敌人伤害提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +350 / 攻击力 +140",
    "effect": "[及锋而试] 攻击敌人时攻击力提升至120%，若目标处于晕眩、束缚则改为提升至150%，且对阻挡的敌人首次造成伤害时对其造成1.5秒晕眩效果"
   },
   {
    "lv": 3,
    "stats": "生命值 +400 / 攻击力 +160",
    "effect": "[及锋而试] 攻击敌人时攻击力提升至130%，若目标处于晕眩、束缚则改为提升至160%，且对阻挡的敌人首次造成伤害时对其造成2.5秒晕眩效果"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_hodrer"
 },
 "uniequip_003_cgbird": {
  "id": "uniequip_003_cgbird",
  "operatorId": "t8_55",
  "operatorName": "夜莺",
  "name": "“莺歌”",
  "type": "RIN-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击速度 +5",
    "effect": "同时恢复四个友方单位的生命"
   },
   {
    "lv": 2,
    "stats": "生命值 +195 / 攻击速度 +6",
    "effect": "[转瞬即逝的幻影] 可以使用幻影。幻影无法攻击和阻挡敌人，拥有75法术抗性，30%的物理闪避，并且更容易吸引敌人的攻击，同时每秒流失3%的最大生命；夜莺部署时获得3个幻影"
   },
   {
    "lv": 3,
    "stats": "生命值 +220 / 攻击速度 +7",
    "effect": "[转瞬即逝的幻影] 可以使用幻影。幻影无法攻击和阻挡敌人，拥有75法术抗性，40%的物理闪避，并且更容易吸引敌人的攻击，同时每秒流失3%的最大生命；夜莺部署时获得3个幻影"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_cgbird"
 },
 "uniequip_003_irene": {
  "id": "uniequip_003_irene",
  "operatorId": "t8_57",
  "operatorName": "艾丽妮",
  "name": "审判官口粮",
  "type": "SWO-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +50 / 攻击速度 +5",
    "effect": "技能造成的伤害提升10%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +65 / 攻击速度 +6",
    "effect": "[审判之火] 对敌人造成物理伤害时有50%概率无视其50%防御力，对空中单位概率提升至100%，技能期间若击倒空中单位，技能结束时获得4点技力"
   },
   {
    "lv": 3,
    "stats": "攻击力 +80 / 攻击速度 +7",
    "effect": "[审判之火] 对敌人造成物理伤害时有50%概率无视其55%防御力，对空中单位概率提升至100%，技能期间若击倒空中单位，技能结束时获得6点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_irene"
 },
 "uniequip_003_shu": {
  "id": "uniequip_003_shu",
  "operatorId": "t8_59",
  "operatorName": "黍",
  "name": "好时节",
  "type": "GUA-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +190 / 攻击力 +25 / 防御力 +40",
    "effect": "受到的伤害减少15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +240 / 攻击力 +33 / 防御力 +48",
    "effect": "[天有四时] 场上有三名不同职业干员时所有干员生命上限+14%、三名相同职业干员时所有干员攻击速度+14，编队中有四名【岁】干员时所有干员攻击力+14%且4秒获得1点技力；上述三个条件达成两种或以上时，则额外使所有干员攻击力+3%"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +40 / 防御力 +55",
    "effect": "[天有四时] 场上有三名不同职业干员时所有干员生命上限+16%、三名相同职业干员时所有干员攻击速度+16，编队中有四名【岁】干员时所有干员攻击力+16%且4秒获得1点技力；上述三个条件达成两种或以上时，则额外使所有干员攻击力+5%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_shu"
 },
 "uniequip_003_vvana": {
  "id": "uniequip_003_vvana",
  "operatorId": "t8_60",
  "operatorName": "薇薇安娜",
  "name": "“最后一行”",
  "type": "AFT-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +240 / 攻击力 +30 / 防御力 +30",
    "effect": "自身阻挡的敌人受到10%的法术脆弱效果"
   },
   {
    "lv": 2,
    "stats": "生命值 +280 / 攻击力 +38 / 防御力 +38",
    "effect": "[散华] 攻击精英或领袖敌人时，有23%概率获得一层仅抵挡近战攻击的护盾（最多1层）"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +45 / 防御力 +45",
    "effect": "[散华] 攻击精英或领袖敌人时，有25%概率获得一层仅抵挡近战攻击的护盾（最多2层）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_vvana"
 },
 "uniequip_003_lmlee": {
  "id": "uniequip_003_lmlee",
  "operatorId": "t8_62",
  "operatorName": "老鲤",
  "name": "“但思善恶”",
  "type": "MER-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +57 / 防御力 +35",
    "effect": "每次特性消耗费用时攻击力+4%，最多可以叠加5次"
   },
   {
    "lv": 2,
    "stats": "攻击力 +69 / 防御力 +43",
    "effect": "[和气生财] 老鲤阻挡目标时，使其攻击速度-17，且自身攻击速度+17；当周围八格内仅存在一个敌人时效果翻倍"
   },
   {
    "lv": 3,
    "stats": "攻击力 +76 / 防御力 +50",
    "effect": "[和气生财] 老鲤阻挡目标时，使其攻击速度-20，且自身攻击速度+20；当周围八格内仅存在一个敌人时效果翻倍"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_lmlee"
 },
 "uniequip_003_bgsnow": {
  "id": "uniequip_003_bgsnow",
  "operatorId": "t8_65",
  "operatorName": "鸿雪",
  "name": "仪式感",
  "type": "ARC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +80 / 防御力 +10 / 再部署 -25",
    "effect": "再部署时间减少"
   },
   {
    "lv": 2,
    "stats": "攻击力 +100 / 防御力 +13 / 再部署 -25",
    "effect": "[弱点速记] “打字机”的攻击会使命中目标的防御力下降23%，持续4秒；若“打字机”放在鸿雪周围八格则效果提升至28%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +120 / 防御力 +16 / 再部署 -25",
    "effect": "[弱点速记] “打字机”的攻击会使命中目标的防御力下降28%，持续4秒；若“打字机”放在鸿雪周围八格则效果提升至33%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_bgsnow"
 },
 "uniequip_003_logos": {
  "id": "uniequip_003_logos",
  "operatorId": "t8_70",
  "operatorName": "逻各斯",
  "name": "《语义范式百科》",
  "type": "CCR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +35 / 法术抗性 +5",
    "effect": "普通攻击命中精英或领袖敌人时获得1点技力"
   },
   {
    "lv": 2,
    "stats": "攻击力 +50 / 法术抗性 +5",
    "effect": "[语汇演化] 对一个目标发起攻击时，有40%几率额外对攻击范围内两个随机目标造成相当于攻击力63%的法术伤害并使其停顿0.8秒"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 法术抗性 +5",
    "effect": "[语汇演化] 对一个目标发起攻击时，有40%几率额外对攻击范围内两个随机目标造成相当于攻击力65%的法术伤害并使其停顿0.8秒"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_logos"
 },
 "uniequip_003_pallas": {
  "id": "uniequip_003_pallas",
  "operatorId": "t8_75",
  "operatorName": "帕拉斯",
  "name": "“赫里亚之辉”",
  "type": "INS-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +40 / 攻击速度 +3",
    "effect": "可以额外部署在远程位"
   },
   {
    "lv": 2,
    "stats": "攻击力 +50 / 攻击速度 +4",
    "effect": "[女神的振奋] 每攻击一名敌人时为自身与身前一格的我方干员恢复50点生命值并使所有【米诺斯】干员额外恢复25点生命值"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 攻击速度 +5",
    "effect": "[女神的振奋] 每攻击一名敌人时为自身与身前一格的我方干员恢复60点生命值并使所有【米诺斯】干员额外恢复40点生命值"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_pallas"
 },
 "uniequip_002_mcnist": {
  "id": "uniequip_002_mcnist",
  "operatorId": "t8_73",
  "operatorName": "机械师",
  "name": "机械师特勤证章",
  "type": "SO-α",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +60 / 防御力 +40",
    "effect": "在【沉沦者的黑流树海】中，攻击被自身或召唤物阻挡的敌人时攻击力提升至150%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +80 / 防御力 +60",
    "effect": "[结构性原理] 可以使用一个持续30秒的结构性原理，拥有独立的再部署时间；在【沉沦者的黑流树海】中，结构性原理的持续时间无限"
   },
   {
    "lv": 3,
    "stats": "攻击力 +100 / 防御力 +80",
    "effect": "[结构性原理] 可以使用一个持续30秒的结构性原理，拥有独立的再部署时间；在【沉沦者的黑流树海】中，结构性原理的持续时间无限，5秒内未受到伤害后每秒获得4%最大生命的屏障（上限为最大生命的20%）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_mcnist"
 },
 "uniequip_004_gnosis": {
  "id": "uniequip_004_gnosis",
  "operatorId": "gnosis",
  "operatorName": "灵知",
  "name": "灵知特限证章",
  "type": "ISW-α",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击力 +35",
    "effect": "在集成战略中，自身在场时，处于寒冷、冻结的敌人每0.5秒受到灵知攻击力50%的法术伤害"
   },
   {
    "lv": 2,
    "stats": "生命值 +90 / 攻击力 +45",
    "effect": "[坚冰] 攻击造成1秒寒冷；在集成战略中，在场时全场寒冷的敌人受到25%的脆弱，冻结的敌人脆弱效果提升至2倍；其他【谢拉格】干员每次开启技能后，对攻击范围内的敌人造成3秒的寒冷"
   },
   {
    "lv": 3,
    "stats": "生命值 +100 / 攻击力 +60",
    "effect": "[坚冰] 攻击造成1秒寒冷；在集成战略中，在场时全场寒冷的敌人受到30%的脆弱，冻结的敌人脆弱效果提升至2倍，寒冷或冻结状态下的敌人每秒受到的脆弱提升5%，最高提升至80%；其他【谢拉格】干员每次开启技能后，对攻击范围内的敌人造成4秒的寒冷"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_004_gnosis"
 },
 "uniequip_004_archet": {
  "id": "uniequip_004_archet",
  "operatorId": "archet",
  "operatorName": "空弦",
  "name": "空弦特限证章",
  "type": "ISW-α",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +32 / 攻击速度 +6",
    "effect": "在集成战略中，每有一个携带攻击回复技能的干员在场，空弦攻击距离+1（最高提升至+3）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +45 / 攻击速度 +7",
    "effect": "[兰登战术] 在场时所有【狙击】干员的攻击回复技能每2.5秒回复1点技力；在集成战略中，所有干员的攻击回复技能都享受该效果且能被空弦的攻击回复技力"
   },
   {
    "lv": 3,
    "stats": "攻击力 +55 / 攻击速度 +8",
    "effect": "[兰登战术] 在场时所有【狙击】干员的攻击回复技能每2.5秒回复1点技力；在集成战略中，所有干员的攻击回复技能都享受该效果且能被空弦的攻击回复技力，所有干员的攻击回复技能持续时间内攻击力+50%"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_004_archet"
 },
 "uniequip_004_mizuki": {
  "id": "uniequip_004_mizuki",
  "operatorId": "char_437_mizuki",
  "operatorName": "水月",
  "name": "水月特限证章",
  "type": "ISW-α",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +140 / 攻击力 +85",
    "effect": "在集成战略中，攻击速度+50，每秒恢复4%生命值"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +110",
    "effect": "[创伤性癔症] 攻击时对攻击目标中生命值最少的敌人额外造成相当于攻击力50%的法术伤害；在集成战略中，目标数+1并将其大力地拖拽至面前"
   },
   {
    "lv": 3,
    "stats": "生命值 +240 / 攻击力 +125",
    "effect": "[创伤性癔症] 攻击时对攻击目标中生命值最少的敌人额外造成相当于攻击力50%的法术伤害；在集成战略中，目标数+1并将其大力地拖拽至面前，技能期间目标数再+2"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_004_mizuki"
 },
 "uniequip_004_dusk": {
  "id": "uniequip_004_dusk",
  "operatorId": "char_2015_dusk",
  "operatorName": "夕",
  "name": "夕特限证章",
  "type": "ISW-α",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +48 / 攻击速度 +5",
    "effect": "在集成战略中，额外攻击一个目标"
   },
   {
    "lv": 2,
    "stats": "攻击力 +62 / 攻击速度 +8",
    "effect": "[点睛] 部署后首次攻击敌人时，在目标位置（可部署地面）召唤“小自在”（持续25秒）；在集成战略中，“小自在”生成时获得1层护盾，攻击时附带夕100%攻击力的法术伤害"
   },
   {
    "lv": 3,
    "stats": "攻击力 +74 / 攻击速度 +10",
    "effect": "[点睛] 部署后首次攻击敌人时，在目标位置（可部署地面）召唤“小自在”（持续25秒）；在集成战略中，“小自在”生成时获得1层护盾，攻击时附带夕100%攻击力的法术伤害；携带夕时，所有干员首次攻击时在目标所在位置召唤一个“小自在”"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_004_dusk"
 },
 "uniequip_004_aglina": {
  "id": "uniequip_004_aglina",
  "operatorId": "char_291_aglina",
  "operatorName": "安洁莉娜",
  "name": "安洁莉娜特限证章",
  "type": "ISW-α",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +35 / 攻击速度 +5",
    "effect": "在集成战略中，在场时全场敌人重量额外-1"
   },
   {
    "lv": 2,
    "stats": "攻击力 +51 / 攻击速度 +6",
    "effect": "[加速力场] 全场友方单位攻速+7；在集成战略中，在场时全场处于失衡、浮空状态的敌人每0.5秒受到安洁莉娜40%攻击力的法术伤害"
   },
   {
    "lv": 3,
    "stats": "攻击力 +65 / 攻击速度 +7",
    "effect": "[加速力场] 全场友方单位攻速+7；在集成战略中，在场时全场处于失衡、浮空状态的敌人每0.5秒受到安洁莉娜60%攻击力的法术伤害；安洁莉娜开启技能期间攻击使目标浮空3秒，且攻击浮空状态目标时使其浮空时间刷新"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_004_aglina"
 },
 "uniequip_004_ghost2": {
  "id": "uniequip_004_ghost2",
  "operatorId": "char_1023_ghost2",
  "operatorName": "归溟幽灵鲨",
  "name": "归溟幽灵鲨特限证章",
  "type": "ISW-α",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +240 / 攻击力 +40",
    "effect": "在集成战略中，自身和<替身>造成的物理和法术伤害提升40%，受到的物理和法术伤害减少40%"
   },
   {
    "lv": 2,
    "stats": "生命值 +275 / 攻击力 +57",
    "effect": "[拥抱自我] <替身>使周围敌人移动速度-40%且每秒造成相当于40%攻击力的法术伤害；在集成战略中，<替身>每秒额外造成一次100%攻击力的法术伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +70",
    "effect": "[拥抱自我] <替身>使周围敌人移动速度-40%且每秒造成相当于40%攻击力的法术伤害；在集成战略中，<替身>每秒额外造成一次160%攻击力的法术伤害；周围8格地面上的其他干员被击倒时，若归溟幽灵鲨未处于<替身>状态则仅一次使该干员在8秒内生命值不会低于1，期间其周围敌人也受到与<替身>周围相同的效果，随后归溟幽灵鲨切换成<替身>作战，并在自身再次替换<替身>后刷新以上效果"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_004_ghost2"
 },
 "uniequip_004_pasngr": {
  "id": "uniequip_004_pasngr",
  "operatorId": "char_472_pasngr",
  "operatorName": "异客",
  "name": "异客特限证章",
  "type": "RA-α",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +70",
    "effect": "在生息演算中，友方单位受到来自自然环境的伤害-100%，自身攻击力+60%，每秒获得1点技力"
   },
   {
    "lv": 2,
    "stats": "生命值 +130 / 攻击力 +80",
    "effect": "[机理分析] 攻击命中生命值在80%以上的敌人时，3秒内异客对其造成的伤害提升20%；在生息演算中，每12秒选择场上4个目标进行雷击（密集的目标更易被选中），对范围内所有单位造成异客攻击力400%的法术伤害，并获得该范围内的视野12秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +90",
    "effect": "[机理分析] 攻击命中生命值在80%以上的敌人时，3秒内异客对其造成的伤害提升20%；在生息演算中，每10秒选择场上5个目标进行雷击（密集的目标更易被选中），对范围内所有单位造成异客攻击力500%的法术伤害，并获得该范围内的视野12秒，使命中的友方单位获得2点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_004_pasngr"
 },
 "uniequip_004_mlyss": {
  "id": "uniequip_004_mlyss",
  "operatorId": "char_249_mlyss",
  "operatorName": "缪尔赛思",
  "name": "“缪尔赛思和朋友们”",
  "type": "TAC-Δ",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +50 / 攻击力 +56",
    "effect": "自身与援军造成伤害时附带相当于12%伤害的侵蚀损伤"
   },
   {
    "lv": 2,
    "stats": "生命值 +65 / 攻击力 +76",
    "effect": "[净水即生命] 可召唤流形来复制待部署干员的大部分属性（生命上限、攻击、防御、法抗、阻挡数、攻击间隔、攻击范围、伤害类型、根据近/远程位获得特殊特性）协助作战，其被击败后会在25秒后自动刷新；缪尔赛思或流形攻击范围内有敌人侵蚀损伤爆发后，对其造成相当于缪尔赛思攻击力200%元素伤害且流形获得45点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +70 / 攻击力 +90",
    "effect": "[净水即生命] 可召唤流形来复制待部署干员的全部属性（生命上限、攻击、防御、法抗、阻挡数、攻击间隔、攻击范围、伤害类型、根据近/远程位获得特殊特性）协助作战，其被击败后会在25秒后自动刷新；缪尔赛思或流形攻击范围内有敌人侵蚀损伤爆发后，对其造成相当于缪尔赛思攻击力400%元素伤害且流形获得80点技力"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_004_mlyss"
 },
 "uniequip_003_rosmon": {
  "id": "uniequip_003_rosmon",
  "operatorId": "char_391_rosmon",
  "operatorName": "迷迭香",
  "name": "迷迭香特限证章",
  "type": "ISW-α",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +45 / 攻击速度 +5",
    "effect": "在集成战略中，攻击额外造成一次攻击力100%的法术伤害"
   },
   {
    "lv": 2,
    "stats": "攻击力 +70 / 攻击速度 +6 / max_deploy_count +18",
    "effect": "[感知稳定] 部署后随机选择一名在场的【术师】干员，自身和其的攻击力+8%；在集成战略中，迷迭香可同时享受【术师】收藏品加成，部署【狙击】【术师】干员时在该干员范围内召唤1个战术装备"
   },
   {
    "lv": 3,
    "stats": "攻击力 +90 / 攻击速度 +7 / max_deploy_count +18",
    "effect": "[感知稳定] 部署后随机选择一名在场的【术师】干员，自身和其的攻击力+8%；在集成战略中，迷迭香可同时享受【术师】收藏品加成，部署【狙击】【术师】干员时在该干员范围内召唤1个具有特殊效果且属性更强的战术装备"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_rosmon"
 },
 "uniequip_003_pepe": {
  "id": "uniequip_003_pepe",
  "operatorId": "char_4058_pepe",
  "operatorName": "佩佩",
  "name": "佩佩特限证章",
  "type": "RA-α",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +250 / 攻击力 +50 / 防御力 +80",
    "effect": "在生息演算中，若携带资源，则再部署时间大幅度减少"
   },
   {
    "lv": 2,
    "stats": "生命值 +312 / 攻击力 +67 / 防御力 +115",
    "effect": "[弥漫莲香] 在场时，所有【近卫】干员的攻击力+16%，在生息演算中，部署时获得宝箱处的视野，每次攻击对所有近卫干员所在位置产生相当于攻击力50%的余震"
   },
   {
    "lv": 3,
    "stats": "生命值 +350 / 攻击力 +85 / 防御力 +135",
    "effect": "[弥漫莲香] 在场时，所有【近卫】干员的攻击力+16%，在生息演算中，部署时获得宝箱处的视野，每次攻击对所有近卫干员所在位置产生相当于攻击力50%的余震，主目标为资源时，对所有相连的资源也产生一次相当于攻击力50%的余震（最多触发10次）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_pepe"
 },
 "uniequip_004_ebnhlz": {
  "id": "uniequip_004_ebnhlz",
  "operatorId": "t8_42",
  "operatorName": "黑键",
  "name": "朽坏传承",
  "type": "MSC-Δ",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +76 / 法术抗性 +4",
    "effect": "造成法术伤害时附带相当于8%伤害的凋亡损伤"
   },
   {
    "lv": 2,
    "stats": "攻击力 +102 / 法术抗性 +5",
    "effect": "[倚音] 若攻击目标周围没有其他敌人，攻击对其额外造成相当于攻击力24%的法术伤害；若攻击目标处于凋亡损伤爆发期间，攻击对其额外造成相当于攻击力20%的元素伤害"
   },
   {
    "lv": 3,
    "stats": "攻击力 +124 / 法术抗性 +5",
    "effect": "[倚音] 若攻击目标周围没有其他敌人，攻击对其额外造成相当于攻击力30%的法术伤害；若攻击目标处于凋亡损伤爆发期间，攻击对其额外造成相当于攻击力30%的元素伤害"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_004_ebnhlz"
 },
 "uniequip_004_zumama": {
  "id": "uniequip_004_zumama",
  "operatorId": "t8_47",
  "operatorName": "森蚺",
  "name": "森蚺特限证章",
  "type": "RA-α",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +280 / 攻击力 +80",
    "effect": "在生息演算中，拥有食物效果时可以回复技力，且开启技能时会吸引大范围的敌人走向自身所在位置"
   },
   {
    "lv": 2,
    "stats": "生命值 +340 / 攻击力 +110",
    "effect": "[愈战愈勇] 阻挡敌人时技力回复速度+0.2/秒；在生息演算中，阻挡敌人时技力回复速度+0.4/秒，技能期间阻挡数+1且可同时攻击阻挡的所有敌人，被阻挡的敌人受到20%的【物理脆弱】"
   },
   {
    "lv": 3,
    "stats": "生命值 +380 / 攻击力 +130",
    "effect": "[愈战愈勇] 阻挡敌人时技力回复速度+0.2/秒；在生息演算中，阻挡敌人时技力回复速度+0.4/秒，技能期间阻挡数+2且可同时攻击阻挡的所有敌人，被阻挡的敌人受到40%的【物理脆弱】"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_004_zumama"
 },
 "uniequip_004_heyak": {
  "id": "uniequip_004_heyak",
  "operatorId": "t8_52",
  "operatorName": "霍尔海雅",
  "name": "霍尔海雅特限证章",
  "type": "ISW-α",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +55",
    "effect": "在集成战略中，无视目标10点法术抗性，每个敌人首次进入目标点所在地块时，恢复自身30%的技力"
   },
   {
    "lv": 2,
    "stats": "生命值 +120 / 攻击力 +70",
    "effect": "[传承终焉] 攻击空中敌人时攻击力提升至140%，并使其特殊能力失效4秒；在集成战略中，首次部署获得1点临时目标生命值；每次部署后，首次有敌人进入目标点所在地块时，场上所有敌人浮空15秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +130 / 攻击力 +80",
    "effect": "[传承终焉] 攻击空中敌人时攻击力提升至145%，并使其特殊能力失效5秒；在集成战略中，首次部署获得1点临时目标生命值；每次部署后，首次有敌人进入目标点所在地块时，场上所有敌人浮空15秒；自身技能会对敌人及其周围的目标同时造成浮空效果和伤害效果"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_004_heyak"
 },
 "uniequip_004_irene": {
  "id": "uniequip_004_irene",
  "operatorId": "t8_57",
  "operatorName": "艾丽妮",
  "name": "艾丽妮特限证章",
  "type": "ISW-α",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +240 / 攻击力 +40",
    "effect": "在集成战略中，再部署时间-60%，部署后立即获得8点技力"
   },
   {
    "lv": 2,
    "stats": "生命值 +260 / 攻击力 +50",
    "effect": "[审判之火] 对敌人造成物理伤害时有50%概率无视其50%防御力，对空中单位概率提升至100%；在集成战略中，技能范围内空中敌人受到的物理伤害提升100%，此范围内部署其他干员时，使其中的地面敌人浮空3秒；自身撤退时范围内效果持续生效"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +65",
    "effect": "[审判之火] 对敌人造成物理伤害时有50%概率无视其50%防御力，对空中单位概率提升至100%；在集成战略中，技能范围内空中敌人受到的物理伤害提升140%，此范围内部署其他干员时，使其中的地面敌人浮空3秒；自身撤退时此范围内效果持续生效，范围内敌人结束浮空状态时，若满足部署条件，待部署区的艾丽妮立即部署至原位置开启技能（不消耗费用）"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_004_irene"
 },
 "uniequip_003_thorns": {
  "id": "uniequip_003_thorns",
  "operatorId": "t8_58",
  "operatorName": "棘刺",
  "name": "沙蚀",
  "type": "LOR-Δ",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击力 +60 / 攻击速度 +5",
    "effect": "造成伤害时附带相当于10%伤害的神经损伤"
   },
   {
    "lv": 2,
    "stats": "生命值 +120 / 攻击力 +69 / 攻击速度 +6",
    "effect": "[神经腐蚀] 攻击使目标中毒，在3秒内每秒受到200点法术伤害（对会远程攻击的目标伤害加倍）。如果敌方单位处于神经损伤爆发期间，中毒伤害变为2倍且类型改为元素伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +75 / 攻击速度 +7",
    "effect": "[神经腐蚀] 攻击使目标中毒，在3秒内每秒受到300点法术伤害（对会远程攻击的目标伤害加倍）。如果敌方单位处于神经损伤爆发期间，中毒伤害变为2.5倍且类型改为元素伤害"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_003_thorns"
 },
 "uniequip_002_vvana": {
  "id": "uniequip_002_vvana",
  "operatorId": "t8_60",
  "operatorName": "薇薇安娜",
  "name": "目不能及之处",
  "type": "AFT-Δ",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +240 / 攻击力 +30",
    "effect": "攻击灼燃损伤爆发期间的目标时额外造成攻击力15%的元素伤害"
   },
   {
    "lv": 2,
    "stats": "生命值 +340 / 攻击力 +48",
    "effect": "[燃烛施明] 造成的法术伤害+8%，受到的物理和法术伤害-8%，攻击附带相当于5%伤害的灼燃损伤。攻击范围内存在精英或领袖敌人时，该效果提升至2倍"
   },
   {
    "lv": 3,
    "stats": "生命值 +420 / 攻击力 +60",
    "effect": "[燃烛施明] 造成的法术伤害+8%，受到的物理和法术伤害-8%，攻击附带相当于9%伤害的灼燃损伤。攻击范围内存在精英或领袖敌人时，该效果提升至2倍"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_vvana"
 },
 "uniequip_002_logos": {
  "id": "uniequip_002_logos",
  "operatorId": "t8_70",
  "operatorName": "逻各斯",
  "name": "来自河谷的笔盒",
  "type": "CCR-Δ",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +36",
    "effect": "造成法术伤害时附带相当于8%伤害的凋亡损伤"
   },
   {
    "lv": 2,
    "stats": "生命值 +140 / 攻击力 +54",
    "effect": "[语汇演化] 对一个目标发起攻击时，有50%几率额外对攻击范围内一个随机目标造成相当于攻击力60%的法术伤害并使其停顿0.8秒，若该随机目标处于凋亡损伤爆发期间则同时造成相当于攻击力40%的元素伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +170 / 攻击力 +67",
    "effect": "[语汇演化] 对一个目标发起攻击时，有60%几率额外对攻击范围内一个随机目标造成相当于攻击力60%的法术伤害并使其停顿0.8秒，若该随机目标处于凋亡损伤爆发期间则同时造成相当于攻击力60%的元素伤害"
   }
  ],
  "source": "https://closure.wiki/zh-cn/modules/uniequip_002_logos"
 },
 "uniequip_002_angel": {
  "id": "uniequip_002_angel",
  "operatorId": "char_103_angel",
  "operatorName": "能天使",
  "name": "能天使的杰作",
  "type": "MAR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +110 / 攻击力 +27",
    "effect": "攻击空中单位时攻击力提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +160 / 攻击力 +35",
    "effect": "攻击空中单位时攻击力提升至110% [天使的祝福] 攻击力+6%，生命上限+10%。置入战场后这个效果会同样赋予给两名随机友方单位"
   },
   {
    "lv": 3,
    "stats": "生命值 +190 / 攻击力 +41",
    "effect": "攻击空中单位时攻击力提升至110% [天使的祝福] 攻击力+8%，生命上限+14%。置入战场后这个效果会同样赋予给两名随机友方单位"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_angel": {
  "id": "uniequip_003_angel",
  "operatorId": "char_103_angel",
  "operatorName": "能天使",
  "name": "欢迎光临，企鹅物流",
  "type": "MAR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +26 / 防御力 +26",
    "effect": "范围内存在地面敌人时攻击速度+8"
   },
   {
    "lv": 2,
    "stats": "攻击力 +37 / 防御力 +37",
    "effect": "范围内存在地面敌人时攻击速度+8 [快速弹匣] 攻击速度+12；连续造成伤害时逐渐无视敌人防御力，最高无视150点防御力（每次造成伤害提升6点），5秒内未攻击则失去加成"
   },
   {
    "lv": 3,
    "stats": "攻击力 +43 / 防御力 +43",
    "effect": "范围内存在地面敌人时攻击速度+8 [快速弹匣] 攻击速度+12；连续造成伤害时逐渐无视敌人防御力，最高无视250点防御力（每次造成伤害提升10点），5秒内未攻击则失去加成"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_swire2": {
  "id": "uniequip_002_swire2",
  "operatorId": "char_1033_swire2",
  "operatorName": "琳琅诗怀雅",
  "name": "“金币辉煌”",
  "type": "MER-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +130 / 攻击力 +25 / 防御力 +35",
    "effect": "再部署时间减少，撤退时不返还部署费用，在场时每3秒消耗2点部署费用（不足时自动撤退）"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +35 / 防御力 +43",
    "effect": "再部署时间减少，撤退时不返还部署费用，在场时每3秒消耗2点部署费用（不足时自动撤退） [大买家] 开启技能时获得1枚金币（可用于技能消耗），技能期间每次特性消耗费用时获得1枚金币，并提升自身5%的攻击力（最多叠加8次）"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +40 / 防御力 +50",
    "effect": "再部署时间减少，撤退时不返还部署费用，在场时每3秒消耗2点部署费用（不足时自动撤退） [大买家] 开启技能时获得2枚金币（可用于技能消耗），技能期间每次特性消耗费用时获得1枚金币，并提升自身5%的攻击力（最多叠加8次）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_swire2": {
  "id": "uniequip_003_swire2",
  "operatorId": "char_1033_swire2",
  "operatorName": "琳琅诗怀雅",
  "name": "诗怀雅的龙门美食指南",
  "type": "MER-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +57 / 防御力 +44",
    "effect": "每次特性消耗费用时攻击力+4%，最多可以叠加5次"
   },
   {
    "lv": 2,
    "stats": "攻击力 +71 / 防御力 +53",
    "effect": "每次特性消耗费用时攻击力+4%，最多可以叠加5次 [破财消灾] 受到致命伤害时，若费用足够则消耗5点部署费用使生命恢复到70%，每次触发该天赋时消耗的费用增加5点"
   },
   {
    "lv": 3,
    "stats": "攻击力 +81 / 防御力 +60",
    "effect": "每次特性消耗费用时攻击力+4%，最多可以叠加5次 [破财消灾] 受到致命伤害时，若费用足够则消耗3点部署费用使生命恢复到70%，每次触发该天赋时消耗的费用增加3点"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_004_swire2": {
  "id": "uniequip_004_swire2",
  "operatorId": "char_1033_swire2",
  "operatorName": "琳琅诗怀雅",
  "name": "琳琅诗怀雅特限证章",
  "type": "ISW-A",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +45",
    "effect": "在集成战略中，部署和在场消耗的部署费用-30%，自身每消耗1点费用会令正在再部署中剩余时间最短的干员再部署时间-2秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +260 / 攻击力 +65",
    "effect": "在集成战略中，部署和在场消耗的部署费用-30%，自身每消耗1点费用会令正在再部署中剩余时间最短的干员再部署时间-2秒 [大买家] 开启技能时获得1枚金币（可用于技能消耗），技能期间每次特性消耗费用时获得1枚金币，并提升自身4%的攻击力（最多叠加8次），在集成战略中金币上限+5，特性消耗费用时额外获得1枚金币并叠加2次攻击力"
   },
   {
    "lv": 3,
    "stats": "生命值 +320 / 攻击力 +80",
    "effect": "在集成战略中，部署和在场消耗的部署费用-30%，自身每消耗1点费用会令正在再部署中剩余时间最短的干员再部署时间-2秒 [大买家] 开启技能时获得1枚金币（可用于技能消耗），技能期间每次特性消耗费用时获得1枚金币，并提升自身4%的攻击力（最多叠加8次），在集成战略中金币上限+5，每有1源石锭攻击力叠加上限+1次（最多60次），特性消耗费用时额外获得1枚金币并叠加3次攻击力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_rmixer": {
  "id": "uniequip_002_rmixer",
  "operatorId": "char_4194_rmixer",
  "operatorName": "信仰搅拌机",
  "name": "毛刷套装",
  "type": "SPT-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +210 / 攻击力 +40 / 防御力 +30",
    "effect": "攻击范围内敌人的隐匿效果失效"
   },
   {
    "lv": 2,
    "stats": "生命值 +250 / 攻击力 +48 / 防御力 +37",
    "effect": "攻击范围内敌人的隐匿效果失效 [扫射迎宾仪礼] 每次造成伤害使自身10秒内防御力+40，攻击速度+4，最多可叠加3层"
   },
   {
    "lv": 3,
    "stats": "生命值 +280 / 攻击力 +54 / 防御力 +43",
    "effect": "攻击范围内敌人的隐匿效果失效 [扫射迎宾仪礼] 每次造成伤害使自身10秒内防御力+50，攻击速度+5，最多可叠加3层；层数叠满时，使场上所有【拉特兰】干员的攻击速度不会低于战斗开始时的攻击速度"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_rmixer": {
  "id": "uniequip_003_rmixer",
  "operatorId": "char_4194_rmixer",
  "operatorName": "信仰搅拌机",
  "name": "“老朋友”",
  "type": "SPT-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +60 / 防御力 +50",
    "effect": "攻击距离+1（不受技能攻击范围变化影响）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +68 / 防御力 +57",
    "effect": "攻击距离+1（不受技能攻击范围变化影响） [架盾送客仪礼] 若5秒内未主动攻击，获得相当于生命上限15%的屏障，失去屏障后重新计时；拥有来自自身的屏障时攻击力+8%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +74 / 防御力 +63",
    "effect": "攻击距离+1（不受技能攻击范围变化影响） [架盾送客仪礼] 若5秒内未主动攻击，获得相当于生命上限20%的屏障，失去屏障后重新计时；拥有来自自身的屏障时攻击力+15%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_mostma": {
  "id": "uniequip_002_mostma",
  "operatorId": "char_213_mostma",
  "operatorName": "莫斯提马",
  "name": "锁与匙之家",
  "type": "SPC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "部署费用 -8 / 攻击力 +51 / 攻击速度 +5",
    "effect": "部署费用减少"
   },
   {
    "lv": 2,
    "stats": "部署费用 -8 / 攻击力 +68 / 攻击速度 +6",
    "effect": "部署费用减少 [主观缓时] 攻击范围内的敌人移动速度-25%，攻击范围外的敌人移动速度-10%（不受技能影响）"
   },
   {
    "lv": 3,
    "stats": "部署费用 -8 / 攻击力 +82 / 攻击速度 +7",
    "effect": "部署费用减少 [主观缓时] 攻击范围内的敌人移动速度-30%，攻击范围外的敌人移动速度-18%（不受技能影响）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_mostma": {
  "id": "uniequip_003_mostma",
  "operatorId": "char_213_mostma",
  "operatorName": "莫斯提马",
  "name": "资深万国信使定制斗篷",
  "type": "SPC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +55",
    "effect": "攻击范围扩大"
   },
   {
    "lv": 2,
    "stats": "生命值 +165 / 攻击力 +68",
    "effect": "攻击范围扩大 [技力光环·术师] 在场时所有【术师】干员的技力自然回复速度+0.5/秒，自身提高至+0.7/秒（同类效果取最高）"
   },
   {
    "lv": 3,
    "stats": "生命值 +190 / 攻击力 +80",
    "effect": "攻击范围扩大 [技力光环·术师] 在场时所有【术师】干员的技力自然回复速度+0.6/秒，自身提高至+0.9/秒（同类效果取最高）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_ines": {
  "id": "uniequip_002_ines",
  "operatorId": "char_4087_ines",
  "operatorName": "伊内丝",
  "name": "角部“护理”套组",
  "type": "AGE-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +20",
    "effect": "首次撤退再部署时间额外减少35%"
   },
   {
    "lv": 2,
    "stats": "生命值 +200 / 攻击力 +30",
    "effect": "首次撤退再部署时间额外减少35% [影织] 对每个敌人首次造成伤害后，使目标束缚5秒并偷取其100点攻击力（持续至目标被击倒或伊内丝离场）"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +35",
    "effect": "首次撤退再部署时间额外减少35% [影织] 对每个敌人首次造成伤害后，使目标束缚5秒并偷取其110点攻击力（持续至目标被击倒或伊内丝离场）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_bpipe": {
  "id": "uniequip_002_bpipe",
  "operatorId": "char_222_bpipe",
  "operatorName": "风笛",
  "name": "破城矛弹夹",
  "type": "CHG-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +50",
    "effect": "击杀敌人后获得2点部署费用，撤退时返还该次部署费用"
   },
   {
    "lv": 2,
    "stats": "生命值 +165 / 攻击力 +64",
    "effect": "击杀敌人后获得2点部署费用，撤退时返还该次部署费用 [军事传统] 编入队伍时所有【先锋】干员的初始技力+6，自身部署时额外获得2点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 攻击力 +73",
    "effect": "击杀敌人后获得2点部署费用，撤退时返还该次部署费用 [军事传统] 编入队伍时所有【先锋】干员的初始技力+6，自身部署时额外获得4点技力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_bpipe": {
  "id": "uniequip_003_bpipe",
  "operatorId": "char_222_bpipe",
  "operatorName": "风笛",
  "name": "“棍棒与口袋”",
  "type": "CHG-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +65 / 防御力 +13",
    "effect": "攻击生命值低于40%的敌人时攻击力提升至115%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +75 / 防御力 +17",
    "effect": "攻击生命值低于40%的敌人时攻击力提升至115% [精密填弹] 每次攻击有30%的概率攻击力提升至135%，且额外攻击一个目标"
   },
   {
    "lv": 3,
    "stats": "攻击力 +85 / 防御力 +20",
    "effect": "攻击生命值低于40%的敌人时攻击力提升至115% [精密填弹] 每次攻击有33%的概率攻击力提升至140%，且额外攻击一个目标"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_texas2": {
  "id": "uniequip_002_texas2",
  "operatorId": "char_1028_texas2",
  "operatorName": "缄默德克萨斯",
  "name": "蓝莓与黑巧",
  "type": "EXE-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +140 / 攻击力 +40",
    "effect": "周围四格没有友方干员时攻击力+10%"
   },
   {
    "lv": 2,
    "stats": "生命值 +160 / 攻击力 +53",
    "effect": "周围四格没有友方干员时攻击力+10% [德克萨斯传统] 被动技能持续时间内攻击力+25%，首次击倒敌人时回复所有生命并重新释放被动技能"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 攻击力 +65",
    "effect": "周围四格没有友方干员时攻击力+10% [德克萨斯传统] 被动技能持续时间内攻击力+28%，首次击倒敌人时回复所有生命并重新释放被动技能"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_texas2": {
  "id": "uniequip_003_texas2",
  "operatorId": "char_1028_texas2",
  "operatorName": "缄默德克萨斯",
  "name": "“新车和新生活”",
  "type": "EXE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +130 / 攻击力 +46",
    "effect": "撤退时返还大量该次部署费用"
   },
   {
    "lv": 2,
    "stats": "生命值 +150 / 攻击力 +62",
    "effect": "撤退时返还大量该次部署费用 [德克萨斯剑术] 每次部署后击倒一名敌人之前，攻击速度+12，受到的所有伤害降低30%，击倒一名敌人之后使当次再部署时间-10%"
   },
   {
    "lv": 3,
    "stats": "生命值 +160 / 攻击力 +69",
    "effect": "撤退时返还大量该次部署费用 [德克萨斯剑术] 每次部署后击倒一名敌人之前，攻击速度+15，受到的所有伤害降低30%，击倒一名敌人之后使当次再部署时间-20%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_hsguma": {
  "id": "uniequip_002_hsguma",
  "operatorId": "char_136_hsguma",
  "operatorName": "星熊",
  "name": "友人们的赠礼",
  "type": "PRO-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +50 / 防御力 +70 / 阻挡数 +1",
    "effect": "能够阻挡四个敌人"
   },
   {
    "lv": 2,
    "stats": "攻击力 +62 / 防御力 +90 / 阻挡数 +1",
    "effect": "能够阻挡四个敌人 [战术装甲] 获得30%的伤害抵挡，成功抵挡伤害后3秒内攻击力+20%（不叠加）"
   },
   {
    "lv": 3,
    "stats": "攻击力 +70 / 防御力 +100 / 阻挡数 +1",
    "effect": "能够阻挡四个敌人 [战术装甲] 获得32%的伤害抵挡，成功抵挡伤害后5秒内攻击力+35%（不叠加）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_hsguma": {
  "id": "uniequip_003_hsguma",
  "operatorId": "char_136_hsguma",
  "operatorName": "星熊",
  "name": "护身符",
  "type": "PRO-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +125 / 防御力 +85",
    "effect": "阻挡敌人时防御力+20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +165 / 防御力 +115",
    "effect": "阻挡敌人时防御力+20% [特种作战策略] 在场时所有友方【重装】职业干员的防御力提升9%，自身防御力额外提升4%"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 防御力 +140",
    "effect": "阻挡敌人时防御力+20% [特种作战策略] 在场时所有友方【重装】职业干员的防御力提升11%，自身防御力额外提升6%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_mudrok": {
  "id": "uniequip_002_mudrok",
  "operatorId": "char_311_mudrok",
  "operatorName": "泥岩",
  "name": "土石的根系",
  "type": "UNY-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +245 / 攻击力 +55",
    "effect": "受到来自自身阻挡单位的伤害降低15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +325 / 攻击力 +70",
    "effect": "受到来自自身阻挡单位的伤害降低15% [沃土予身] 每9秒获得1层护盾（最多3层，部署后立即获得1层），每层护盾破裂时恢复自身22%最大生命和1点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +400 / 攻击力 +80",
    "effect": "受到来自自身阻挡单位的伤害降低15% [沃土予身] 每9秒获得1层护盾（最多3层，部署后立即获得1层），每层护盾破裂时恢复自身23%最大生命和2点技力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_mudrok": {
  "id": "uniequip_003_mudrok",
  "operatorId": "char_311_mudrok",
  "operatorName": "泥岩",
  "name": "沃土的愿景",
  "type": "UNY-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +60 / 防御力 +50",
    "effect": "周围8格没有友方干员时攻击力和防御力+8%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +75 / 防御力 +60",
    "effect": "周围8格没有友方干员时攻击力和防御力+8% [手足相惜] 受到来自【萨卡兹】敌人的伤害降低33%，对非【萨卡兹】敌人造成的伤害提升15%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +85 / 防御力 +70",
    "effect": "周围8格没有友方干员时攻击力和防御力+8% [手足相惜] 受到来自【萨卡兹】敌人的伤害降低35%，对非【萨卡兹】敌人造成的伤害提升20%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_svrash": {
  "id": "uniequip_002_svrash",
  "operatorId": "char_172_svrash",
  "operatorName": "银灰",
  "name": "雪境羽兽护理套组",
  "type": "LOR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +190 / 攻击力 +45",
    "effect": "攻击附带10%攻击力的法术伤害"
   },
   {
    "lv": 2,
    "stats": "生命值 +270 / 攻击力 +60",
    "effect": "攻击附带10%攻击力的法术伤害 [领袖] 攻击力+20%且攻击精英与领袖敌人时攻击力提升至110%，编入队伍时所有我方单位的再部署时间-10%"
   },
   {
    "lv": 3,
    "stats": "生命值 +330 / 攻击力 +70",
    "effect": "攻击附带10%攻击力的法术伤害 [领袖] 攻击力+25%且攻击精英与领袖敌人时攻击力提升至115%，编入队伍时所有我方单位的再部署时间-10%，银灰及周围8格的其他友军再部署时间额外-10%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_gvial2": {
  "id": "uniequip_002_gvial2",
  "operatorId": "char_1026_gvial2",
  "operatorName": "百炼嘉维尔",
  "name": "嘉维尔的折磨",
  "type": "CEN-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +45 / 防御力 +23",
    "effect": "同时攻击阻挡的所有敌人，攻击被阻挡的敌人攻击力提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +60 / 防御力 +29",
    "effect": "同时攻击阻挡的所有敌人，攻击被阻挡的敌人攻击力提升至110% [战地巨斧] 攻击力和防御力提升13%，每再阻挡一个敌人提升4%"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +73 / 防御力 +34",
    "effect": "同时攻击阻挡的所有敌人，攻击被阻挡的敌人攻击力提升至110% [战地巨斧] 攻击力和防御力提升13%，每再阻挡一个敌人提升5%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_gvial2": {
  "id": "uniequip_003_gvial2",
  "operatorId": "char_1026_gvial2",
  "operatorName": "百炼嘉维尔",
  "name": "好锯多磨",
  "type": "CEN-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +155 / 攻击力 +21 / 防御力 +50",
    "effect": "生命值高于50%时受到的物理伤害降低20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +26 / 防御力 +63",
    "effect": "生命值高于50%时受到的物理伤害降低20% [医学背景] 被自身阻挡的敌人受到5%的【物理脆弱】，自身受到的治疗效果提升25%，生命值低于一半时提升至50%"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +29 / 防御力 +71",
    "effect": "生命值高于50%时受到的物理伤害降低20% [医学背景] 被自身阻挡的敌人受到10%的【物理脆弱】，自身受到的治疗效果提升30%，生命值低于一半时提升至60%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_004_gvial2": {
  "id": "uniequip_004_gvial2",
  "operatorId": "char_1026_gvial2",
  "operatorName": "百炼嘉维尔",
  "name": "百炼嘉维尔特限证章",
  "type": "RA-A",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 攻击力 +46 / 防御力 +30",
    "effect": "在生息演算中，首次开启技能后，生命上限、攻击力、防御力提升至150%"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +54 / 防御力 +40",
    "effect": "在生息演算中，首次开启技能后，生命上限、攻击力、防御力提升至150% [战地巨斧] 攻击力和防御力提升10%，每再阻挡一个敌人提升4%； 在生息演算中，技能期间，每5秒以自身为中心造成一次相当于100%攻击力的群体物理伤害并中等力度拖拽未被阻挡的敌人，击倒敌人时回复5%生命值，并获取该敌人2%的攻击力与防御力（持续至百炼嘉维尔离场，最多不超过初始属性的300%），所有地面干员阻挡数+2"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +62 / 防御力 +50",
    "effect": "在生息演算中，首次开启技能后，生命上限、攻击力、防御力提升至150% [战地巨斧] 攻击力和防御力提升10%，每再阻挡一个敌人提升4%； 在生息演算中，技能期间，每5秒以自身为中心造成一次相当于100%攻击力的群体物理伤害并中等力度拖拽未被阻挡的敌人，击倒敌人时回复10%生命值，并获取该敌人3%的攻击力与防御力（持续至百炼嘉维尔离场，最多不超过初始属性的300%），所有地面干员阻挡数+3"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_excu2": {
  "id": "uniequip_002_excu2",
  "operatorId": "char_1032_excu2",
  "operatorName": "圣约送葬人",
  "name": "待解答",
  "type": "REA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +40 / 防御力 +24 / 攻击速度 +5",
    "effect": "无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数"
   },
   {
    "lv": 2,
    "stats": "攻击力 +50 / 防御力 +32 / 攻击速度 +6",
    "effect": "无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数 [受选之人] 攻击时有30%几率额外进行一次无视目标150点防御力的攻击，技能期间每消耗1颗弹药这个几率提升5%，技能结束时重置"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 防御力 +40 / 攻击速度 +7",
    "effect": "无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数 [受选之人] 攻击时有35%几率额外进行一次无视目标300点防御力的攻击，技能期间每消耗1颗弹药这个几率提升5%，技能结束时重置"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_excu2": {
  "id": "uniequip_003_excu2",
  "operatorId": "char_1032_excu2",
  "operatorName": "圣约送葬人",
  "name": "已知悉",
  "type": "REA-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +280 / 攻击力 +45",
    "effect": "攻击范围内存在2名及以上敌人时攻击速度+12"
   },
   {
    "lv": 2,
    "stats": "生命值 +320 / 攻击力 +65",
    "effect": "攻击范围内存在2名及以上敌人时攻击速度+12 [铳弹共感] 每有一个【拉特兰】干员在场，自身的弹药类技能弹药上限+1（最多4层）；自身的弹药类技能期间攻击力+8%，且弹药数量不少于一半时获得20%的物理与法术闪避"
   },
   {
    "lv": 3,
    "stats": "生命值 +350 / 攻击力 +80",
    "effect": "攻击范围内存在2名及以上敌人时攻击速度+12 [铳弹共感] 每有一个【拉特兰】干员在场，自身的弹药类技能弹药上限+1（最多4层）；自身的弹药类技能期间攻击力+12%，且弹药数量不少于一半时获得30%的物理与法术闪避"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_titi": {
  "id": "uniequip_002_titi",
  "operatorId": "char_4056_titi",
  "operatorName": "缇缇",
  "name": "远方的礼物",
  "type": "INC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +35",
    "effect": "攻击造成法术伤害，攻击敌人时为攻击范围内一名友方干员治疗相当于60%伤害的生命值"
   },
   {
    "lv": 2,
    "stats": "生命值 +125 / 攻击力 +45",
    "effect": "攻击造成法术伤害，攻击敌人时为攻击范围内一名友方干员治疗相当于60%伤害的生命值 [凝固的时光] 自身可以攻击沉睡的敌人，且攻击非移动敌人时对其额外造成相当于攻击力20%的法术伤害，在场时沉睡中的敌人每秒受到缇缇攻击力35%的法术伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +53",
    "effect": "攻击造成法术伤害，攻击敌人时为攻击范围内一名友方干员治疗相当于60%伤害的生命值 [凝固的时光] 自身可以攻击沉睡的敌人，且攻击非移动敌人时对其额外造成相当于攻击力30%的法术伤害，在场时沉睡中的敌人每秒受到缇缇攻击力40%的法术伤害"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_horn": {
  "id": "uniequip_002_horn",
  "operatorId": "char_4039_horn",
  "operatorName": "号角",
  "name": "“典范之人”",
  "type": "FOR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +65 / 防御力 +52",
    "effect": "攻击被阻挡的敌人时攻击力提升至110%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +85 / 防御力 +62",
    "effect": "攻击被阻挡的敌人时攻击力提升至110% [军事要塞] 在场时所有重装干员的攻击力+25%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +100 / 防御力 +70",
    "effect": "攻击被阻挡的敌人时攻击力提升至110% [军事要塞] 在场时所有重装干员的攻击力+28%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_horn": {
  "id": "uniequip_003_horn",
  "operatorId": "char_4039_horn",
  "operatorName": "号角",
  "name": "旧日新装",
  "type": "FOR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +225 / 攻击力 +92",
    "effect": "不阻挡敌人时优先远程群体物理攻击且攻击速度+10"
   },
   {
    "lv": 2,
    "stats": "生命值 +300 / 攻击力 +108",
    "effect": "不阻挡敌人时优先远程群体物理攻击且攻击速度+10 [血战] 攻击速度+5、防御力+5%，被击倒时不撤退，恢复所有生命且生命上限-50%，攻击速度改为+20、防御力改为+20%（单次部署只触发一次）"
   },
   {
    "lv": 3,
    "stats": "生命值 +350 / 攻击力 +120",
    "effect": "不阻挡敌人时优先远程群体物理攻击且攻击速度+10 [血战] 攻击速度+8、防御力+8%，被击倒时不撤退，恢复所有生命且生命上限-50%，攻击速度改为+22、防御力改为+22%（单次部署只触发一次）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_004_horn": {
  "id": "uniequip_004_horn",
  "operatorId": "char_4039_horn",
  "operatorName": "号角",
  "name": "号角特限证章",
  "type": "ISW-A",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +186 / 攻击力 +56 / 防御力 +34",
    "effect": "在集成战略中，可以部署在目标点且可以攻击隐匿敌人"
   },
   {
    "lv": 2,
    "stats": "生命值 +230 / 攻击力 +69 / 防御力 +42",
    "effect": "在集成战略中，可以部署在目标点且可以攻击隐匿敌人 [军事要塞] 在场时所有重装干员的攻击力+20%；在集成战略中，在场时额外使重装干员攻击力+20%、生命上限+40%，号角身前2格每部署1个友方单位，使号角攻击距离+1，远程攻击目标数+1"
   },
   {
    "lv": 3,
    "stats": "生命值 +257 / 攻击力 +77 / 防御力 +47",
    "effect": "在集成战略中，可以部署在目标点且可以攻击隐匿敌人 [军事要塞] 在场时所有重装干员的攻击力+20%；在集成战略中，在场时额外使重装干员攻击力+30%、生命上限+50%，号角身前2格每部署1个友方单位，使号角攻击距离+1，远程攻击目标数+1，自身立即获得5点技力（最多获得10点技力）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_reed2": {
  "id": "uniequip_002_reed2",
  "operatorId": "char_1020_reed2",
  "operatorName": "焰影苇草",
  "name": "“赠予红龙的花冠”",
  "type": "INC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +105 / 攻击力 +32",
    "effect": "攻击造成法术伤害，攻击敌人时为攻击范围内一名友方干员治疗相当于60%伤害的生命值"
   },
   {
    "lv": 2,
    "stats": "生命值 +145 / 攻击力 +42",
    "effect": "攻击造成法术伤害，攻击敌人时为攻击范围内一名友方干员治疗相当于60%伤害的生命值 [映耀] 治疗其他友方单位时治疗效果提升3%，焰影苇草同时享受55%的治疗量"
   },
   {
    "lv": 3,
    "stats": "生命值 +160 / 攻击力 +50",
    "effect": "攻击造成法术伤害，攻击敌人时为攻击范围内一名友方干员治疗相当于60%伤害的生命值 [映耀] 治疗其他友方单位时治疗效果提升5%，焰影苇草同时享受60%的治疗量"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_reed2": {
  "id": "uniequip_003_reed2",
  "operatorId": "char_1020_reed2",
  "operatorName": "焰影苇草",
  "name": "“独属自己的一隅”",
  "type": "INC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +110 / 攻击力 +42",
    "effect": "攻击范围内存在已受伤的友方干员时，自身造成的伤害提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +135 / 攻击力 +54",
    "effect": "攻击范围内存在已受伤的友方干员时，自身造成的伤害提升至110% [灼痕] 造成伤害时有30%概率对敌人施加灼痕效果：攻击力-20%、34%的【法术脆弱】，不可叠加持续7秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +155 / 攻击力 +67",
    "effect": "攻击范围内存在已受伤的友方干员时，自身造成的伤害提升至110% [灼痕] 造成伤害时有30%概率对敌人施加灼痕效果：攻击力-20%、38%的【法术脆弱】，不可叠加持续8秒"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_cello": {
  "id": "uniequip_002_cello",
  "operatorId": "char_245_cello",
  "operatorName": "塑心",
  "name": "强弱法",
  "type": "RIT-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +135 / 攻击力 +28",
    "effect": "对精英和领袖敌人造成的元素损伤提升18%"
   },
   {
    "lv": 2,
    "stats": "生命值 +175 / 攻击力 +35",
    "effect": "对精英和领袖敌人造成的元素损伤提升18% [精神逆构] 使攻击范围内敌人受到的凋亡损伤提高28%，凋亡损伤爆发期间受到3%的元素脆弱"
   },
   {
    "lv": 3,
    "stats": "生命值 +210 / 攻击力 +40",
    "effect": "对精英和领袖敌人造成的元素损伤提升18% [精神逆构] 使攻击范围内敌人受到的凋亡损伤提高33%，凋亡损伤爆发期间受到5%的元素脆弱"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_cello": {
  "id": "uniequip_003_cello",
  "operatorId": "char_245_cello",
  "operatorName": "塑心",
  "name": "音乐家的旅程",
  "type": "RIT-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +190 / 攻击力 +20",
    "effect": "攻击范围内敌人受到10%的元素脆弱"
   },
   {
    "lv": 2,
    "stats": "生命值 +210 / 攻击力 +30",
    "effect": "攻击范围内敌人受到10%的元素脆弱 [精神逆构] 在场时，全场敌人受到的凋亡损伤提高20%，凋亡损伤爆发期间每秒受到100点元素伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +240 / 攻击力 +35",
    "effect": "攻击范围内敌人受到10%的元素脆弱 [精神逆构] 在场时，全场敌人受到的凋亡损伤提高20%，凋亡损伤爆发期间每秒受到150点元素伤害"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_angel2": {
  "id": "uniequip_002_angel2",
  "operatorId": "char_1041_angel2",
  "operatorName": "新约能天使",
  "name": "新朋友圣城生活套组",
  "type": "GEE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +50",
    "effect": "生命值高于80%时，技力自然回复速度+0.25/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +160 / 攻击力 +58",
    "effect": "生命值高于80%时，技力自然回复速度+0.25/秒 [火力电台] 在场时，每当有友方干员的弹药被消耗就会回复自身6%生命值，并有30%概率立即对该干员攻击范围的敌人召唤一次轰炸，造成相当于自身攻击力165%的物理溅射伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +210 / 攻击力 +65",
    "effect": "生命值高于80%时，技力自然回复速度+0.25/秒 [火力电台] 在场时，每当有友方干员的弹药被消耗就会回复自身6%生命值，并有35%概率立即对该干员攻击范围的敌人召唤一次轰炸，造成相当于自身攻击力185%的物理溅射伤害"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_caledo": {
  "id": "uniequip_002_caledo",
  "operatorId": "char_4169_caledo",
  "operatorName": "镜匠",
  "name": "“啊哈！”",
  "type": "PRP-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +25 / 防御力 +15",
    "effect": "阻挡敌人时，自身造成的元素损伤提升15%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +38 / 防御力 +31",
    "effect": "阻挡敌人时，自身造成的元素损伤提升15% [工匠的素养] 生命上限+5%，自身处于元素损伤爆发期间，每秒回复自身2%的最大生命值，若为狂躁损伤爆发，则改为6%的最大生命值"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 防御力 +50",
    "effect": "阻挡敌人时，自身造成的元素损伤提升15% [工匠的素养] 生命上限+10%，自身处于元素损伤爆发期间，每秒回复自身2%的最大生命值，若为狂躁损伤爆发，则改为6%的最大生命值"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_bdhkgt": {
  "id": "uniequip_002_bdhkgt",
  "operatorId": "char_4078_bdhkgt",
  "operatorName": "截云",
  "name": "小石头",
  "type": "ART-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +37",
    "effect": "攻击时无视敌人100点的防御力"
   },
   {
    "lv": 2,
    "stats": "生命值 +150 / 攻击力 +52",
    "effect": "攻击时无视敌人100点的防御力 [初出荒野] 首次部署时，攻击力+16%，费用-3"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 攻击力 +65",
    "effect": "攻击时无视敌人100点的防御力 [初出荒野] 首次部署时，攻击力+18%，费用-3"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_acguad": {
  "id": "uniequip_002_acguad",
  "operatorId": "char_609_acguad",
  "operatorName": "Sharp",
  "name": "Sharp证章",
  "type": "DRE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +220 / 攻击力 +72",
    "effect": "攻击被阻挡的敌人时攻击力提升至115%"
   },
   {
    "lv": 2,
    "stats": "生命值 +289 / 攻击力 +85",
    "effect": "攻击被阻挡的敌人时攻击力提升至115% [隐匿刀刃] 攻击力+18%，获得33%的物理闪避"
   },
   {
    "lv": 3,
    "stats": "生命值 +340 / 攻击力 +95",
    "effect": "攻击被阻挡的敌人时攻击力提升至115% [隐匿刀刃] 攻击力+20%，获得35%的物理闪避"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_sharp2": {
  "id": "uniequip_002_sharp2",
  "operatorId": "char_617_sharp2",
  "operatorName": "领主·Sharp",
  "name": "领主·Sharp证章",
  "type": "LOR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +180 / 攻击力 +38",
    "effect": "攻击附带10%攻击力的法术伤害"
   },
   {
    "lv": 2,
    "stats": "生命值 +250 / 攻击力 +54",
    "effect": "攻击附带10%攻击力的法术伤害 [无声之锋] 攻击力+23%，获得30%的法术闪避"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +63",
    "effect": "攻击附带10%攻击力的法术伤害 [无声之锋] 攻击力+25%，获得35%的法术闪避"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_accast": {
  "id": "uniequip_002_accast",
  "operatorId": "char_612_accast",
  "operatorName": "Pith",
  "name": "Pith证章",
  "type": "SPC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +55",
    "effect": "攻击范围扩大"
   },
   {
    "lv": 2,
    "stats": "生命值 +165 / 攻击力 +66",
    "effect": "攻击范围扩大 [“授我所授”] 自身及相邻四格的【术师】干员攻击力+15%"
   },
   {
    "lv": 3,
    "stats": "生命值 +190 / 攻击力 +75",
    "effect": "攻击范围扩大 [“授我所授”] 自身及相邻四格的【术师】干员攻击力+20%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_acmedc": {
  "id": "uniequip_002_acmedc",
  "operatorId": "char_613_acmedc",
  "operatorName": "Touch",
  "name": "Touch证章",
  "type": "PHY-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +40",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +130 / 攻击力 +45",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15% [超脱] 攻击范围内的友方干员被击倒时获得7点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +50",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15% [超脱] 攻击范围内的友方干员被击倒时获得8点技力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_acnipe": {
  "id": "uniequip_002_acnipe",
  "operatorId": "char_611_acnipe",
  "operatorName": "Stormeye",
  "name": "Stormeye证章",
  "type": "MAR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +104 / 攻击力 +38",
    "effect": "攻击空中单位时攻击力提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +136 / 攻击力 +45",
    "effect": "攻击空中单位时攻击力提升至110% [风坠] 攻击时有25%的概率攻击力提升至186%"
   },
   {
    "lv": 3,
    "stats": "生命值 +160 / 攻击力 +50",
    "effect": "攻击空中单位时攻击力提升至110% [风坠] 攻击时有25%的概率攻击力提升至190%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_acfend": {
  "id": "uniequip_002_acfend",
  "operatorId": "char_610_acfend",
  "operatorName": "Mechanist",
  "name": "Mechanist证章",
  "type": "PRO-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +160 / 防御力 +60",
    "effect": "阻挡敌人时防御力+20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +200 / 防御力 +75",
    "effect": "阻挡敌人时防御力+20% [精研材料] 防御力+10%，生命值低于50%时防御力额外+15%"
   },
   {
    "lv": 3,
    "stats": "生命值 +220 / 防御力 +85",
    "effect": "阻挡敌人时防御力+20% [精研材料] 防御力+10%，生命值低于50%时防御力额外+20%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_acsupo": {
  "id": "uniequip_002_acsupo",
  "operatorId": "char_614_acsupo",
  "operatorName": "Raidian",
  "name": "Raidian证章",
  "type": "DEC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +78 / 攻击力 +34",
    "effect": "攻击范围内存在敌人时技力自然恢复速度+0.2/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +89 / 攻击力 +43",
    "effect": "攻击范围内存在敌人时技力自然恢复速度+0.2/秒 [同调] 攻击速度+18，相邻的干员攻击速度+11"
   },
   {
    "lv": 3,
    "stats": "生命值 +98 / 攻击力 +52",
    "effect": "攻击范围内存在敌人时技力自然恢复速度+0.2/秒 [同调] 攻击速度+20，相邻的干员攻击速度+12"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_acspec": {
  "id": "uniequip_002_acspec",
  "operatorId": "char_615_acspec",
  "operatorName": "Misery",
  "name": "Misery证章",
  "type": "EXE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +78 / 攻击力 +30 / 防御力 +19",
    "effect": "周围四格没有友方干员时攻击力+10%"
   },
   {
    "lv": 2,
    "stats": "生命值 +98 / 攻击力 +35 / 防御力 +23",
    "effect": "周围四格没有友方干员时攻击力+10% [二象命末] 攻击力+3%，攻击时有13%概率造成二连击"
   },
   {
    "lv": 3,
    "stats": "生命值 +114 / 攻击力 +40 / 防御力 +26",
    "effect": "周围四格没有友方干员时攻击力+10% [二象命末] 攻击力+5%，攻击时有15%概率造成二连击"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_acpion": {
  "id": "uniequip_002_acpion",
  "operatorId": "char_608_acpion",
  "operatorName": "郁金香",
  "name": "郁金香证章",
  "type": "SOL-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +44 / 防御力 +30",
    "effect": "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％"
   },
   {
    "lv": 2,
    "stats": "攻击力 +55 / 防御力 +40",
    "effect": "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％ [无垠之心] 部署后第2次开启技能之前，技力自然回复速度+0.8/秒"
   },
   {
    "lv": 3,
    "stats": "攻击力 +65 / 防御力 +48",
    "effect": "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％ [无垠之心] 部署后第2次开启技能之前，技力自然回复速度+1/秒"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_ela": {
  "id": "uniequip_002_ela",
  "operatorId": "char_4123_ela",
  "operatorName": "艾拉",
  "name": "社会期望背包",
  "type": "TRP-D",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +36 / 防御力 +12",
    "effect": "自身可以额外部署在近战位，陷阱可以额外部署在远程位"
   },
   {
    "lv": 2,
    "stats": "攻击力 +50 / 防御力 +22",
    "effect": "自身可以额外部署在近战位，陷阱可以额外部署在远程位 [“正中靶心”] 攻击有40%几率造成相当于攻击力160%的物理伤害，对受到雷鸣地雷效果影响的目标必定触发"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 防御力 +30",
    "effect": "自身可以额外部署在近战位，陷阱可以额外部署在远程位 [“正中靶心”] 攻击有50%几率造成相当于攻击力170%的物理伤害，对受到雷鸣地雷效果影响的目标必定触发"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_doroth": {
  "id": "uniequip_002_doroth",
  "operatorId": "char_4048_doroth",
  "operatorName": "多萝西",
  "name": "童话书",
  "type": "TRP-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +42",
    "effect": "有20%概率部署造成2倍伤害的陷阱"
   },
   {
    "lv": 2,
    "stats": "生命值 +140 / 攻击力 +50",
    "effect": "有20%概率部署造成2倍伤害的陷阱 [梦想家] 陷阱触发后，多萝西获得3%的攻击力，最多叠加10层"
   },
   {
    "lv": 3,
    "stats": "生命值 +155 / 攻击力 +57",
    "effect": "有20%概率部署造成2倍伤害的陷阱 [梦想家] 陷阱触发后，多萝西获得4%的攻击力，最多叠加10层"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_doroth": {
  "id": "uniequip_003_doroth",
  "operatorId": "char_4048_doroth",
  "operatorName": "多萝西",
  "name": "梦中人",
  "type": "TRP-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +36 / 防御力 +12",
    "effect": "可以使用部署费用更低的陷阱来协助作战，但陷阱无法放置于敌人已在的格子中，可同时部署的陷阱数量提升 [共振装置] 可以使用8个共振装置（最多拥有13个），踩上去的第一个敌人会触发其效果，部署后立刻在攻击范围内召唤2个共振装置"
   },
   {
    "lv": 2,
    "stats": "攻击力 +50 / 防御力 +22",
    "effect": "可以使用部署费用更低的陷阱来协助作战，但陷阱无法放置于敌人已在的格子中，可同时部署的陷阱数量提升 [共振装置] 可以使用8个共振装置（最多拥有13个），踩上去的第一个敌人会触发其效果，部署后立刻在攻击范围内召唤3个共振装置"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 防御力 +30",
    "effect": "可以使用部署费用更低的陷阱来协助作战，但陷阱无法放置于敌人已在的格子中，可同时部署的陷阱数量提升 [共振装置] 可以使用8个共振装置（最多拥有13个），踩上去的第一个敌人会触发其效果，部署后立刻在攻击范围内召唤3个共振装置，部署共振装置时有50%概率在攻击范围内额外召唤一个共振装置"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_makoto": {
  "id": "uniequip_002_makoto",
  "operatorId": "char_4217_makoto",
  "operatorName": "结城理",
  "name": "彼此的声音",
  "type": "PUM-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +200 / 攻击力 +18 / 防御力 +18",
    "effect": "受到致命伤时不撤退，切换成作战（替身阻挡数为0但生命值提升），持续20秒后自身再次替换"
   },
   {
    "lv": 2,
    "stats": "生命值 +257 / 攻击力 +27 / 防御力 +27",
    "effect": "受到致命伤时不撤退，切换成作战（替身阻挡数为0但生命值提升），持续20秒后自身再次替换 [不羁之力] 结城理切换为状态时停顿周围一定范围内敌人9秒；状态下结城理召唤人格面具作战，攻击间隔增大，攻击力+88%，生命值+38%，作战能力随技能选择而改变"
   },
   {
    "lv": 3,
    "stats": "生命值 +304 / 攻击力 +34 / 防御力 +34",
    "effect": "受到致命伤时不撤退，切换成作战（替身阻挡数为0但生命值提升），持续20秒后自身再次替换 [不羁之力] 结城理切换为状态时停顿周围一定范围内敌人10秒；状态下结城理召唤人格面具作战，攻击间隔增大，攻击力+95%，生命值+40%，作战能力随技能选择而改变"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_shining": {
  "id": "uniequip_002_shining",
  "operatorId": "char_147_shining",
  "operatorName": "闪灵",
  "name": "干枯剑鞘",
  "type": "PHY-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +35 / 攻击速度 +5",
    "effect": "治疗地面单位时治疗量提升15%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +50 / 攻击速度 +6",
    "effect": "治疗地面单位时治疗量提升15% [黑恶魔的庇护] 攻击范围内的友方单位防御力+80，地面单位防御力额外+30"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 攻击速度 +7",
    "effect": "治疗地面单位时治疗量提升15% [黑恶魔的庇护] 攻击范围内的友方单位防御力+100，地面单位防御力额外+40"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_shining": {
  "id": "uniequip_003_shining",
  "operatorId": "char_147_shining",
  "operatorName": "闪灵",
  "name": "“使徒”",
  "type": "PHY-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +45 / 防御力 +13",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +55 / 防御力 +17",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15% [法典] 攻击速度+15，装备技能2时获得+15%攻击力，装备技能3时技力自然回复速度+0.45/秒"
   },
   {
    "lv": 3,
    "stats": "攻击力 +63 / 防御力 +20",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15% [法典] 攻击速度+15，装备技能2时获得+25%攻击力，装备技能3时技力自然回复速度+0.6/秒"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_wang": {
  "id": "uniequip_002_wang",
  "operatorId": "char_2027_wang",
  "operatorName": "望",
  "name": "兽形棋盒",
  "type": "TRP-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +36",
    "effect": "可以使用部署费用更低的陷阱来协助作战，但陷阱无法放置于敌人已在的格子中，可同时部署的陷阱数量提升"
   },
   {
    "lv": 2,
    "stats": "生命值 +130 / 攻击力 +50",
    "effect": "可以使用部署费用更低的陷阱来协助作战，但陷阱无法放置于敌人已在的格子中，可同时部署的陷阱数量提升 [料敌机先] 棋子激活时所在的连续直线上每有一枚棋子，直线上所有棋子造成伤害提升12%并无视敌人11点法术抗性（最多叠加3次）"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +60",
    "effect": "可以使用部署费用更低的陷阱来协助作战，但陷阱无法放置于敌人已在的格子中，可同时部署的陷阱数量提升 [料敌机先] 棋子激活时所在的连续直线上每有一枚棋子，直线上所有棋子造成伤害提升13%并无视敌人12点法术抗性（最多叠加3次）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_crosly": {
  "id": "uniequip_002_crosly",
  "operatorId": "char_1502_crosly",
  "operatorName": "弑君者",
  "name": "弑君刃",
  "type": "EXE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +90 / 攻击力 +34 / 防御力 +23",
    "effect": "撤退时返还大量该次部署费用"
   },
   {
    "lv": 2,
    "stats": "生命值 +112 / 攻击力 +40 / 防御力 +27",
    "effect": "撤退时返还大量该次部署费用 [吞咽苦厄] 技能持续期间在自身周围产生烟雾，使其中的地面敌人物理与法术命中率-23%"
   },
   {
    "lv": 3,
    "stats": "生命值 +130 / 攻击力 +45 / 防御力 +30",
    "effect": "撤退时返还大量该次部署费用 [吞咽苦厄] 技能持续期间在自身周围产生烟雾，使其中的地面敌人物理与法术命中率-25%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_crosly": {
  "id": "uniequip_003_crosly",
  "operatorId": "char_1502_crosly",
  "operatorName": "弑君者",
  "name": "木炭画",
  "type": "EXE-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +84 / 攻击力 +63",
    "effect": "周围四格没有友方干员时攻击力+10%"
   },
   {
    "lv": 2,
    "stats": "生命值 +109 / 攻击力 +74",
    "effect": "周围四格没有友方干员时攻击力+10% [弑君者威名] 对未伤害过自身的地面敌人造成的物理伤害提升28%且造成的晕眩效果影响时间+25%"
   },
   {
    "lv": 3,
    "stats": "生命值 +135 / 攻击力 +88",
    "effect": "周围四格没有友方干员时攻击力+10% [弑君者威名] 对未伤害过自身的地面敌人造成的物理伤害提升35%且造成的晕眩效果影响时间+50%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_yato2": {
  "id": "uniequip_002_yato2",
  "operatorId": "char_1029_yato2",
  "operatorName": "麒麟R夜刀",
  "name": "训练用木桩",
  "type": "EXE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +96 / 攻击力 +36 / 防御力 +20",
    "effect": "撤退时返还大量该次部署费用"
   },
   {
    "lv": 2,
    "stats": "生命值 +112 / 攻击力 +43 / 防御力 +25",
    "effect": "撤退时返还大量该次部署费用 [鬼人强化状态] 技能期间及技能结束后的10秒内攻击力+14%，技能期间攻击力额外+3%"
   },
   {
    "lv": 3,
    "stats": "生命值 +123 / 攻击力 +48 / 防御力 +28",
    "effect": "撤退时返还大量该次部署费用 [鬼人强化状态] 技能期间及技能结束后的10秒内攻击力+15%，技能期间攻击力额外+5%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_yato2": {
  "id": "uniequip_003_yato2",
  "operatorId": "char_1029_yato2",
  "operatorName": "麒麟R夜刀",
  "name": "罗德岛制式双刀",
  "type": "EXE-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +135 / 攻击力 +23",
    "effect": "周围四格没有友方干员时攻击力+10%"
   },
   {
    "lv": 2,
    "stats": "生命值 +170 / 攻击力 +39",
    "effect": "周围四格没有友方干员时攻击力+10% [双雷剑麒麟] 攻击额外造成攻击力23%的法术伤害，根据造成的法术伤害次数获得不断提高的术法充盈（最高在造成7次法术伤害后获得35%的术法充盈），首次撤退再部署时间为0"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +50",
    "effect": "周围四格没有友方干员时攻击力+10% [双雷剑麒麟] 攻击额外造成攻击力25%的法术伤害，根据造成的法术伤害次数获得不断提高的术法充盈（最高在造成10次法术伤害后获得50%的术法充盈），首次撤退再部署时间为0"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_phatom": {
  "id": "uniequip_002_phatom",
  "operatorId": "char_250_phatom",
  "operatorName": "傀影",
  "name": "克里斯汀小姐的毛毡",
  "type": "EXE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +50",
    "effect": "撤退时返还大量该次部署费用"
   },
   {
    "lv": 2,
    "stats": "生命值 +125 / 攻击力 +62",
    "effect": "撤退时返还大量该次部署费用 [虚影精通] 虚影的再部署时间-14秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +140 / 攻击力 +73",
    "effect": "撤退时返还大量该次部署费用 [虚影精通] 虚影的再部署时间-16秒"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_phatom": {
  "id": "uniequip_003_phatom",
  "operatorId": "char_250_phatom",
  "operatorName": "傀影",
  "name": "“如影随形”",
  "type": "EXE-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +40 / 防御力 +24",
    "effect": "周围四格没有友方干员时攻击力+10%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +60 / 防御力 +28",
    "effect": "周围四格没有友方干员时攻击力+10% [镜中虚影] 可以使用一个属性更强的虚影，虚影拥有和自己一样的技能，拥有独立的再部署时间；本体和虚影同时在场时，攻击力各+10%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +75 / 防御力 +30",
    "effect": "周围四格没有友方干员时攻击力+10% [镜中虚影] 可以使用一个属性进一步增强的虚影，虚影拥有和自己一样的技能，拥有独立的再部署时间；本体和虚影同时在场时，攻击力各+10%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_004_phatom": {
  "id": "uniequip_004_phatom",
  "operatorId": "char_250_phatom",
  "operatorName": "傀影",
  "name": "傀影特限证章",
  "type": "ISW-A",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +37 / 攻击速度 +5",
    "effect": "在集成战略中，攻击时使自身和召唤物下次再部署时间减少1秒，召唤物也具有该效果"
   },
   {
    "lv": 2,
    "stats": "攻击力 +55 / 攻击速度 +6",
    "effect": "在集成战略中，攻击时使自身和召唤物下次再部署时间减少1秒，召唤物也具有该效果 [镜中虚影] 可以使用一个属性更强的虚影，虚影拥有和自己一样的技能，拥有独立的再部署时间；在集成战略中，部署虚影时自身再次释放技能（最多同时叠加8次技能效果）"
   },
   {
    "lv": 3,
    "stats": "攻击力 +71 / 攻击速度 +7",
    "effect": "在集成战略中，攻击时使自身和召唤物下次再部署时间减少1秒，召唤物也具有该效果 [镜中虚影] 可以使用一个属性更强的虚影，虚影拥有和自己一样的技能，拥有独立的再部署时间；在集成战略中，虚影不占用部署位，且部署虚影时自身再次释放技能（最多同时叠加8次技能效果）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_dminon": {
  "id": "uniequip_002_dminon",
  "operatorId": "char_4246_dminon",
  "operatorName": "国度",
  "name": "空瓶罐们",
  "type": "AMB-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +180 / 攻击力 +60",
    "effect": "攻击范围内所有敌人移动速度-20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +210 / 攻击力 +72",
    "effect": "攻击范围内所有敌人移动速度-20% [实质坍缩] 自身攻击范围内弥漫“国度”，处于“国度”内的地面敌人攻击速度-18，每秒受到攻击力17%的法术伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +230 / 攻击力 +80",
    "effect": "攻击范围内所有敌人移动速度-20% [实质坍缩] 自身攻击范围内弥漫“国度”，处于“国度”内的地面敌人攻击速度-20，每秒受到攻击力20%的法术伤害"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_ascln": {
  "id": "uniequip_002_ascln",
  "operatorId": "char_4132_ascln",
  "operatorName": "阿斯卡纶",
  "name": "“无形，无情”",
  "type": "AMB-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +180 / 攻击力 +15",
    "effect": "攻击范围内所有敌人移动速度-20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +230 / 攻击力 +33",
    "effect": "攻击范围内所有敌人移动速度-20% [死亡拘审] 攻击对敌人施加效果：移动速度降低18％，每秒受到11％阿斯卡纶当前攻击力的法术伤害，持续27秒，效果最多叠加三层"
   },
   {
    "lv": 3,
    "stats": "生命值 +270 / 攻击力 +53",
    "effect": "攻击范围内所有敌人移动速度-20% [死亡拘审] 攻击对敌人施加效果：移动速度降低18％，每秒受到11％阿斯卡纶当前攻击力的法术伤害，持续30秒，效果最多叠加三层"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_ascln": {
  "id": "uniequip_003_ascln",
  "operatorId": "char_4132_ascln",
  "operatorName": "阿斯卡纶",
  "name": "“阿斯卡纶的眼睛”",
  "type": "AMB-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +55 / 防御力 +25",
    "effect": "对攻击范围内所有敌人造成伤害 拥有65%的物理和法术闪避且不容易成为敌人的攻击目标"
   },
   {
    "lv": 2,
    "stats": "攻击力 +70 / 防御力 +45",
    "effect": "对攻击范围内所有敌人造成伤害 拥有65%的物理和法术闪避且不容易成为敌人的攻击目标 [死亡拘审] 攻击对敌人施加效果：移动速度降低18％，每秒受到10％阿斯卡纶当前攻击力的法术伤害，持续25秒，效果最多叠加三层，拥有该效果的敌人被击倒时阿斯卡纶回复5%生命"
   },
   {
    "lv": 3,
    "stats": "攻击力 +80 / 防御力 +60",
    "effect": "对攻击范围内所有敌人造成伤害 拥有65%的物理和法术闪避且不容易成为敌人的攻击目标 [死亡拘审] 攻击对敌人施加效果：移动速度降低18％，每秒受到10％阿斯卡纶当前攻击力的法术伤害，持续25秒，效果最多叠加三层，拥有该效果的敌人被击倒时阿斯卡纶回复10%生命"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_haak": {
  "id": "uniequip_002_haak",
  "operatorId": "char_225_haak",
  "operatorName": "阿",
  "name": "什锦果味医用箱",
  "type": "GEE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +135 / 攻击力 +37",
    "effect": "生命值高于80%时，技力自然回复速度+0.25/秒"
   },
   {
    "lv": 2,
    "stats": "生命值 +190 / 攻击力 +47",
    "effect": "生命值高于80%时，技力自然回复速度+0.25/秒 [混合药物射击] 每次攻击时会随机触发下列效果之一：回复自身生命18%；当次攻击力提升至160%；目标停顿1.5秒；目标晕眩1.1秒；有20%概率同时触发以上所有效果"
   },
   {
    "lv": 3,
    "stats": "生命值 +240 / 攻击力 +57",
    "effect": "生命值高于80%时，技力自然回复速度+0.25/秒 [混合药物射击] 每次攻击时会随机触发下列效果之一：回复自身生命20%；当次攻击力提升至165%；目标停顿1.6秒；目标晕眩1.2秒；有30%概率同时触发以上所有效果"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_haak": {
  "id": "uniequip_003_haak",
  "operatorId": "char_225_haak",
  "operatorName": "阿",
  "name": "毒医残章",
  "type": "GEE-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +43 / 攻击速度 +3 / 再部署时间 -15",
    "effect": "再部署时间减少"
   },
   {
    "lv": 2,
    "stats": "攻击力 +60 / 攻击速度 +4 / 再部署时间 -15",
    "effect": "再部署时间减少 [药剂扩散] 自身受到的治疗量+20%，且部署后立即恢复攻击范围内一名友方干员（优先选取正前方）的生命值，恢复量为阿攻击力的100％"
   },
   {
    "lv": 3,
    "stats": "攻击力 +75 / 攻击速度 +5 / 再部署时间 -15",
    "effect": "再部署时间减少 [药剂扩散] 自身受到的治疗量+25%，且部署后立即恢复攻击范围内一名友方干员（优先选取正前方）的生命值，恢复量为阿攻击力的150％"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_kalts": {
  "id": "uniequip_002_kalts",
  "operatorId": "char_003_kalts",
  "operatorName": "凯尔希",
  "name": "Mon2tr",
  "type": "PHY-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +35 / 防御力 +15",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +50 / 防御力 +20",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15% [不毁重构] Mon3tr在生命值首次低于50%和被击倒后（不包括撤退）使周围8格内所有敌人晕眩3秒并对其造成1200点真实伤害"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 防御力 +25",
    "effect": "治疗生命值低于50%的友方单位时治疗量提升15% [不毁重构] Mon3tr在生命值首次低于50%和被击倒后（不包括撤退）使周围8格内所有敌人晕眩3.5秒并对其造成1500点真实伤害"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_kalts": {
  "id": "uniequip_003_kalts",
  "operatorId": "char_003_kalts",
  "operatorName": "凯尔希",
  "name": "医者",
  "type": "PHY-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +115 / 攻击速度 +5",
    "effect": "治疗地面单位时治疗量提升15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +155 / 攻击速度 +6",
    "effect": "治疗地面单位时治疗量提升15% [Mon3tr] 可以使用并治疗Mon3tr，拥有25秒再部署时间，优先治疗自身和Mon3tr；Mon3tr在凯尔希攻击范围内时攻击速度提高12，防御力提高15％；Mon3tr不在凯尔希攻击范围内时防御力降至0"
   },
   {
    "lv": 3,
    "stats": "生命值 +195 / 攻击速度 +7",
    "effect": "治疗地面单位时治疗量提升15% [Mon3tr] 可以使用并治疗Mon3tr，拥有25秒再部署时间，优先治疗自身和Mon3tr；Mon3tr在凯尔希攻击范围内时攻击速度提高20，防御力提高20％；Mon3tr不在凯尔希攻击范围内时防御力降至0"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_004_kalts": {
  "id": "uniequip_004_kalts",
  "operatorId": "char_003_kalts",
  "operatorName": "凯尔希",
  "name": "凯尔希特限证章",
  "type": "ISW-A",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +24 / 攻击速度 +5",
    "effect": "在集成战略中，同时治疗两个目标"
   },
   {
    "lv": 2,
    "stats": "攻击力 +38 / 攻击速度 +6",
    "effect": "在集成战略中，同时治疗两个目标 [Mon3tr] 可以使用并治疗Mon3tr，拥有25秒再部署时间，优先治疗自身和Mon3tr；Mon3tr不在凯尔希攻击范围内时防御力降至0；在集成战略中，Mon3tr不占用部署位，生命上限和攻击力+25%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +50 / 攻击速度 +7",
    "effect": "在集成战略中，同时治疗两个目标 [Mon3tr] 可以使用并治疗Mon3tr，拥有25秒再部署时间，优先治疗自身和Mon3tr；Mon3tr不在凯尔希攻击范围内时防御力降至0；在集成战略中，Mon3tr不占用部署位，生命上限和攻击力+50%且受到的治疗效果提升50%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_chen3": {
  "id": "uniequip_002_chen3",
  "operatorId": "char_1050_chen3",
  "operatorName": "赤刃明霄陈",
  "name": "记忆残页",
  "type": "AFT-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +240 / 攻击力 +30",
    "effect": "未阻挡敌人时攻击速度+8"
   },
   {
    "lv": 2,
    "stats": "生命值 +340 / 攻击力 +48",
    "effect": "未阻挡敌人时攻击速度+8 [寒暑觉知] 未受到伤害时，每6秒随机治疗自身一定（攻击力的40%~180%）生命值，并闪避下次物理与法术攻击"
   },
   {
    "lv": 3,
    "stats": "生命值 +420 / 攻击力 +60",
    "effect": "未阻挡敌人时攻击速度+8 [寒暑觉知] 未受到伤害时，每6秒随机治疗自身一定（攻击力的50%~200%）生命值，并闪避下次物理与法术攻击"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_huang": {
  "id": "uniequip_002_huang",
  "operatorId": "char_017_huang",
  "operatorName": "煌",
  "name": "过载的武器与过热的心脏",
  "type": "CEN-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +240 / 攻击力 +50",
    "effect": "同时攻击阻挡的所有敌人，攻击被阻挡的敌人攻击力提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +270 / 攻击力 +70",
    "effect": "同时攻击阻挡的所有敌人，攻击被阻挡的敌人攻击力提升至110% [严酷训练] 在战场停留15秒后获得抵抗，30秒后攻击力+4%，45秒后攻速+7"
   },
   {
    "lv": 3,
    "stats": "生命值 +285 / 攻击力 +86",
    "effect": "同时攻击阻挡的所有敌人，攻击被阻挡的敌人攻击力提升至110% [严酷训练] 在战场停留15秒后获得抵抗，30秒后攻击力+6%，45秒后攻速+12"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_huang": {
  "id": "uniequip_003_huang",
  "operatorId": "char_017_huang",
  "operatorName": "煌",
  "name": "“稍后回来”",
  "type": "CEN-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +300 / 攻击力 +40",
    "effect": "生命值高于50%时受到的物理伤害降低20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +330 / 攻击力 +50",
    "effect": "生命值高于50%时受到的物理伤害降低20% [紧急除颤] 在生命值低于25%时，仅一次回复50%的生命值并在8秒内使生命值不低于50%，且在生命值高于50%时攻击无视目标150点防御力"
   },
   {
    "lv": 3,
    "stats": "生命值 +345 / 攻击力 +66",
    "effect": "生命值高于50%时受到的物理伤害降低20% [紧急除颤] 在生命值首次低于25%、50%时，回复50%的生命值并在8秒内使生命值不低于50%，且生命值高于50%时攻击无视目标150点防御力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_chen": {
  "id": "uniequip_002_chen",
  "operatorId": "char_010_chen",
  "operatorName": "陈",
  "name": "罗德岛制式剑",
  "type": "SWO-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +50 / 攻击速度 +5",
    "effect": "技能造成的伤害提升10%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +65 / 攻击速度 +6",
    "effect": "技能造成的伤害提升10% [呵斥] 在场时每3秒回复全场友方角色1点攻击/受击技力"
   },
   {
    "lv": 3,
    "stats": "攻击力 +80 / 攻击速度 +7",
    "effect": "技能造成的伤害提升10% [呵斥] 在场时每3秒回复全场友方角色1点攻击/受击技力，自身额外回复1点技力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_chen": {
  "id": "uniequip_003_chen",
  "operatorId": "char_010_chen",
  "operatorName": "陈",
  "name": "往昔时光",
  "type": "SWO-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +52 / 防御力 +28",
    "effect": "攻击时无视敌人70点的防御力"
   },
   {
    "lv": 2,
    "stats": "攻击力 +68 / 防御力 +36",
    "effect": "攻击时无视敌人70点的防御力 [持刀格斗术] 攻击力+11%，防御力+11%，物理闪避+15%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +85 / 防御力 +42",
    "effect": "攻击时无视敌人70点的防御力 [持刀格斗术] 攻击力+15%，防御力+15%，物理闪避+18%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_leizi2": {
  "id": "uniequip_002_leizi2",
  "operatorId": "char_1043_leizi2",
  "operatorName": "司霆惊蛰",
  "name": "“一念”",
  "type": "LIB-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +225 / 攻击力 +26 / 防御力 +27",
    "effect": "通常不攻击且阻挡数为0，技能未开启时40秒内攻击力逐渐提升至最高+200%且技能结束时重置攻击力"
   },
   {
    "lv": 2,
    "stats": "生命值 +270 / 攻击力 +35 / 防御力 +31",
    "effect": "通常不攻击且阻挡数为0，技能未开启时40秒内攻击力逐渐提升至最高+200%且技能结束时重置攻击力 [明断] 攻击范围内每个地块每秒有10%的概率落雷对所有敌人造成相当于攻击力100%的法术伤害。未开启技能时起飞；技能期间攻击时攻击力提升至111%"
   },
   {
    "lv": 3,
    "stats": "生命值 +360 / 攻击力 +42 / 防御力 +36",
    "effect": "通常不攻击且阻挡数为0，技能未开启时40秒内攻击力逐渐提升至最高+200%且技能结束时重置攻击力 [明断] 攻击范围内每个地块每秒有10%的概率落雷对所有敌人造成相当于攻击力100%的法术伤害。未开启技能时起飞；技能期间攻击时攻击力提升至113%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_lessng": {
  "id": "uniequip_002_lessng",
  "operatorId": "char_4011_lessng",
  "operatorName": "止颂",
  "name": "沉锋之束",
  "type": "DRE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +230 / 攻击力 +17 / 防御力 +17",
    "effect": "攻击被阻挡的敌人时攻击力提升至115%"
   },
   {
    "lv": 2,
    "stats": "生命值 +330 / 攻击力 +24 / 防御力 +24",
    "effect": "攻击被阻挡的敌人时攻击力提升至115% [痛楚砺刃] 受到伤害后，攻击力+17%，持续15秒（不可叠加）"
   },
   {
    "lv": 3,
    "stats": "生命值 +400 / 攻击力 +30 / 防御力 +30",
    "effect": "攻击被阻挡的敌人时攻击力提升至115% [痛楚砺刃] 受到伤害后，攻击力+20%，持续15秒（不可叠加）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_lessng": {
  "id": "uniequip_003_lessng",
  "operatorId": "char_4011_lessng",
  "operatorName": "止颂",
  "name": "苦修者的抗压训练",
  "type": "DRE-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +300 / 攻击力 +55",
    "effect": "被击倒时不撤退且回复所有生命但生命上限-60%，攻击速度+30（单次部署只触发1次）"
   },
   {
    "lv": 2,
    "stats": "生命值 +390 / 攻击力 +70",
    "effect": "被击倒时不撤退且回复所有生命但生命上限-60%，攻击速度+30（单次部署只触发1次） [苦痛专注] 阻挡时，受到来自非自身阻挡敌人的物理和法术伤害降低35%；攻击自身阻挡的敌人时，无视目标8%的防御力"
   },
   {
    "lv": 3,
    "stats": "生命值 +450 / 攻击力 +80",
    "effect": "被击倒时不撤退且回复所有生命但生命上限-60%，攻击速度+30（单次部署只触发1次） [苦痛专注] 阻挡时，受到来自非自身阻挡敌人的物理和法术伤害降低40%；攻击自身阻挡的敌人时，无视目标12%的防御力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_zuole": {
  "id": "uniequip_002_zuole",
  "operatorId": "char_4121_zuole",
  "operatorName": "左乐",
  "name": "“岂苦夜长”",
  "type": "SBL-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +55 / 防御力 +40",
    "effect": "生命值低于50%时，获得25%的庇护"
   },
   {
    "lv": 2,
    "stats": "攻击力 +75 / 防御力 +50",
    "effect": "生命值低于50%时，获得25%的庇护 [秉烛照影] 在场时，自身获得最高+60攻击速度和技力自然回复速度+2.2/秒的坚忍（损失60%生命值时达到最大加成）"
   },
   {
    "lv": 3,
    "stats": "攻击力 +90 / 防御力 +60",
    "effect": "生命值低于50%时，获得25%的庇护 [秉烛照影] 在场时，自身获得最高+70攻击速度和技力自然回复速度+2.3/秒的坚忍（损失50%生命值时达到最大加成）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_zuole": {
  "id": "uniequip_003_zuole",
  "operatorId": "char_4121_zuole",
  "operatorName": "左乐",
  "name": "秉烛人的记录",
  "type": "SBL-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +300 / 攻击力 +60",
    "effect": "被击倒时不撤退且回复30%生命（单次部署只触发1次）"
   },
   {
    "lv": 2,
    "stats": "生命值 +340 / 攻击力 +73",
    "effect": "被击倒时不撤退且回复30%生命（单次部署只触发1次） [守正自明] 攻击时有20%的概率获得1点技力且当次攻击的攻击力提升至110%，生命低于50%时概率变为75%"
   },
   {
    "lv": 3,
    "stats": "生命值 +380 / 攻击力 +84",
    "effect": "被击倒时不撤退且回复30%生命（单次部署只触发1次） [守正自明] 攻击时有20%的概率获得1点技力且当次攻击的攻击力提升至120%，生命低于50%时概率变为80%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_thumpy": {
  "id": "uniequip_002_thumpy",
  "operatorId": "char_4235_thumpy",
  "operatorName": "珊比",
  "name": "出发的勇气",
  "type": "PRP-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +250 / 攻击力 +50",
    "effect": "阻挡敌人时，自身造成的元素损伤提升15%"
   },
   {
    "lv": 2,
    "stats": "生命值 +350 / 攻击力 +65",
    "effect": "阻挡敌人时，自身造成的元素损伤提升15% [坚硬脚板] 受到过来自珊比伤害的敌人侵蚀损伤爆发时，珊比获得10点防御力和3点攻击力（最多叠加30层），以及350点屏障（不超过最大生命值的300%）"
   },
   {
    "lv": 3,
    "stats": "生命值 +450 / 攻击力 +80",
    "effect": "阻挡敌人时，自身造成的元素损伤提升15% [坚硬脚板] 受到过来自珊比伤害的敌人侵蚀损伤爆发时，珊比获得12点防御力和5点攻击力（最多叠加30层），以及400点屏障（不超过最大生命值的300%）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_nian": {
  "id": "uniequip_002_nian",
  "operatorId": "char_2014_nian",
  "operatorName": "年",
  "name": "混沌阵列",
  "type": "PRO-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +200 / 防御力 +60",
    "effect": "阻挡敌人时防御力+20%"
   },
   {
    "lv": 2,
    "stats": "生命值 +280 / 攻击力 +35 / 防御力 +70",
    "effect": "阻挡敌人时防御力+20% [干明可鉴] 部署后立即获得3层护盾，每层护盾破裂时，攻击力+5%，防御力+5%且获得2点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +375 / 攻击力 +50 / 防御力 +80",
    "effect": "阻挡敌人时防御力+20% [干明可鉴] 部署后立即获得3层护盾，每层护盾破裂时，攻击力+7%，防御力+7%且获得3点技力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_nian": {
  "id": "uniequip_003_nian",
  "operatorId": "char_2014_nian",
  "operatorName": "年",
  "name": "“请勿叩门”",
  "type": "PRO-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +320 / 攻击力 +35 / 防御力 +21 / 阻挡数 +1",
    "effect": "能够阻挡四个敌人"
   },
   {
    "lv": 2,
    "stats": "生命值 +440 / 攻击力 +55 / 防御力 +26 / 阻挡数 +1",
    "effect": "能够阻挡四个敌人 [积甲成山] 编入队伍时，所有【重装】职业干员的生命上限+19%；场上每有一名重装干员，自身受到治疗效果和生命上限额外提升3%，最多叠加3层"
   },
   {
    "lv": 3,
    "stats": "生命值 +550 / 攻击力 +70 / 防御力 +30 / 阻挡数 +1",
    "effect": "能够阻挡四个敌人 [积甲成山] 编入队伍时，所有【重装】职业干员的生命上限+21%；场上每有一名重装干员，自身受到治疗效果和生命上限额外提升4%，最多叠加3层"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_oblvns": {
  "id": "uniequip_002_oblvns",
  "operatorId": "char_4182_oblvns",
  "operatorName": "丰川祥子",
  "name": "无言的约定",
  "type": "LOR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +180 / 攻击力 +38 / 攻击速度 +5",
    "effect": "攻击范围内存在2名及以上敌人时攻击速度+12"
   },
   {
    "lv": 2,
    "stats": "生命值 +250 / 攻击力 +54 / 攻击速度 +6",
    "effect": "攻击范围内存在2名及以上敌人时攻击速度+12 [颂乐音符] 丰川祥子可以持续攻击且攻击会演奏追踪敌人的音符，音符飘出攻击范围一段时间后消失。每存在一个音符，Ave Mujica成员无视敌人4%的防御力和2%法术抗性（最多可叠加12层）；技能期间远程攻击不再降低攻击力"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +63 / 攻击速度 +7",
    "effect": "攻击范围内存在2名及以上敌人时攻击速度+12 [颂乐音符] 丰川祥子可以持续攻击且攻击会演奏追踪敌人的音符，音符飘出攻击范围一段时间后消失。每存在一个音符，Ave Mujica成员无视敌人5%的防御力和2.5%法术抗性（最多可叠加12层）；技能期间远程攻击不再降低攻击力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_chyue": {
  "id": "uniequip_002_chyue",
  "operatorId": "char_2024_chyue",
  "operatorName": "重岳",
  "name": "“自晦及明”",
  "type": "FGT-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +210 / 攻击力 +25 / 防御力 +20",
    "effect": "能够阻挡一个敌人，拥有15%的物理闪避"
   },
   {
    "lv": 2,
    "stats": "生命值 +240 / 攻击力 +35 / 防御力 +25",
    "effect": "能够阻挡一个敌人，拥有15%的物理闪避 [万象为宾] 若重岳释放一次技能击倒不少于一个敌人，则回复4点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +260 / 攻击力 +45 / 防御力 +30",
    "effect": "能够阻挡一个敌人，拥有15%的物理闪避 [万象为宾] 若重岳释放一次技能击倒不少于一个敌人，则回复4点技力，未击倒敌人时变为回复1点技力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_chyue": {
  "id": "uniequip_003_chyue",
  "operatorId": "char_2024_chyue",
  "operatorName": "重岳",
  "name": "“朔”",
  "type": "FGT-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +52 / 防御力 +25",
    "effect": "能够阻挡一个敌人，生命值高于50%时攻击速度+10"
   },
   {
    "lv": 2,
    "stats": "攻击力 +65 / 防御力 +30",
    "effect": "能够阻挡一个敌人，生命值高于50%时攻击速度+10 [止戈] 对目标普通攻击时，有23%的概率使重岳2.5秒内对其造成的伤害提升70%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +75 / 防御力 +35",
    "effect": "能够阻挡一个敌人，生命值高于50%时攻击速度+10 [止戈] 对目标普通攻击时，有23%的概率使重岳2.5秒内对其造成的伤害提升75%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_hsgma2": {
  "id": "uniequip_002_hsgma2",
  "operatorId": "char_1044_hsgma2",
  "operatorName": "斩业星熊",
  "name": "无迹",
  "type": "AST-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +190 / 攻击力 +55",
    "effect": "技能开启时普通攻击会造成法术伤害，且攻击和受到攻击时对目标额外造成10％攻击力的法术伤害"
   },
   {
    "lv": 2,
    "stats": "生命值 +275 / 攻击力 +70",
    "effect": "技能开启时普通攻击会造成法术伤害，且攻击和受到攻击时对目标额外造成10％攻击力的法术伤害 [鬼之架势] 在场时，自身获得最高+50法术抗性和35%攻击力的坚忍（损失60%生命值时达到最大加成）。达到最大加成时，攻击力额外+10％"
   },
   {
    "lv": 3,
    "stats": "生命值 +325 / 攻击力 +80",
    "effect": "技能开启时普通攻击会造成法术伤害，且攻击和受到攻击时对目标额外造成10％攻击力的法术伤害 [鬼之架势] 在场时，自身获得最高+50法术抗性和35%攻击力的坚忍（损失50%生命值时达到最大加成）。达到最大加成时，攻击力额外+15％"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_ray": {
  "id": "uniequip_002_ray",
  "operatorId": "char_4117_ray",
  "operatorName": "莱伊",
  "name": "《跳舞的月光》",
  "type": "HUN-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +50 / 防御力 +15",
    "effect": "子弹数量为空时下次装填额外加装1发子弹"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +65 / 防御力 +20",
    "effect": "子弹数量为空时下次装填额外加装1发子弹 [巡哨伙伴] 可以在攻击范围内部署沙地兽于25秒内侦察一片区域延伸攻击范围，自身优先攻击该区域内的目标且对其造成的物理伤害提高18%，沙地兽的再部署时间-5秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +70 / 防御力 +25",
    "effect": "子弹数量为空时下次装填额外加装1发子弹 [巡哨伙伴] 可以在攻击范围内部署沙地兽于25秒内侦察一片区域延伸攻击范围，自身优先攻击该区域内的目标且对其造成的物理伤害提高20%，沙地兽的再部署时间-10秒"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_ray": {
  "id": "uniequip_003_ray",
  "operatorId": "char_4117_ray",
  "operatorName": "莱伊",
  "name": "证明什么？",
  "type": "HUN-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +60 / 攻击速度 +5",
    "effect": "攻击时需要消耗子弹且攻击力提升至133%，不攻击时会缓慢地装填子弹（最多8发）"
   },
   {
    "lv": 2,
    "stats": "生命值 +160 / 攻击力 +65 / 攻击速度 +6",
    "effect": "攻击时需要消耗子弹且攻击力提升至133%，不攻击时会缓慢地装填子弹（最多8发） [入神] 攻击相同目标时每次攻击提高自身攻击力8%，最多4层"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +75 / 攻击速度 +7",
    "effect": "攻击时需要消耗子弹且攻击力提升至133%，不攻击时会缓慢地装填子弹（最多8发） [入神] 攻击相同目标时每次攻击提高自身攻击力9%，最多4层"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_chen2": {
  "id": "uniequip_002_chen2",
  "operatorId": "char_1013_chen2",
  "operatorName": "假日威龙陈",
  "name": "沙滩战斗套装",
  "type": "RPR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +30 / 防御力 +37",
    "effect": "攻击范围内的所有敌人，对自己前方一横排的敌人攻击力提升至160%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +45 / 防御力 +42",
    "effect": "攻击范围内的所有敌人，对自己前方一横排的敌人攻击力提升至160% [节约风气] 在场时自身弹药类技能攻击时23%概率不消耗对应弹药，其他【狙击】干员的弹药类技能改为20%概率不消耗，其他远程干员的弹药类技能改为8%概率不消耗（同类效果取最高）"
   },
   {
    "lv": 3,
    "stats": "攻击力 +60 / 防御力 +45",
    "effect": "攻击范围内的所有敌人，对自己前方一横排的敌人攻击力提升至160% [节约风气] 在场时自身弹药类技能攻击时25%概率不消耗对应弹药，其他【狙击】干员的弹药类技能改为20%概率不消耗，其他远程干员的弹药类技能改为12%概率不消耗（同类效果取最高）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_chen2": {
  "id": "uniequip_003_chen2",
  "operatorId": "char_1013_chen2",
  "operatorName": "假日威龙陈",
  "name": "假期的最后一天",
  "type": "RPR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "部署费用 -8 / 生命值 +135 / 攻击力 +55",
    "effect": "部署费用减少"
   },
   {
    "lv": 2,
    "stats": "部署费用 -8 / 生命值 +165 / 攻击力 +80",
    "effect": "部署费用减少 [假日余韵] 攻击力+10%，攻击速度+8，当场地中存在水地形时改为攻击力+15%，攻击速度+12"
   },
   {
    "lv": 3,
    "stats": "部署费用 -8 / 生命值 +180 / 攻击力 +100",
    "effect": "部署费用减少 [假日余韵] 攻击力+15%，攻击速度+12，当场地中存在水地形时改为攻击力+28%，攻击速度+20，技能开启时，场地视为水地形"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_wisdel": {
  "id": "uniequip_002_wisdel",
  "operatorId": "char_1035_wisdel",
  "operatorName": "维什戴尔",
  "name": "“祖宗发射器”",
  "type": "BOM-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +45 / 攻击速度 +5",
    "effect": "攻击对小范围的地面敌人造成三次物理伤害（后两次为余震，伤害降低至攻击力的50％）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +55 / 攻击速度 +6",
    "effect": "攻击对小范围的地面敌人造成三次物理伤害（后两次为余震，伤害降低至攻击力的50％） [好礼] 攻击时对主目标的攻击力提升至120%并为其附着残影，残影受到维什戴尔的余震影响时有15%概率爆炸，对周围所有敌人造成170%攻击力的物理伤害并使其晕眩1秒"
   },
   {
    "lv": 3,
    "stats": "攻击力 +65 / 攻击速度 +7",
    "effect": "攻击对小范围的地面敌人造成三次物理伤害（后两次为余震，伤害降低至攻击力的50％） [好礼] 攻击时对主目标的攻击力提升至125%并为其附着残影，残影受到维什戴尔的余震影响时有15%概率爆炸，对周围所有敌人造成175%攻击力的物理伤害并使其晕眩1秒"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_saga": {
  "id": "uniequip_002_saga",
  "operatorId": "char_362_saga",
  "operatorName": "嵯峨",
  "name": "身向云泥",
  "type": "SOL-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +75 / 攻击力 +45 / 防御力 +15",
    "effect": "首次部署时部署费用-4"
   },
   {
    "lv": 2,
    "stats": "生命值 +105 / 攻击力 +50 / 防御力 +18",
    "effect": "首次部署时部署费用-4 [清明] 生命值低于40%时，仅一次获得70%物理闪避和每秒回复5.5%的最大生命，持续17秒"
   },
   {
    "lv": 3,
    "stats": "生命值 +125 / 攻击力 +55 / 防御力 +20",
    "effect": "首次部署时部署费用-4 [清明] 生命值低于40%时，仅一次获得70%物理闪避和每秒回复6%的最大生命，持续18秒"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_saga": {
  "id": "uniequip_003_saga",
  "operatorId": "char_362_saga",
  "operatorName": "嵯峨",
  "name": "何处寻驮？",
  "type": "SOL-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +50 / 防御力 +28",
    "effect": "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％"
   },
   {
    "lv": 2,
    "stats": "攻击力 +62 / 防御力 +38",
    "effect": "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％ [劝善] 对生命值低于一半的单位造成的伤害提升10%；造成致命伤害时使敌人保留1点生命并使其重伤（击杀者技力+2）；嵯峨不攻击重伤单位"
   },
   {
    "lv": 3,
    "stats": "攻击力 +70 / 防御力 +44",
    "effect": "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％ [劝善] 对生命值低于一半的单位造成的伤害提升15%；造成致命伤害时使敌人保留1点生命并使其重伤（击杀者技力+2）；嵯峨不攻击重伤单位"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_siege": {
  "id": "uniequip_002_siege",
  "operatorId": "char_112_siege",
  "operatorName": "推进之王",
  "name": "“糖果盒”",
  "type": "SOL-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +60 / 防御力 +40",
    "effect": "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％"
   },
   {
    "lv": 2,
    "stats": "攻击力 +68 / 防御力 +46",
    "effect": "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％ [万兽之王] 所有【先锋】职业干员的攻击力和防御力各+8%，自身攻击力和防御力额外+6%"
   },
   {
    "lv": 3,
    "stats": "攻击力 +75 / 防御力 +50",
    "effect": "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％ [万兽之王] 所有【先锋】职业干员的攻击力和防御力各+8%，自身攻击力和防御力额外+8%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_siege": {
  "id": "uniequip_003_siege",
  "operatorId": "char_112_siege",
  "operatorName": "推进之王",
  "name": "“初诺”",
  "type": "SOL-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +200 / 攻击力 +65",
    "effect": "首次部署时部署费用-4"
   },
   {
    "lv": 2,
    "stats": "生命值 +240 / 攻击力 +74",
    "effect": "首次部署时部署费用-4 [粉碎] 周围四格内有敌人倒下时获得2点技力，场上随机另一名【先锋】职业干员获得1点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +260 / 攻击力 +82",
    "effect": "首次部署时部署费用-4 [粉碎] 周围四格内有敌人倒下时获得3点技力，场上随机另一名【先锋】职业干员获得1点技力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_narant": {
  "id": "uniequip_002_narant",
  "operatorId": "char_4138_narant",
  "operatorName": "娜仁图亚",
  "name": "“吹尽狂沙”",
  "type": "LPS-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +25 / 防御力 +25",
    "effect": "攻击周围8格的敌人时攻击力提升至110%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +35 / 防御力 +35",
    "effect": "攻击周围8格的敌人时攻击力提升至110% [“我见，我得”] 在场时，每次攻击到敌人偷取其25点攻击力（最高275点）与20点防御力（最高220点），攻击到周围8格的敌人时偷取触发2次"
   },
   {
    "lv": 3,
    "stats": "攻击力 +45 / 防御力 +45",
    "effect": "攻击周围8格的敌人时攻击力提升至110% [“我见，我得”] 在场时，每次攻击到敌人偷取其25点攻击力（最高300点）与20点防御力（最高240点），攻击到周围8格的敌人时偷取触发2次"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_narant": {
  "id": "uniequip_003_narant",
  "operatorId": "char_4138_narant",
  "operatorName": "娜仁图亚",
  "name": "“致我们的老大”",
  "type": "LPS-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +210 / 攻击力 +20",
    "effect": "每回收5次回旋投射物时获得1点技力"
   },
   {
    "lv": 2,
    "stats": "生命值 +260 / 攻击力 +32",
    "effect": "每回收5次回旋投射物时获得1点技力 [婀娜虚影] 获得35%的物理与法术闪避，周围8格内敌人的物理与法术命中率-25%；6秒内未受到伤害时，攻击力+10%"
   },
   {
    "lv": 3,
    "stats": "生命值 +300 / 攻击力 +40",
    "effect": "每回收5次回旋投射物时获得1点技力 [婀娜虚影] 获得35%的物理与法术闪避，周围8格内敌人的物理与法术命中率-30%；6秒内未受到伤害时，攻击力+15%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_orchd2": {
  "id": "uniequip_002_orchd2",
  "operatorId": "char_1048_orchd2",
  "operatorName": "焰狐龙梓兰",
  "name": "梓兰特制箭靶",
  "type": "ARC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +80 / 防御力 +10 / 再部署时间 -25",
    "effect": "再部署时间减少"
   },
   {
    "lv": 2,
    "stats": "攻击力 +100 / 防御力 +13 / 再部署时间 -25",
    "effect": "再部署时间减少 [翔虫机动] 再部署时间-17秒且不提高部署费用；部署至上次部署位置周围时，30秒内攻击力+20%并且可以部署在近战位"
   },
   {
    "lv": 3,
    "stats": "攻击力 +120 / 防御力 +16 / 再部署时间 -25",
    "effect": "再部署时间减少 [翔虫机动] 再部署时间-18秒且不提高部署费用；部署至上次部署位置周围更大范围时，30秒内攻击力+20%并且可以部署在近战位"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_shwaz": {
  "id": "uniequip_002_shwaz",
  "operatorId": "char_340_shwaz",
  "operatorName": "黑",
  "name": "定制弩配件套装",
  "type": "ARC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +130 / 攻击力 +55 / 再部署时间 -25",
    "effect": "再部署时间减少"
   },
   {
    "lv": 2,
    "stats": "生命值 +150 / 攻击力 +65 / 再部署时间 -25",
    "effect": "再部署时间减少 [交叉火力] 携带黑和另外至少一名【狙击】干员时，所有【狙击】干员的攻击力+11%"
   },
   {
    "lv": 3,
    "stats": "生命值 +170 / 攻击力 +75 / 再部署时间 -25",
    "effect": "再部署时间减少 [交叉火力] 携带黑和另外至少一名【狙击】干员时，所有【狙击】干员的攻击力+13%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_shwaz": {
  "id": "uniequip_003_shwaz",
  "operatorId": "char_340_shwaz",
  "operatorName": "黑",
  "name": "老剃刀",
  "type": "ARC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +80 / 防御力 +10",
    "effect": "攻击正前方的敌人时攻击力提升至105%且无视其物理闪避"
   },
   {
    "lv": 2,
    "stats": "攻击力 +100 / 防御力 +13",
    "effect": "攻击正前方的敌人时攻击力提升至105%且无视其物理闪避 [破甲箭头] 攻击时，20%几率当次攻击的攻击力提升至165%，并使命中目标的防御力下降25%，持续5秒"
   },
   {
    "lv": 3,
    "stats": "攻击力 +120 / 防御力 +16",
    "effect": "攻击正前方的敌人时攻击力提升至105%且无视其物理闪避 [破甲箭头] 攻击时，20%几率当次攻击的攻击力提升至170%，并使命中目标的防御力下降25%，持续5秒"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_ash": {
  "id": "uniequip_002_ash",
  "operatorId": "char_456_ash",
  "operatorName": "灰烬",
  "name": "破墙榴弹战术收纳包",
  "type": "MAR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +25",
    "effect": "范围内存在地面敌人时攻击速度+8"
   },
   {
    "lv": 2,
    "stats": "生命值 +160 / 攻击力 +33",
    "effect": "范围内存在地面敌人时攻击速度+8 [突击手] 首次部署时部署费用-4，部署后立即获得17技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +40",
    "effect": "范围内存在地面敌人时攻击速度+8 [突击手] 首次部署时部署费用-5，部署后立即获得17技力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_ash": {
  "id": "uniequip_003_ash",
  "operatorId": "char_456_ash",
  "operatorName": "灰烬",
  "name": "刺针式合金爆破弹",
  "type": "MAR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +90 / 攻击力 +14 / 防御力 +12",
    "effect": "攻击空中单位时攻击力提升至110%"
   },
   {
    "lv": 2,
    "stats": "生命值 +140 / 攻击力 +19 / 防御力 +16",
    "effect": "攻击空中单位时攻击力提升至110% [辅助装备] 部署后立即对攻击范围内一个敌人投掷闪光弹，使其和周围敌人晕眩5秒，且5秒内灰烬对这些敌人造成的物理伤害提升7%"
   },
   {
    "lv": 3,
    "stats": "生命值 +170 / 攻击力 +22 / 防御力 +19",
    "effect": "攻击空中单位时攻击力提升至110% [辅助装备] 部署后立即对攻击范围内一个敌人投掷闪光弹，使其和周围敌人晕眩6秒，且6秒内灰烬对这些敌人造成的物理伤害提升10%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_typhon": {
  "id": "uniequip_002_typhon",
  "operatorId": "char_2012_typhon",
  "operatorName": "提丰",
  "name": "自然的包容",
  "type": "SIE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +60",
    "effect": "攻击重量较重（重量等级大于等于3）的敌人时，攻击力提升至115%"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +78",
    "effect": "攻击重量较重（重量等级大于等于3）的敌人时，攻击力提升至115% [锐如兽牙] 连续攻击时逐渐无视敌人的防御力，最高无视其防御力的55%（每次攻击提升11%的无视防御比例），8秒内未攻击则失去加成"
   },
   {
    "lv": 3,
    "stats": "生命值 +210 / 攻击力 +90",
    "effect": "攻击重量较重（重量等级大于等于3）的敌人时，攻击力提升至115% [锐如兽牙] 连续攻击时逐渐无视敌人的防御力，最高无视其防御力的60%（每次攻击提升12%的无视防御比例），10秒内未攻击则失去加成"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_typhon": {
  "id": "uniequip_003_typhon",
  "operatorId": "char_2012_typhon",
  "operatorName": "提丰",
  "name": "冰原的影子",
  "type": "SIE-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +70 / 攻击速度 +5",
    "effect": "攻击越远的敌人造成的伤害越高（最高提升12%）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +84 / 攻击速度 +6",
    "effect": "攻击越远的敌人造成的伤害越高（最高提升12%） [重如沼泥] 技能期间对每个敌人前两次造成伤害时，攻击力提升至200%并使目标停顿3秒"
   },
   {
    "lv": 3,
    "stats": "攻击力 +94 / 攻击速度 +7",
    "effect": "攻击越远的敌人造成的伤害越高（最高提升12%） [重如沼泥] 技能期间对每个敌人前两次造成伤害时，攻击力提升至220%并使目标停顿3秒"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_004_typhon": {
  "id": "uniequip_004_typhon",
  "operatorId": "char_2012_typhon",
  "operatorName": "提丰",
  "name": "提丰特限证章",
  "type": "ISW-A",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +70",
    "effect": "在集成战略中，攻击重量较重（重量等级大于等于3）的敌人时无视其物理闪避且造成的物理伤害提升40%"
   },
   {
    "lv": 2,
    "stats": "生命值 +130 / 攻击力 +81",
    "effect": "在集成战略中，攻击重量较重（重量等级大于等于3）的敌人时无视其物理闪避且造成的物理伤害提升40% [重如沼泥] 技能期间对每个敌人首次造成伤害时，攻击力提升至160%并使目标停顿3秒； 在集成战略中，在场时始终标记1名全场最重的敌人，被标记的敌人受到停顿或晕眩时向其发射箭雨（每8秒至多触发1次），箭雨随机攻击目标周围的敌人造成8次相当于攻击力90%的物理伤害和0.1秒晕眩"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +90",
    "effect": "在集成战略中，攻击重量较重（重量等级大于等于3）的敌人时无视其物理闪避且造成的物理伤害提升40% [重如沼泥] 技能期间对每个敌人首次造成伤害时，攻击力提升至160%并使目标停顿3秒； 在集成战略中，在场时始终标记1名全场最重的敌人，被标记的敌人受到停顿或晕眩时向其发射箭雨（每8秒至多触发1次），箭雨随机攻击目标周围的敌人造成8次相当于攻击力110%的物理伤害和0.1秒晕眩"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_poca": {
  "id": "uniequip_002_poca",
  "operatorId": "char_197_poca",
  "operatorName": "早露",
  "name": "攻城器械训练装置",
  "type": "SIE-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +60 / 防御力 +30",
    "effect": "攻击重量较重（重量等级大于等于3）的敌人时，攻击力提升至115%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +78 / 防御力 +40",
    "effect": "攻击重量较重（重量等级大于等于3）的敌人时，攻击力提升至115% [深入骨髓] 攻击重量较重（重量等级大于等于3）的敌人时，无视其防御力的60%，并额外造成40%攻击力的物理伤害"
   },
   {
    "lv": 3,
    "stats": "攻击力 +90 / 防御力 +45",
    "effect": "攻击重量较重（重量等级大于等于3）的敌人时，攻击力提升至115% [深入骨髓] 攻击重量较重（重量等级大于等于3）的敌人时，无视其防御力的60%，并额外造成60%攻击力的物理伤害"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_poca": {
  "id": "uniequip_003_poca",
  "operatorId": "char_197_poca",
  "operatorName": "早露",
  "name": "“心”",
  "type": "SIE-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +70 / 防御力 +20",
    "effect": "攻击越远的敌人造成的伤害越高（最高提升12%）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +90 / 防御力 +25",
    "effect": "攻击越远的敌人造成的伤害越高（最高提升12%） [学生楷模] 编入队伍时，所有【乌萨斯学生自治团】干员攻击力+10%，每有一名【乌萨斯学生自治团】干员处于技能期间时，【乌萨斯学生自治团】干员的攻击力额外+11%（最多+33%）"
   },
   {
    "lv": 3,
    "stats": "攻击力 +100 / 防御力 +30",
    "effect": "攻击越远的敌人造成的伤害越高（最高提升12%） [学生楷模] 编入队伍时，所有【乌萨斯学生自治团】干员攻击力+12%，每有一名【乌萨斯学生自治团】干员处于技能期间时，【乌萨斯学生自治团】干员的攻击力额外+15%（最多+45%）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_phenxi": {
  "id": "uniequip_002_phenxi",
  "operatorId": "char_300_phenxi",
  "operatorName": "菲亚梅塔",
  "name": "“律外”特种弹药配给组",
  "type": "ART-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +48 / 防御力 +26",
    "effect": "攻击时无视敌人100点的防御力"
   },
   {
    "lv": 2,
    "stats": "攻击力 +60 / 防御力 +36",
    "effect": "攻击时无视敌人100点的防御力 [宣告终局] 技能持续期间外，攻击速度+27，技能期间攻击速度+5"
   },
   {
    "lv": 3,
    "stats": "攻击力 +70 / 防御力 +43",
    "effect": "攻击时无视敌人100点的防御力 [宣告终局] 技能持续期间外，攻击速度+30，技能期间攻击速度+10"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_phenxi": {
  "id": "uniequip_003_phenxi",
  "operatorId": "char_300_phenxi",
  "operatorName": "菲亚梅塔",
  "name": "漫长的旅途",
  "type": "ART-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +60 / 防御力 +17",
    "effect": "攻击被阻挡的敌人时攻击力提升至110%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +75 / 防御力 +26",
    "effect": "攻击被阻挡的敌人时攻击力提升至110% [陈述苦难] 自身生命会不断流失（该效果不会使生命降至30%以下）；生命值高于50%时获得+28%攻击力的精力充沛；高于80%效果翻倍"
   },
   {
    "lv": 3,
    "stats": "攻击力 +85 / 防御力 +32",
    "effect": "攻击被阻挡的敌人时攻击力提升至110% [陈述苦难] 自身生命会不断流失（该效果不会使生命降至50%以下）；生命值高于50%时获得+30%攻击力的精力充沛；高于80%效果翻倍"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_004_phenxi": {
  "id": "uniequip_004_phenxi",
  "operatorId": "char_300_phenxi",
  "operatorName": "菲亚梅塔",
  "name": "菲亚梅塔特限证章",
  "type": "ISW-A",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +85 / 攻击力 +65",
    "effect": "在集成战略中，首次部署时降低50%部署费用，且在倒下时仅一次立即重新部署"
   },
   {
    "lv": 2,
    "stats": "生命值 +100 / 攻击力 +80",
    "effect": "在集成战略中，首次部署时降低50%部署费用，且在倒下时仅一次立即重新部署 [陈述苦难] 自身生命会不断流失（该效果不会使生命降至0）；生命值高于50%时获得+25%攻击力的精力充沛；高于80%效果翻倍； 在集成战略中，生命流失速度减缓，菲亚梅塔精力充沛时，该天赋的攻击力加成提升100%，技能或技能期间的攻击，会以最后部署的另一名干员的攻击范围再度施放"
   },
   {
    "lv": 3,
    "stats": "生命值 +115 / 攻击力 +90",
    "effect": "在集成战略中，首次部署时降低50%部署费用，且在倒下时仅一次立即重新部署 [陈述苦难] 自身生命会不断流失（该效果不会使生命降至0）；生命值高于50%时获得+25%攻击力的精力充沛；高于80%效果翻倍； 在集成战略中，生命流失速度减缓，菲亚梅塔精力充沛时，该天赋的攻击力加成提升100%，技能或技能期间的攻击，会以最后部署的另一名干员的攻击范围再度施放，菲亚梅塔和该干员额外获得30攻速"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_sleach": {
  "id": "uniequip_002_sleach",
  "operatorId": "char_479_sleach",
  "operatorName": "琴柳",
  "name": "牧人的歌",
  "type": "BEA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 攻击力 +48",
    "effect": "技能发动期间阻挡数变为0，但使身前一名干员阻挡数+1"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 攻击力 +55",
    "effect": "技能发动期间阻挡数变为0，但使身前一名干员阻挡数+1 [不退之旗] 部署时自身持有军旗；军旗周围8格的干员攻击速度+12，敌人的攻击速度-12"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +68",
    "effect": "技能发动期间阻挡数变为0，但使身前一名干员阻挡数+1 [不退之旗] 部署时自身持有军旗；军旗周围8格的干员攻击速度+13，敌人的攻击速度-13"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_sleach": {
  "id": "uniequip_003_sleach",
  "operatorId": "char_479_sleach",
  "operatorName": "琴柳",
  "name": "“友谊万岁”",
  "type": "BEA-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +150 / 防御力 +45",
    "effect": "技能发动期间阻挡数变为0，但获得迷彩"
   },
   {
    "lv": 2,
    "stats": "生命值 +180 / 防御力 +60",
    "effect": "技能发动期间阻挡数变为0，但获得迷彩 [精神感召] 部署后，下一名部署的干员费用-2, 若该干员为地面干员，则部署后获得1点部署费用"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 防御力 +70",
    "effect": "技能发动期间阻挡数变为0，但获得迷彩 [精神感召] 部署后，下一名部署的干员费用-2, 若该干员为地面干员，则部署后获得2点部署费用"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_mgllan": {
  "id": "uniequip_002_mgllan",
  "operatorId": "char_248_mgllan",
  "operatorName": "麦哲伦",
  "name": "专业无人机操作模块",
  "type": "SUM-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +30",
    "effect": "首个召唤物部署时不消耗部署位（场上最后一个召唤物撤退或被击倒时不返还部署位）"
   },
   {
    "lv": 2,
    "stats": "生命值 +130 / 攻击力 +40",
    "effect": "首个召唤物部署时不消耗部署位（场上最后一个召唤物撤退或被击倒时不返还部署位） [光学折射配件] 无人机在部署后的23秒内处于隐匿状态（不会成为敌方远程单位的攻击目标），若麦哲伦在其周围四格则享受相同效果"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +50",
    "effect": "首个召唤物部署时不消耗部署位（场上最后一个召唤物撤退或被击倒时不返还部署位） [光学折射配件] 无人机在部署后的26秒内处于隐匿状态（不会成为敌方远程单位的攻击目标），若麦哲伦在其周围四格则享受相同效果"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_mgllan": {
  "id": "uniequip_003_mgllan",
  "operatorId": "char_248_mgllan",
  "operatorName": "麦哲伦",
  "name": "教学用龙腾无人机",
  "type": "SUM-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +25 / 防御力 +25",
    "effect": "召唤物持有上限+3，召唤物部署费用减少"
   },
   {
    "lv": 2,
    "stats": "攻击力 +34 / 防御力 +34",
    "effect": "召唤物持有上限+3，召唤物部署费用减少 [支援无人机·龙腾] 可以使用5个不阻挡敌人的无人机（最多同时部署4个），功能随技能选择而改变"
   },
   {
    "lv": 3,
    "stats": "攻击力 +40 / 防御力 +40",
    "effect": "召唤物持有上限+3，召唤物部署费用减少 [支援无人机·龙腾] 可以使用5个属性更强的不阻挡敌人的无人机（最多同时部署4个），功能随技能选择而改变"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_morphs": {
  "id": "uniequip_002_morphs",
  "operatorId": "char_4152_morphs",
  "operatorName": "莫菲丝",
  "name": "低语时光",
  "type": "SOC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +40",
    "effect": "攻击造成法术伤害，可以通过击倒敌人生成召唤物，可攻击到自身召唤物阻挡的敌人且攻击力提升至115%"
   },
   {
    "lv": 2,
    "stats": "生命值 +140 / 攻击力 +50",
    "effect": "攻击造成法术伤害，可以通过击倒敌人生成召唤物，可攻击到自身召唤物阻挡的敌人且攻击力提升至115% [碰碰撞圆舞曲] 卡尔顿被击倒时撞向周围的随机敌人，使其每0.1秒受到莫菲丝攻击力13%的法术伤害（持续0.5秒，不可叠加）；卡尔顿对敌人造成伤害时，使莫菲丝无视其0.9法术抗性（最多叠加15层）"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 攻击力 +60",
    "effect": "攻击造成法术伤害，可以通过击倒敌人生成召唤物，可攻击到自身召唤物阻挡的敌人且攻击力提升至115% [碰碰撞圆舞曲] 卡尔顿被击倒时撞向周围的随机敌人，使其每0.1秒受到莫菲丝攻击力15%的法术伤害（持续0.5秒，不可叠加）；卡尔顿对敌人造成伤害时，使莫菲丝无视其1法术抗性（最多叠加15层）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_necras": {
  "id": "uniequip_002_necras",
  "operatorId": "char_450_necras",
  "operatorName": "死芒",
  "name": "未处理的遗产",
  "type": "SOC-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +35",
    "effect": "攻击造成法术伤害，可以通过击倒敌人生成召唤物，可攻击到自身召唤物阻挡的敌人且攻击力提升至115%"
   },
   {
    "lv": 2,
    "stats": "生命值 +160 / 攻击力 +45",
    "effect": "攻击造成法术伤害，可以通过击倒敌人生成召唤物，可攻击到自身召唤物阻挡的敌人且攻击力提升至115% [复燃] 攻击范围内敌人被击倒时在10秒内自身攻击力+15%，并在攻击范围内生成一个悲叹的仆役，最多召唤3个，若无法再次召唤则使一个悲叹的仆役升级（提升阻挡数与更多的生命、攻击和防御）"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +55",
    "effect": "攻击造成法术伤害，可以通过击倒敌人生成召唤物，可攻击到自身召唤物阻挡的敌人且攻击力提升至115% [复燃] 自身和召唤物攻击范围内敌人被击倒时在10秒内自身攻击力+25%，并在攻击范围内生成一个悲叹的仆役，最多召唤3个，若无法再次召唤则使一个悲叹的仆役升级（提升阻挡数与更多的生命、攻击和防御）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_nasti": {
  "id": "uniequip_002_nasti",
  "operatorId": "char_4212_nasti",
  "operatorName": "娜斯提",
  "name": "工程师们",
  "type": "CRA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +78 / 攻击力 +26 / 防御力 +25",
    "effect": "的持有上限+1且部署费用减少"
   },
   {
    "lv": 2,
    "stats": "生命值 +102 / 攻击力 +32 / 防御力 +35",
    "effect": "的持有上限+1且部署费用减少 [前方施工] 可以携带3个(最多可部署2个)，效果根据技能改变而改变，首个装置部署费用减少"
   },
   {
    "lv": 3,
    "stats": "生命值 +145 / 攻击力 +40 / 防御力 +45",
    "effect": "的持有上限+1且部署费用减少 [前方施工] 可以携带3个(最多可部署2个)，效果根据技能改变而改变，首个装置部署费用减少；装置可与攻击范围内其他装置共同提供效果"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_ling": {
  "id": "uniequip_002_ling",
  "operatorId": "char_2023_ling",
  "operatorName": "令",
  "name": "诗短梦长",
  "type": "SUM-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +100 / 攻击力 +30",
    "effect": "召唤物持有上限+3，召唤物部署费用减少"
   },
   {
    "lv": 2,
    "stats": "生命值 +130 / 攻击力 +40",
    "effect": "召唤物持有上限+3，召唤物部署费用减少 [挑灯问梦] 可以使用5个召唤物（最多同时部署4个），功能随技能选择而改变"
   },
   {
    "lv": 3,
    "stats": "生命值 +150 / 攻击力 +50",
    "effect": "召唤物持有上限+3，召唤物部署费用减少 [挑灯问梦] 可以使用5个属性更强的召唤物（最多同时部署4个），功能随技能选择而改变"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_radian": {
  "id": "uniequip_002_radian",
  "operatorId": "char_4195_radian",
  "operatorName": "电弧",
  "name": "电弧特勤证章",
  "type": "SO-A",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +125 / 攻击力 +27",
    "effect": "在【岁的界园志异】中，召唤物持有上限+5，且召唤物被击倒或撤退时，有25％概率被回收"
   },
   {
    "lv": 2,
    "stats": "生命值 +145 / 攻击力 +36",
    "effect": "在【岁的界园志异】中，召唤物持有上限+5，且召唤物被击倒或撤退时，有25％概率被回收 [卡带里的灵感] 可以使用5个召唤物（最多同时部署3个），功能随技能选择而改变。在【岁的界园志异】中，召唤物再部署时间降低25％，且被击倒或撤退时电弧自身回复1点技力"
   },
   {
    "lv": 3,
    "stats": "生命值 +165 / 攻击力 +43",
    "effect": "在【岁的界园志异】中，召唤物持有上限+5，且召唤物被击倒或撤退时，有25％概率被回收 [卡带里的灵感] 可以使用5个召唤物（最多同时部署3个），功能随技能选择而改变。在【岁的界园志异】中，召唤物再部署时间降低50％，且被击倒或撤退时电弧自身回复2点技力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_radian": {
  "id": "uniequip_003_radian",
  "operatorId": "char_4195_radian",
  "operatorName": "电弧",
  "name": "新起点",
  "type": "SO-B",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +41",
    "effect": "在【岁的界园志异】中，自身额外攻击一个目标"
   },
   {
    "lv": 2,
    "stats": "攻击力 +54",
    "effect": "在【岁的界园志异】中，自身额外攻击一个目标 [卡带里的灵感] 可以使用5个召唤物（最多同时部署3个），功能随技能选择而改变。在【岁的界园志异】中，电弧会回收自身周围四格的召唤物，使自身立即回复20％最大生命值且之后攻击时对目标额外造成一次相当于攻击力20％的法术伤害（最多可叠加4次）"
   },
   {
    "lv": 3,
    "stats": "攻击力 +65",
    "effect": "在【岁的界园志异】中，自身额外攻击一个目标 [卡带里的灵感] 可以使用5个召唤物（最多同时部署3个），功能随技能选择而改变。在【岁的界园志异】中，电弧会回收自身周围四格的召唤物，使自身立即回复25％最大生命值且之后攻击时对目标额外造成一次相当于攻击力30％的法术伤害（最多可叠加4次）"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_cerber": {
  "id": "uniequip_002_cerber",
  "operatorId": "char_2013_cerber",
  "operatorName": "刻俄柏",
  "name": "“很干的面包”",
  "type": "CCR-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +130 / 攻击力 +40",
    "effect": "无视目标10点法术抗性"
   },
   {
    "lv": 2,
    "stats": "生命值 +160 / 攻击力 +55",
    "effect": "无视目标10点法术抗性 [剥壳] 攻击时对目标额外造成相当于其防御力45%的法术伤害，连续攻击同一目标时该比例逐次提升，最多提升至70%"
   },
   {
    "lv": 3,
    "stats": "生命值 +180 / 攻击力 +65",
    "effect": "无视目标10点法术抗性 [剥壳] 攻击时对目标额外造成相当于其防御力50%的法术伤害，连续攻击同一目标时该比例逐次提升，最多提升至75%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_cerber": {
  "id": "uniequip_003_cerber",
  "operatorId": "char_2013_cerber",
  "operatorName": "刻俄柏",
  "name": "“我打的刀”",
  "type": "CCR-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +80 / 攻击力 +40 / 防御力 +17",
    "effect": "普通攻击命中精英或领袖敌人时获得1点技力"
   },
   {
    "lv": 2,
    "stats": "生命值 +105 / 攻击力 +49 / 防御力 +21",
    "effect": "普通攻击命中精英或领袖敌人时获得1点技力 [独行长路] 部署时若周围四格内没有其他友方单位，攻击力+12%，攻击速度+12"
   },
   {
    "lv": 3,
    "stats": "生命值 +120 / 攻击力 +56 / 防御力 +23",
    "effect": "普通攻击命中精英或领袖敌人时获得1点技力 [独行长路] 部署时若周围四格内没有其他友方单位，攻击力+15%，攻击速度+15"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_aphris": {
  "id": "uniequip_002_aphris",
  "operatorId": "char_4229_aphris",
  "operatorName": "谬因",
  "name": "第三相态",
  "type": "BLA-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "部署费用 -8 / 生命值 +120 / 攻击力 +45",
    "effect": "部署费用减少"
   },
   {
    "lv": 2,
    "stats": "部署费用 -8 / 生命值 +165 / 攻击力 +60",
    "effect": "部署费用减少 [链路协议] 可以使用一个持续时间35秒的“中继器”，能改变自身的攻击方向，且使该次攻击距离+2；“中继器”在场时，自身攻击力+30%"
   },
   {
    "lv": 3,
    "stats": "部署费用 -8 / 生命值 +200 / 攻击力 +70",
    "effect": "部署费用减少 [链路协议] 可以使用一个持续时间35秒的“中继器”，“中继器”再部署时间变短，能改变自身的攻击方向，且使该次攻击距离+2；“中继器”在场时，自身攻击力+35%"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_ifrit": {
  "id": "uniequip_002_ifrit",
  "operatorId": "char_134_ifrit",
  "operatorName": "伊芙利特",
  "name": "“同熔”",
  "type": "BLA-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +50 / 攻击速度 +5",
    "effect": "攻击造成超远距离的群体法术伤害，距离越远伤害越高，最高达到110%"
   },
   {
    "lv": 2,
    "stats": "攻击力 +64 / 攻击速度 +6",
    "effect": "攻击造成超远距离的群体法术伤害，距离越远伤害越高，最高达到110% [莱茵回路] 每6秒额外回复2点技力，有20%概率额外回复5点技力"
   },
   {
    "lv": 3,
    "stats": "攻击力 +72 / 攻击速度 +7",
    "effect": "攻击造成超远距离的群体法术伤害，距离越远伤害越高，最高达到110% [莱茵回路] 每6秒额外回复2点技力，有30%概率额外回复5点技力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_ifrit": {
  "id": "uniequip_003_ifrit",
  "operatorId": "char_134_ifrit",
  "operatorName": "伊芙利特",
  "name": "“热成形记忆”",
  "type": "BLA-D",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +120 / 攻击力 +45",
    "effect": "造成法术伤害时附带相当于8%伤害的灼燃损伤"
   },
   {
    "lv": 2,
    "stats": "生命值 +165 / 攻击力 +60",
    "effect": "造成法术伤害时附带相当于8%伤害的灼燃损伤 [精神融解] 攻击范围内的敌军法术抗性-40%，若攻击目标处于灼燃损伤爆发期间，攻击对其额外造成相当于攻击力40%的元素伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +200 / 攻击力 +70",
    "effect": "造成法术伤害时附带相当于8%伤害的灼燃损伤 [精神融解] 攻击范围内的敌军法术抗性-40%，若攻击目标处于灼燃损伤爆发期间，攻击对其额外造成相当于攻击力50%的元素伤害"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_gdglow": {
  "id": "uniequip_002_gdglow",
  "operatorId": "char_377_gdglow",
  "operatorName": "澄闪",
  "name": "“辛劳之翼”",
  "type": "FUN-X",
  "levels": [
   {
    "lv": 1,
    "stats": "生命值 +90 / 攻击力 +22",
    "effect": "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（单元初始伤害提高，最高造成干员110%攻击力的伤害）"
   },
   {
    "lv": 2,
    "stats": "生命值 +110 / 攻击力 +32",
    "effect": "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（单元初始伤害提高，最高造成干员110%攻击力的伤害） [信标的愤怒] 技能开启后浮游单元攻击时有10%概率自爆（回到干员身边）对小范围敌人造成澄闪340%攻击力的法术伤害"
   },
   {
    "lv": 3,
    "stats": "生命值 +125 / 攻击力 +38",
    "effect": "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（单元初始伤害提高，最高造成干员110%攻击力的伤害） [信标的愤怒] 技能开启后浮游单元攻击时有10%概率自爆（回到干员身边）对小范围敌人造成澄闪360%攻击力的法术伤害"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_gdglow": {
  "id": "uniequip_003_gdglow",
  "operatorId": "char_377_gdglow",
  "operatorName": "澄闪",
  "name": "梦想终将实现",
  "type": "FUN-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +30 / 攻击速度 +5",
    "effect": "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（最高造成干员120%攻击力的伤害）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +40 / 攻击速度 +6",
    "effect": "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（最高造成干员120%攻击力的伤害） [精准导流] 自身与浮游单元无视敌人18点法术抗性"
   },
   {
    "lv": 3,
    "stats": "攻击力 +45 / 攻击速度 +7",
    "effect": "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（最高造成干员120%攻击力的伤害） [精准导流] 自身与浮游单元无视敌人20点法术抗性"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_lin": {
  "id": "uniequip_002_lin",
  "operatorId": "char_4080_lin",
  "operatorName": "林",
  "name": "“七窍玲珑”",
  "type": "PLX-X",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +62 / 防御力 +45",
    "effect": "通常时不攻击且防御力和法术抗性更大幅度提升，技能开启时保留部分效果且攻击造成群体法术伤害"
   },
   {
    "lv": 2,
    "stats": "攻击力 +70 / 防御力 +50",
    "effect": "通常时不攻击且防御力和法术抗性更大幅度提升，技能开启时保留部分效果且攻击造成群体法术伤害 [韬光] 受到攻击时，有50%几率回复2点技力"
   },
   {
    "lv": 3,
    "stats": "攻击力 +77 / 防御力 +53",
    "effect": "通常时不攻击且防御力和法术抗性更大幅度提升，技能开启时保留部分效果且攻击造成群体法术伤害 [韬光] 受到攻击时，有75%几率回复2点技力"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_003_lin": {
  "id": "uniequip_003_lin",
  "operatorId": "char_4080_lin",
  "operatorName": "林",
  "name": "“情与义”",
  "type": "PLX-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "攻击力 +50 / 防御力 +20",
    "effect": "范围内敌人越多造成的伤害越高（最高提升15%）"
   },
   {
    "lv": 2,
    "stats": "攻击力 +62 / 防御力 +30",
    "effect": "范围内敌人越多造成的伤害越高（最高提升15%） [计出万全] 拥有可以抵挡所有伤害的琉璃璧；琉璃璧在受到单次超过200点伤害时破碎，对周围所有敌人造成相当于林攻击力105%的法术伤害、使其晕眩1秒，并在7秒后再次生成"
   },
   {
    "lv": 3,
    "stats": "攻击力 +73 / 防御力 +40",
    "effect": "范围内敌人越多造成的伤害越高（最高提升15%） [计出万全] 拥有可以抵挡所有伤害的琉璃璧；琉璃璧在受到单次超过200点伤害时破碎，对周围所有敌人造成相当于林攻击力110%的法术伤害、使其晕眩1秒，并在6秒后再次生成"
   }
  ],
  "source": "game-data:battle_equip"
 },
 "uniequip_002_marcil": {
  "id": "uniequip_002_marcil",
  "operatorId": "char_4141_marcil",
  "operatorName": "玛露西尔",
  "name": "才女的藏书",
  "type": "SPC-Y",
  "levels": [
   {
    "lv": 1,
    "stats": "部署费用 -8 / 攻击力 +51 / 攻击速度 +5",
    "effect": "部署费用减少"
   },
   {
    "lv": 2,
    "stats": "部署费用 -8 / 攻击力 +68 / 攻击速度 +6",
    "effect": "部署费用减少 [可靠的同伴] 初始魔力+35，编队中有4名【莱欧斯小队】干员时，所有【莱欧斯小队】干员攻击速度+25，防御力+35%"
   },
   {
    "lv": 3,
    "stats": "部署费用 -8 / 攻击力 +82 / 攻击速度 +7",
    "effect": "部署费用减少 [可靠的同伴] 初始魔力+40，编队中有4名【莱欧斯小队】干员时，所有【莱欧斯小队】干员攻击速度+25，防御力+35%"
   }
  ],
  "source": "game-data:battle_equip"
 }
};

window.SP_MODULE_BY_OPERATOR = {
 "sbell2": "uniequip_002_sbell2",
 "yak": "uniequip_002_yak",
 "kjera": "uniequip_002_kjera",
 "harold": "uniequip_002_harold",
 "gnosis": "uniequip_002_gnosis",
 "degen": "uniequip_002_blkkgt",
 "pramanix": "uniequip_002_slbell",
 "svash2": "uniequip_002_svash2",
 "cetsyr": "uniequip_002_cetsyr",
 "lisa": "uniequip_002_lisa",
 "snhunt": "uniequip_002_snhunt",
 "bldsk": "uniequip_002_bldsk",
 "archet": "uniequip_002_archet",
 "char_4137_udflow": "uniequip_002_udflow",
 "char_127_estell": "uniequip_002_estell",
 "char_469_indigo": "uniequip_002_indigo",
 "char_337_utage": "uniequip_002_utage",
 "char_496_wildmn": "uniequip_002_wildmn",
 "char_4139_papyrs": "uniequip_002_papyrs",
 "char_258_podego": "uniequip_002_podego",
 "char_381_bubble": "uniequip_002_bubble",
 "char_143_ghost": "uniequip_002_ghost",
 "char_4016_kazema": "uniequip_002_kazema",
 "char_140_whitew": "uniequip_002_whitew",
 "char_4207_branch": "uniequip_002_branch",
 "char_237_gravel": "uniequip_002_gravel",
 "char_4151_tinman": "uniequip_002_tinman",
 "char_263_skadi": "uniequip_002_skadi",
 "char_4054_malist": "uniequip_002_malist",
 "char_423_blemsh": "uniequip_002_blemsh",
 "char_150_snakek": "uniequip_002_snakek",
 "char_427_vigil": "uniequip_002_vigil",
 "char_4162_cathy": "uniequip_002_cathy",
 "char_4026_vulpis": "uniequip_002_vulpis",
 "char_474_glady": "uniequip_002_glady",
 "char_437_mizuki": "uniequip_002_mizuki",
 "char_420_flamtl": "uniequip_002_flamtl",
 "char_1040_blaze2": "uniequip_002_blaze2",
 "char_430_fartth": "uniequip_002_fartth",
 "char_4145_ulpia": "uniequip_002_ulpia",
 "char_426_billro": "uniequip_002_billro",
 "char_4010_etlchi": "uniequip_002_etlchi",
 "char_350_surtr": "uniequip_002_surtr",
 "char_1039_thorn2": "uniequip_002_thorn2",
 "char_202_demkni": "uniequip_002_demkni",
 "char_2015_dusk": "uniequip_002_dusk",
 "char_4064_mlynar": "uniequip_002_mlynar",
 "char_341_sntlla": "uniequip_002_sntlla",
 "char_264_f12yin": "uniequip_002_f12yin",
 "char_291_aglina": "uniequip_002_aglina",
 "char_4146_nymph": "uniequip_002_nymph",
 "char_1023_ghost2": "uniequip_002_ghost2",
 "char_4193_lemuen": "uniequip_002_lemuen",
 "char_2026_yu": "uniequip_002_yu",
 "char_1012_skadi2": "uniequip_002_skadi2",
 "char_472_pasngr": "uniequip_002_pasngr",
 "char_1019_siege2": "uniequip_002_siege2",
 "char_249_mlyss": "uniequip_002_mlyss",
 "char_4042_lumen": "uniequip_002_lumen",
 "char_4082_qiubai": "uniequip_002_qiubai",
 "char_391_rosmon": "uniequip_002_rosmon",
 "char_1047_halo2": "uniequip_002_halo2",
 "char_4058_pepe": "uniequip_002_pepe",
 "char_1038_whitw2": "uniequip_002_whitw2",
 "char_1014_nearl2": "uniequip_002_nearl2",
 "t8_01": "uniequip_002_frncat",
 "t8_02": "uniequip_002_swllow",
 "char_1016_agoat2": "uniequip_002_agoat2",
 "t8_05": "uniequip_002_quercu",
 "t8_06": "uniequip_002_jaksel",
 "t8_04": "uniequip_002_varkis",
 "t8_03": "uniequip_002_cammou",
 "t8_07": "uniequip_002_frostl",
 "t8_09": "uniequip_002_chnut",
 "t8_10": "uniequip_002_leto",
 "t8_08": "uniequip_002_bison",
 "t8_12": "uniequip_002_skgoat",
 "t8_11": "uniequip_002_meteo",
 "t8_13": "uniequip_002_kaitou",
 "t8_14": "uniequip_002_bluep",
 "t8_16": "uniequip_002_aosta",
 "t8_17": "uniequip_002_christ",
 "t8_15": "uniequip_002_liesel",
 "t8_22": "uniequip_002_astesi",
 "t8_20": "uniequip_002_mitm",
 "t8_23": "uniequip_002_rosesa",
 "t8_21": "uniequip_002_ju",
 "t8_19": "uniequip_002_greyy2",
 "t8_24": "uniequip_002_glassb",
 "t8_25": "uniequip_002_sidero",
 "t8_26": "uniequip_002_halo",
 "t8_27": "uniequip_002_cuttle",
 "t8_28": "uniequip_002_pianst",
 "t8_29": "uniequip_002_turdus",
 "t8_30": "uniequip_002_highmo",
 "t8_33": "uniequip_002_aurora",
 "t8_34": "uniequip_002_brigid",
 "t8_31": "uniequip_002_hbound",
 "t8_36": "uniequip_002_ethan",
 "t8_38": "uniequip_002_nothin",
 "t8_35": "uniequip_002_kichi",
 "t8_39": "uniequip_002_fang2",
 "t8_37": "uniequip_002_robrta",
 "t8_40": "uniequip_002_alga",
 "t8_43": "uniequip_002_amgoat",
 "t8_41": "uniequip_002_buildr",
 "t8_44": "uniequip_002_helage",
 "t8_42": "uniequip_002_ebnhlz",
 "t8_46": "uniequip_002_weedy",
 "t8_45": "uniequip_002_veen",
 "t8_48": "uniequip_002_jesca2",
 "t8_49": "uniequip_002_ironmn",
 "t8_47": "uniequip_002_zumama",
 "t8_50": "uniequip_002_judge",
 "t8_51": "uniequip_002_cqbw",
 "t8_55": "uniequip_002_cgbird",
 "t8_53": "uniequip_002_slent2",
 "t8_54": "uniequip_002_hodrer",
 "t8_56": "uniequip_002_headb2",
 "t8_52": "uniequip_002_heyak",
 "t8_59": "uniequip_002_shu",
 "t8_57": "uniequip_002_irene",
 "t8_58": "uniequip_002_thorns",
 "t8_61": "uniequip_002_demetr",
 "t8_64": "uniequip_002_closur",
 "t8_62": "uniequip_002_lmlee",
 "t8_60": "uniequip_002_vvana",
 "t8_63": "uniequip_002_monstr",
 "t8_65": "uniequip_002_bgsnow",
 "t8_67": "uniequip_002_amiya",
 "t8_71": "uniequip_002_mantra",
 "t8_72": "uniequip_002_haruka",
 "t8_75": "uniequip_002_pallas",
 "t8_70": "uniequip_002_logos",
 "t8_69": "uniequip_002_phatm2",
 "t8_73": "uniequip_002_mcnist",
 "char_103_angel": "uniequip_002_angel",
 "char_1033_swire2": "uniequip_002_swire2",
 "char_4194_rmixer": "uniequip_002_rmixer",
 "char_213_mostma": "uniequip_002_mostma",
 "char_4087_ines": "uniequip_002_ines",
 "char_222_bpipe": "uniequip_002_bpipe",
 "char_1028_texas2": "uniequip_002_texas2",
 "char_136_hsguma": "uniequip_002_hsguma",
 "char_311_mudrok": "uniequip_002_mudrok",
 "char_172_svrash": "uniequip_002_svrash",
 "char_1026_gvial2": "uniequip_002_gvial2",
 "char_1032_excu2": "uniequip_002_excu2",
 "char_4056_titi": "uniequip_002_titi",
 "char_4039_horn": "uniequip_002_horn",
 "char_1020_reed2": "uniequip_002_reed2",
 "char_245_cello": "uniequip_002_cello",
 "char_1041_angel2": "uniequip_002_angel2",
 "char_4169_caledo": "uniequip_002_caledo",
 "char_4078_bdhkgt": "uniequip_002_bdhkgt",
 "char_609_acguad": "uniequip_002_acguad",
 "char_617_sharp2": "uniequip_002_sharp2",
 "char_612_accast": "uniequip_002_accast",
 "char_613_acmedc": "uniequip_002_acmedc",
 "char_611_acnipe": "uniequip_002_acnipe",
 "char_610_acfend": "uniequip_002_acfend",
 "char_614_acsupo": "uniequip_002_acsupo",
 "char_615_acspec": "uniequip_002_acspec",
 "char_608_acpion": "uniequip_002_acpion",
 "char_4123_ela": "uniequip_002_ela",
 "char_4048_doroth": "uniequip_002_doroth",
 "char_4217_makoto": "uniequip_002_makoto",
 "char_147_shining": "uniequip_002_shining",
 "char_2027_wang": "uniequip_002_wang",
 "char_1502_crosly": "uniequip_002_crosly",
 "char_1029_yato2": "uniequip_002_yato2",
 "char_250_phatom": "uniequip_002_phatom",
 "char_4246_dminon": "uniequip_002_dminon",
 "char_4132_ascln": "uniequip_002_ascln",
 "char_225_haak": "uniequip_002_haak",
 "char_003_kalts": "uniequip_002_kalts",
 "char_1050_chen3": "uniequip_002_chen3",
 "char_017_huang": "uniequip_002_huang",
 "char_010_chen": "uniequip_002_chen",
 "char_1043_leizi2": "uniequip_002_leizi2",
 "char_4011_lessng": "uniequip_002_lessng",
 "char_4121_zuole": "uniequip_002_zuole",
 "char_4235_thumpy": "uniequip_002_thumpy",
 "char_2014_nian": "uniequip_002_nian",
 "char_4182_oblvns": "uniequip_002_oblvns",
 "char_2024_chyue": "uniequip_002_chyue",
 "char_1044_hsgma2": "uniequip_002_hsgma2",
 "char_4117_ray": "uniequip_002_ray",
 "char_1013_chen2": "uniequip_002_chen2",
 "char_1035_wisdel": "uniequip_002_wisdel",
 "char_362_saga": "uniequip_002_saga",
 "char_112_siege": "uniequip_002_siege",
 "char_4138_narant": "uniequip_002_narant",
 "char_1048_orchd2": "uniequip_002_orchd2",
 "char_340_shwaz": "uniequip_002_shwaz",
 "char_456_ash": "uniequip_002_ash",
 "char_2012_typhon": "uniequip_002_typhon",
 "char_197_poca": "uniequip_002_poca",
 "char_300_phenxi": "uniequip_002_phenxi",
 "char_479_sleach": "uniequip_002_sleach",
 "char_248_mgllan": "uniequip_002_mgllan",
 "char_4152_morphs": "uniequip_002_morphs",
 "char_450_necras": "uniequip_002_necras",
 "char_4212_nasti": "uniequip_002_nasti",
 "char_2023_ling": "uniequip_002_ling",
 "char_4195_radian": "uniequip_002_radian",
 "char_2013_cerber": "uniequip_002_cerber",
 "char_4229_aphris": "uniequip_002_aphris",
 "char_134_ifrit": "uniequip_002_ifrit",
 "char_377_gdglow": "uniequip_002_gdglow",
 "char_4080_lin": "uniequip_002_lin",
 "char_4141_marcil": "uniequip_002_marcil"
};

window.SP_OPERATOR_MODULES = {
 "sbell2": [
  "uniequip_002_sbell2"
 ],
 "yak": [
  "uniequip_002_yak"
 ],
 "kjera": [
  "uniequip_002_kjera"
 ],
 "harold": [
  "uniequip_002_harold"
 ],
 "gnosis": [
  "uniequip_002_gnosis",
  "uniequip_003_gnosis",
  "uniequip_004_gnosis"
 ],
 "degen": [
  "uniequip_002_blkkgt",
  "uniequip_003_blkkgt"
 ],
 "pramanix": [
  "uniequip_002_slbell"
 ],
 "svash2": [
  "uniequip_002_svash2"
 ],
 "cetsyr": [
  "uniequip_002_cetsyr"
 ],
 "lisa": [
  "uniequip_002_lisa",
  "uniequip_003_lisa"
 ],
 "snhunt": [
  "uniequip_002_snhunt"
 ],
 "bldsk": [
  "uniequip_002_bldsk"
 ],
 "archet": [
  "uniequip_002_archet",
  "uniequip_003_archet",
  "uniequip_004_archet"
 ],
 "char_4137_udflow": [
  "uniequip_002_udflow"
 ],
 "char_127_estell": [
  "uniequip_002_estell"
 ],
 "char_469_indigo": [
  "uniequip_002_indigo"
 ],
 "char_337_utage": [
  "uniequip_002_utage"
 ],
 "char_496_wildmn": [
  "uniequip_002_wildmn"
 ],
 "char_4139_papyrs": [
  "uniequip_002_papyrs"
 ],
 "char_258_podego": [
  "uniequip_002_podego"
 ],
 "char_381_bubble": [
  "uniequip_002_bubble"
 ],
 "char_143_ghost": [
  "uniequip_002_ghost"
 ],
 "char_4016_kazema": [
  "uniequip_002_kazema"
 ],
 "char_140_whitew": [
  "uniequip_002_whitew"
 ],
 "char_4207_branch": [
  "uniequip_002_branch"
 ],
 "char_237_gravel": [
  "uniequip_002_gravel"
 ],
 "char_4151_tinman": [
  "uniequip_002_tinman"
 ],
 "char_263_skadi": [
  "uniequip_002_skadi",
  "uniequip_003_skadi"
 ],
 "char_4054_malist": [
  "uniequip_002_malist"
 ],
 "char_423_blemsh": [
  "uniequip_002_blemsh",
  "uniequip_003_blemsh"
 ],
 "char_150_snakek": [
  "uniequip_002_snakek"
 ],
 "char_427_vigil": [
  "uniequip_002_vigil",
  "uniequip_003_vigil"
 ],
 "char_4162_cathy": [
  "uniequip_002_cathy"
 ],
 "char_4026_vulpis": [
  "uniequip_002_vulpis",
  "uniequip_003_vulpis"
 ],
 "char_474_glady": [
  "uniequip_002_glady",
  "uniequip_003_glady"
 ],
 "char_437_mizuki": [
  "uniequip_002_mizuki",
  "uniequip_003_mizuki",
  "uniequip_004_mizuki"
 ],
 "char_420_flamtl": [
  "uniequip_002_flamtl",
  "uniequip_003_flamtl"
 ],
 "char_1040_blaze2": [
  "uniequip_002_blaze2",
  "uniequip_003_blaze2"
 ],
 "char_430_fartth": [
  "uniequip_002_fartth",
  "uniequip_003_fartth"
 ],
 "char_4145_ulpia": [
  "uniequip_002_ulpia",
  "uniequip_003_ulpia"
 ],
 "char_426_billro": [
  "uniequip_002_billro",
  "uniequip_003_billro"
 ],
 "char_4010_etlchi": [
  "uniequip_002_etlchi",
  "uniequip_003_etlchi"
 ],
 "char_350_surtr": [
  "uniequip_002_surtr",
  "uniequip_003_surtr"
 ],
 "char_1039_thorn2": [
  "uniequip_002_thorn2"
 ],
 "char_202_demkni": [
  "uniequip_002_demkni",
  "uniequip_003_demkni"
 ],
 "char_2015_dusk": [
  "uniequip_002_dusk",
  "uniequip_003_dusk",
  "uniequip_004_dusk"
 ],
 "char_4064_mlynar": [
  "uniequip_002_mlynar"
 ],
 "char_341_sntlla": [
  "uniequip_002_sntlla"
 ],
 "char_264_f12yin": [
  "uniequip_002_f12yin",
  "uniequip_003_f12yin"
 ],
 "char_291_aglina": [
  "uniequip_002_aglina",
  "uniequip_003_aglina",
  "uniequip_004_aglina"
 ],
 "char_4146_nymph": [
  "uniequip_002_nymph",
  "uniequip_003_nymph"
 ],
 "char_1023_ghost2": [
  "uniequip_002_ghost2",
  "uniequip_003_ghost2",
  "uniequip_004_ghost2"
 ],
 "char_4193_lemuen": [
  "uniequip_002_lemuen"
 ],
 "char_2026_yu": [
  "uniequip_002_yu"
 ],
 "char_1012_skadi2": [
  "uniequip_002_skadi2",
  "uniequip_003_skadi2"
 ],
 "char_472_pasngr": [
  "uniequip_002_pasngr",
  "uniequip_003_pasngr",
  "uniequip_004_pasngr"
 ],
 "char_1019_siege2": [
  "uniequip_002_siege2",
  "uniequip_003_siege2"
 ],
 "char_249_mlyss": [
  "uniequip_002_mlyss",
  "uniequip_003_mlyss",
  "uniequip_004_mlyss"
 ],
 "char_4042_lumen": [
  "uniequip_002_lumen",
  "uniequip_003_lumen"
 ],
 "char_4082_qiubai": [
  "uniequip_002_qiubai",
  "uniequip_003_qiubai"
 ],
 "char_391_rosmon": [
  "uniequip_002_rosmon",
  "uniequip_003_rosmon"
 ],
 "char_1047_halo2": [
  "uniequip_002_halo2",
  "uniequip_003_halo2"
 ],
 "char_4058_pepe": [
  "uniequip_002_pepe",
  "uniequip_003_pepe"
 ],
 "char_1038_whitw2": [
  "uniequip_002_whitw2"
 ],
 "char_1014_nearl2": [
  "uniequip_002_nearl2",
  "uniequip_003_nearl2"
 ],
 "t8_01": [
  "uniequip_002_frncat"
 ],
 "t8_02": [
  "uniequip_002_swllow"
 ],
 "char_1016_agoat2": [
  "uniequip_002_agoat2",
  "uniequip_003_agoat2"
 ],
 "t8_05": [
  "uniequip_002_quercu"
 ],
 "t8_06": [
  "uniequip_002_jaksel"
 ],
 "t8_04": [
  "uniequip_002_varkis"
 ],
 "t8_03": [
  "uniequip_002_cammou"
 ],
 "t8_07": [
  "uniequip_002_frostl"
 ],
 "t8_09": [
  "uniequip_002_chnut"
 ],
 "t8_10": [
  "uniequip_002_leto"
 ],
 "t8_08": [
  "uniequip_002_bison"
 ],
 "t8_12": [
  "uniequip_002_skgoat"
 ],
 "t8_11": [
  "uniequip_002_meteo"
 ],
 "t8_13": [
  "uniequip_002_kaitou"
 ],
 "t8_14": [
  "uniequip_002_bluep"
 ],
 "t8_16": [
  "uniequip_002_aosta"
 ],
 "t8_17": [
  "uniequip_002_christ"
 ],
 "t8_15": [
  "uniequip_002_liesel"
 ],
 "t8_22": [
  "uniequip_002_astesi"
 ],
 "t8_20": [
  "uniequip_002_mitm"
 ],
 "t8_23": [
  "uniequip_002_rosesa"
 ],
 "t8_21": [
  "uniequip_002_ju"
 ],
 "t8_19": [
  "uniequip_002_greyy2"
 ],
 "t8_24": [
  "uniequip_002_glassb"
 ],
 "t8_25": [
  "uniequip_002_sidero"
 ],
 "t8_26": [
  "uniequip_002_halo"
 ],
 "t8_27": [
  "uniequip_002_cuttle"
 ],
 "t8_28": [
  "uniequip_002_pianst"
 ],
 "t8_29": [
  "uniequip_002_turdus"
 ],
 "t8_30": [
  "uniequip_002_highmo"
 ],
 "t8_33": [
  "uniequip_002_aurora"
 ],
 "t8_34": [
  "uniequip_002_brigid"
 ],
 "t8_31": [
  "uniequip_002_hbound"
 ],
 "t8_36": [
  "uniequip_002_ethan"
 ],
 "t8_38": [
  "uniequip_002_nothin"
 ],
 "t8_35": [
  "uniequip_002_kichi"
 ],
 "t8_39": [
  "uniequip_002_fang2"
 ],
 "t8_37": [
  "uniequip_002_robrta"
 ],
 "t8_40": [
  "uniequip_002_alga"
 ],
 "t8_43": [
  "uniequip_002_amgoat",
  "uniequip_003_amgoat"
 ],
 "t8_41": [
  "uniequip_002_buildr"
 ],
 "t8_44": [
  "uniequip_002_helage",
  "uniequip_003_helage"
 ],
 "t8_42": [
  "uniequip_002_ebnhlz",
  "uniequip_003_ebnhlz",
  "uniequip_004_ebnhlz"
 ],
 "t8_46": [
  "uniequip_002_weedy",
  "uniequip_003_weedy"
 ],
 "t8_45": [
  "uniequip_002_veen"
 ],
 "t8_48": [
  "uniequip_002_jesca2",
  "uniequip_003_jesca2"
 ],
 "t8_49": [
  "uniequip_002_ironmn",
  "uniequip_003_ironmn"
 ],
 "t8_47": [
  "uniequip_002_zumama",
  "uniequip_003_zumama",
  "uniequip_004_zumama"
 ],
 "t8_50": [
  "uniequip_002_judge",
  "uniequip_003_judge"
 ],
 "t8_51": [
  "uniequip_002_cqbw",
  "uniequip_003_cqbw"
 ],
 "t8_55": [
  "uniequip_002_cgbird",
  "uniequip_003_cgbird"
 ],
 "t8_53": [
  "uniequip_002_slent2",
  "uniequip_003_slent2"
 ],
 "t8_54": [
  "uniequip_002_hodrer",
  "uniequip_003_hodrer"
 ],
 "t8_56": [
  "uniequip_002_headb2"
 ],
 "t8_52": [
  "uniequip_002_heyak",
  "uniequip_003_heyak",
  "uniequip_004_heyak"
 ],
 "t8_59": [
  "uniequip_002_shu",
  "uniequip_003_shu"
 ],
 "t8_57": [
  "uniequip_002_irene",
  "uniequip_003_irene",
  "uniequip_004_irene"
 ],
 "t8_58": [
  "uniequip_002_thorns",
  "uniequip_003_thorns"
 ],
 "t8_61": [
  "uniequip_002_demetr"
 ],
 "t8_64": [
  "uniequip_002_closur"
 ],
 "t8_62": [
  "uniequip_002_lmlee",
  "uniequip_003_lmlee"
 ],
 "t8_60": [
  "uniequip_003_vvana",
  "uniequip_002_vvana"
 ],
 "t8_63": [
  "uniequip_002_monstr"
 ],
 "t8_65": [
  "uniequip_002_bgsnow",
  "uniequip_003_bgsnow"
 ],
 "t8_67": [
  "uniequip_002_amiya"
 ],
 "t8_71": [
  "uniequip_002_mantra"
 ],
 "t8_72": [
  "uniequip_002_haruka"
 ],
 "t8_75": [
  "uniequip_002_pallas",
  "uniequip_003_pallas"
 ],
 "t8_70": [
  "uniequip_003_logos",
  "uniequip_002_logos"
 ],
 "t8_69": [
  "uniequip_002_phatm2"
 ],
 "t8_73": [
  "uniequip_002_mcnist"
 ],
 "char_103_angel": [
  "uniequip_002_angel",
  "uniequip_003_angel"
 ],
 "char_1033_swire2": [
  "uniequip_002_swire2",
  "uniequip_003_swire2",
  "uniequip_004_swire2"
 ],
 "char_4194_rmixer": [
  "uniequip_002_rmixer",
  "uniequip_003_rmixer"
 ],
 "char_213_mostma": [
  "uniequip_003_mostma",
  "uniequip_002_mostma"
 ],
 "char_4087_ines": [
  "uniequip_002_ines"
 ],
 "char_222_bpipe": [
  "uniequip_002_bpipe",
  "uniequip_003_bpipe"
 ],
 "char_1028_texas2": [
  "uniequip_003_texas2",
  "uniequip_002_texas2"
 ],
 "char_136_hsguma": [
  "uniequip_003_hsguma",
  "uniequip_002_hsguma"
 ],
 "char_311_mudrok": [
  "uniequip_002_mudrok",
  "uniequip_003_mudrok"
 ],
 "char_172_svrash": [
  "uniequip_002_svrash"
 ],
 "char_1026_gvial2": [
  "uniequip_002_gvial2",
  "uniequip_003_gvial2",
  "uniequip_004_gvial2"
 ],
 "char_1032_excu2": [
  "uniequip_002_excu2",
  "uniequip_003_excu2"
 ],
 "char_4056_titi": [
  "uniequip_002_titi"
 ],
 "char_4039_horn": [
  "uniequip_002_horn",
  "uniequip_003_horn",
  "uniequip_004_horn"
 ],
 "char_1020_reed2": [
  "uniequip_002_reed2",
  "uniequip_003_reed2"
 ],
 "char_245_cello": [
  "uniequip_002_cello",
  "uniequip_003_cello"
 ],
 "char_1041_angel2": [
  "uniequip_002_angel2"
 ],
 "char_4169_caledo": [
  "uniequip_002_caledo"
 ],
 "char_4078_bdhkgt": [
  "uniequip_002_bdhkgt"
 ],
 "char_609_acguad": [
  "uniequip_002_acguad"
 ],
 "char_617_sharp2": [
  "uniequip_002_sharp2"
 ],
 "char_612_accast": [
  "uniequip_002_accast"
 ],
 "char_613_acmedc": [
  "uniequip_002_acmedc"
 ],
 "char_611_acnipe": [
  "uniequip_002_acnipe"
 ],
 "char_610_acfend": [
  "uniequip_002_acfend"
 ],
 "char_614_acsupo": [
  "uniequip_002_acsupo"
 ],
 "char_615_acspec": [
  "uniequip_002_acspec"
 ],
 "char_608_acpion": [
  "uniequip_002_acpion"
 ],
 "char_4123_ela": [
  "uniequip_002_ela"
 ],
 "char_4048_doroth": [
  "uniequip_003_doroth",
  "uniequip_002_doroth"
 ],
 "char_4217_makoto": [
  "uniequip_002_makoto"
 ],
 "char_147_shining": [
  "uniequip_003_shining",
  "uniequip_002_shining"
 ],
 "char_2027_wang": [
  "uniequip_002_wang"
 ],
 "char_1502_crosly": [
  "uniequip_002_crosly",
  "uniequip_003_crosly"
 ],
 "char_1029_yato2": [
  "uniequip_002_yato2",
  "uniequip_003_yato2"
 ],
 "char_250_phatom": [
  "uniequip_002_phatom",
  "uniequip_003_phatom",
  "uniequip_004_phatom"
 ],
 "char_4246_dminon": [
  "uniequip_002_dminon"
 ],
 "char_4132_ascln": [
  "uniequip_002_ascln",
  "uniequip_003_ascln"
 ],
 "char_225_haak": [
  "uniequip_002_haak",
  "uniequip_003_haak"
 ],
 "char_003_kalts": [
  "uniequip_002_kalts",
  "uniequip_003_kalts",
  "uniequip_004_kalts"
 ],
 "char_1050_chen3": [
  "uniequip_002_chen3"
 ],
 "char_017_huang": [
  "uniequip_002_huang",
  "uniequip_003_huang"
 ],
 "char_010_chen": [
  "uniequip_002_chen",
  "uniequip_003_chen"
 ],
 "char_1043_leizi2": [
  "uniequip_002_leizi2"
 ],
 "char_4011_lessng": [
  "uniequip_002_lessng",
  "uniequip_003_lessng"
 ],
 "char_4121_zuole": [
  "uniequip_002_zuole",
  "uniequip_003_zuole"
 ],
 "char_4235_thumpy": [
  "uniequip_002_thumpy"
 ],
 "char_2014_nian": [
  "uniequip_002_nian",
  "uniequip_003_nian"
 ],
 "char_4182_oblvns": [
  "uniequip_002_oblvns"
 ],
 "char_2024_chyue": [
  "uniequip_002_chyue",
  "uniequip_003_chyue"
 ],
 "char_1044_hsgma2": [
  "uniequip_002_hsgma2"
 ],
 "char_4117_ray": [
  "uniequip_002_ray",
  "uniequip_003_ray"
 ],
 "char_1013_chen2": [
  "uniequip_002_chen2",
  "uniequip_003_chen2"
 ],
 "char_1035_wisdel": [
  "uniequip_002_wisdel"
 ],
 "char_362_saga": [
  "uniequip_003_saga",
  "uniequip_002_saga"
 ],
 "char_112_siege": [
  "uniequip_002_siege",
  "uniequip_003_siege"
 ],
 "char_4138_narant": [
  "uniequip_002_narant",
  "uniequip_003_narant"
 ],
 "char_1048_orchd2": [
  "uniequip_002_orchd2"
 ],
 "char_340_shwaz": [
  "uniequip_002_shwaz",
  "uniequip_003_shwaz"
 ],
 "char_456_ash": [
  "uniequip_003_ash",
  "uniequip_002_ash"
 ],
 "char_2012_typhon": [
  "uniequip_002_typhon",
  "uniequip_003_typhon",
  "uniequip_004_typhon"
 ],
 "char_197_poca": [
  "uniequip_002_poca",
  "uniequip_003_poca"
 ],
 "char_300_phenxi": [
  "uniequip_003_phenxi",
  "uniequip_002_phenxi",
  "uniequip_004_phenxi"
 ],
 "char_479_sleach": [
  "uniequip_002_sleach",
  "uniequip_003_sleach"
 ],
 "char_248_mgllan": [
  "uniequip_002_mgllan",
  "uniequip_003_mgllan"
 ],
 "char_4152_morphs": [
  "uniequip_002_morphs"
 ],
 "char_450_necras": [
  "uniequip_002_necras"
 ],
 "char_4212_nasti": [
  "uniequip_002_nasti"
 ],
 "char_2023_ling": [
  "uniequip_002_ling"
 ],
 "char_4195_radian": [
  "uniequip_002_radian",
  "uniequip_003_radian"
 ],
 "char_2013_cerber": [
  "uniequip_002_cerber",
  "uniequip_003_cerber"
 ],
 "char_4229_aphris": [
  "uniequip_002_aphris"
 ],
 "char_134_ifrit": [
  "uniequip_002_ifrit",
  "uniequip_003_ifrit"
 ],
 "char_377_gdglow": [
  "uniequip_002_gdglow",
  "uniequip_003_gdglow"
 ],
 "char_4080_lin": [
  "uniequip_002_lin",
  "uniequip_003_lin"
 ],
 "char_4141_marcil": [
  "uniequip_002_marcil"
 ]
};

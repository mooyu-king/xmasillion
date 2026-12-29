// One edition per UTC date. Each prompt has its own pictured selection.
// Names are keyed by position, score tiers are editorial, never survey data.
export const languages=['en','es','pt','zh','fr','id']
const traditional=Object.fromEntries(Array.from('龍鳳電劍雙門靈魂鳥煙葉魚軍凍頭樹劃獄霧訓傳詛島風雲鑽彈戰獅燈凱瑪爾遺獨紅號隻體聖靚貓變訣舊術葉',(c,i)=>[c,'龙凤电剑双门灵魂鸟烟叶鱼军冻头树划狱雾训传诅岛风云钻弹战狮灯凯玛尔遗独红号只体圣靓猫变诀旧术叶'[i]]))
export const normalize=s=>fold(String(s)).normalize('NFKD').toLowerCase().replace(/[龍鳳電劍雙門靈魂鳥煙葉魚軍凍頭樹劃獄霧訓傳詛島風雲鑽彈戰獅燈凱瑪爾遺獨紅號隻體聖靚貓變訣舊術葉]/g,c=>traditional[c]||c).replace(/[^a-z0-9\u3400-\u9fff]/g,'')
const fold=s=>s.replace(/[約納蘭迪奧頓羅倫歐爾塞華麥漢凱貝麗飛鎖擊墳釘頭斷臺裡雙澤維蕾賽爾斯傑門馬爭強體國團亞凱壓華奪軍倫東諾聖騎蘇蘭鐘賈絲萊達薩魯喬裡龐]/g,c=>'约纳兰迪奥顿罗伦欧尔塞华麦汉凯贝丽飞锁击坟钉头断台里双泽维蕾赛尔斯杰门马争强体国团亚凯压华夺军伦东诺圣骑苏兰钟贾丝莱达萨鲁乔里庞'['約納蘭迪奧頓羅倫歐爾塞華麥漢凱貝麗飛鎖擊墳釘頭斷臺裡雙澤維蕾賽爾斯傑門馬爭強體國團亞凱壓華奪軍倫東諾聖騎蘇蘭鐘賈絲萊達薩魯喬裡龐'.indexOf(c)])
export const words=[
  {"labels": ["John Cena", "John Cena", "John Cena", "约翰·塞纳", "John Cena", "John Cena"], "aliases": ["cena", "塞纳", "约翰塞那", "塞纳哥"]},
  {"labels": ["The Rock", "The Rock", "The Rock", "巨石强森", "The Rock", "The Rock"], "aliases": ["rock", "dwayne johnson", "强森", "巨石", "洛克"]},
  {"labels": ["Stone Cold Steve Austin", "Stone Cold Steve Austin", "Stone Cold Steve Austin", "冷石史蒂夫·奥斯汀", "Stone Cold Steve Austin", "Stone Cold Steve Austin"], "aliases": ["stone cold", "steve austin", "austin", "scsa", "冷石", "奥斯汀", "冷石奥斯汀"]},
  {"labels": ["The Undertaker", "The Undertaker", "The Undertaker", "送葬者", "The Undertaker", "The Undertaker"], "aliases": ["undertaker", "taker", "葬爷"]},
  {"labels": ["Triple H", "Triple H", "Triple H", "三重 H", "Triple H", "Triple H"], "aliases": ["hhh", "猎人", "三大锤"]},
  {"labels": ["Batista", "Batista", "Batista", "巴蒂斯塔", "Batista", "Batista"], "aliases": ["dave batista", "batista", "巴帝斯塔"]},
  {"labels": ["Randy Orton", "Randy Orton", "Randy Orton", "兰迪·奥顿", "Randy Orton", "Randy Orton"], "aliases": ["orton", "奥顿", "毒蛇"]},
  {"labels": ["Edge", "Edge", "Edge", "艾吉", "Edge", "Edge"], "aliases": ["edge", "埃奇"]},
  {"labels": ["Rey Mysterio", "Rey Mysterio", "Rey Mysterio", "雷尔·神秘人", "Rey Mysterio", "Rey Mysterio"], "aliases": ["rey", "rey mysterio jr", "mysterio", "神秘人", "雷尔", "雷尔密斯特里奥"]},
  {"labels": ["CM Punk", "CM Punk", "CM Punk", "CM 朋克", "CM Punk", "CM Punk"], "aliases": ["punk", "朋克"]},
  {"labels": ["Seth Rollins", "Seth Rollins", "Seth Rollins", "赛斯·罗林斯", "Seth Rollins", "Seth Rollins"], "aliases": ["seth freakin rollins", "rollins", "罗林斯", "塞斯罗林斯", "赛斯"]},
  {"labels": ["Daniel Bryan", "Daniel Bryan", "Daniel Bryan", "丹尼尔·布莱恩", "Daniel Bryan", "Daniel Bryan"], "aliases": ["bryan danielson", "bryan", "布莱恩"]},
  {"labels": ["The Miz", "The Miz", "The Miz", "米兹", "The Miz", "The Miz"], "aliases": ["miz", "米兹哥"]},
  {"labels": ["Kane", "Kane", "Kane", "凯恩", "Kane", "Kane"], "aliases": ["kane"]},
  {"labels": ["Sheamus", "Sheamus", "Sheamus", "希莫斯", "Sheamus", "Sheamus"], "aliases": ["sheamus", "大白", "谢默斯"]},
  {"labels": ["Roman Reigns", "Roman Reigns", "Roman Reigns", "罗曼·雷恩斯", "Roman Reigns", "Roman Reigns"], "aliases": ["roman", "reigns", "罗曼", "罗曼雷恩", "罗曼雷恩斯"]},
  {"labels": ["Brock Lesnar", "Brock Lesnar", "Brock Lesnar", "布洛克·莱斯纳", "Brock Lesnar", "Brock Lesnar"], "aliases": ["lesnar", "brock", "大布", "莱斯纳"]},
  {"labels": ["Alberto Del Rio", "Alberto Del Rio", "Alberto Del Rio", "阿尔贝托·德里奥", "Alberto Del Rio", "Alberto Del Rio"], "aliases": ["del rio", "德里奥", "阿尔伯托德里奥"]},
  {"labels": ["Asuka", "Asuka", "Asuka", "明日华", "Asuka", "Asuka"], "aliases": ["asuka", "华名"]},
  {"labels": ["Becky Lynch", "Becky Lynch", "Becky Lynch", "贝姬·林奇", "Becky Lynch", "Becky Lynch"], "aliases": ["becky", "lynch", "贝基林奇", "贝姬"]},
  {"labels": ["Charlotte Flair", "Charlotte Flair", "Charlotte Flair", "夏洛特·弗莱尔", "Charlotte Flair", "Charlotte Flair"], "aliases": ["charlotte", "夏洛特", "夏洛特弗莱尔"]},
  {"labels": ["Bianca Belair", "Bianca Belair", "Bianca Belair", "比安卡·贝莱尔", "Bianca Belair", "Bianca Belair"], "aliases": ["bianca", "belair", "比安卡", "贝莱尔"]},
  {"labels": ["Ronda Rousey", "Ronda Rousey", "Ronda Rousey", "隆达·罗西", "Ronda Rousey", "Ronda Rousey"], "aliases": ["rousey", "ronda", "罗西", "龙达罗西"]},
  {"labels": ["Rhea Ripley", "Rhea Ripley", "Rhea Ripley", "雷娅·里普利", "Rhea Ripley", "Rhea Ripley"], "aliases": ["rhea", "ripley", "雷亚里普利", "里普利", "雷娅"]},
  {"labels": ["Bayley", "Bayley", "Bayley", "贝莉", "Bayley", "Bayley"], "aliases": ["bayley", "贝利"]},
  {"labels": ["Sasha Banks", "Sasha Banks", "Sasha Banks", "莎夏·班克斯", "Sasha Banks", "Sasha Banks"], "aliases": ["sasha", "banks", "萨莎班克斯", "莎夏"]},
  {"labels": ["Carmella", "Carmella", "Carmella", "卡梅拉", "Carmella", "Carmella"], "aliases": ["carmella", "卡梅菈"]},
  {"labels": ["Alexa Bliss", "Alexa Bliss", "Alexa Bliss", "亚历克萨·布利斯", "Alexa Bliss", "Alexa Bliss"], "aliases": ["alexa", "bliss", "小魔女", "布利斯"]},
  {"labels": ["Nikki A.S.H.", "Nikki A.S.H.", "Nikki A.S.H.", "妮基·ASH", "Nikki A.S.H.", "Nikki A.S.H."], "aliases": ["nikki ash", "nikki cross", "nikki", "妮基克罗斯"]},
  {"labels": ["Bret Hart", "Bret Hart", "Bret Hart", "布雷特·哈特", "Bret Hart", "Bret Hart"], "aliases": ["bret", "bret the hitman hart", "hitman", "布雷特", "布雷特哈特"]},
  {"labels": ["Owen Hart", "Owen Hart", "Owen Hart", "欧文·哈特", "Owen Hart", "Owen Hart"], "aliases": ["owen", "欧文"]},
  {"labels": ["Mabel", "Mabel", "Mabel", "梅布尔", "Mabel", "Mabel"], "aliases": ["viscera", "梅宝"]},
  {"labels": ["Hunter Hearst Helmsley", "Hunter Hearst Helmsley", "Hunter Hearst Helmsley", "亨特·赫斯特·赫尔姆斯利", "Hunter Hearst Helmsley", "Hunter Hearst Helmsley"], "aliases": ["triple h", "hhh", "三大锤", "三重h"]},
  {"labels": ["Ken Shamrock", "Ken Shamrock", "Ken Shamrock", "肯·沙姆洛克", "Ken Shamrock", "Ken Shamrock"], "aliases": ["shamrock", "沙姆洛克"]},
  {"labels": ["Billy Gunn", "Billy Gunn", "Billy Gunn", "比利·冈恩", "Billy Gunn", "Billy Gunn"], "aliases": ["billy", "mr ass", "比利冈", "比利"]},
  {"labels": ["Kurt Angle", "Kurt Angle", "Kurt Angle", "科特·安格", "Kurt Angle", "Kurt Angle"], "aliases": ["angle", "安格", "库尔特安格"]},
  {"labels": ["Finn Bálor", "Finn Bálor", "Finn Bálor", "芬·巴洛尔", "Finn Bálor", "Finn Bálor"], "aliases": ["finn", "balor", "芬巴洛", "巴洛尔"]},
  {"labels": ["Samoa Joe", "Samoa Joe", "Samoa Joe", "萨摩亚·乔", "Samoa Joe", "Samoa Joe"], "aliases": ["joe", "萨摩亚乔"]},
  {"labels": ["Shinsuke Nakamura", "Shinsuke Nakamura", "Shinsuke Nakamura", "中邑真辅", "Shinsuke Nakamura", "Shinsuke Nakamura"], "aliases": ["nakamura", "shinsuke", "中邑"]},
  {"labels": ["Bobby Roode", "Bobby Roode", "Bobby Roode", "鲍比·鲁德", "Bobby Roode", "Bobby Roode"], "aliases": ["roode", "robert roode", "鲁德"]},
  {"labels": ["Drew McIntyre", "Drew McIntyre", "Drew McIntyre", "德鲁·麦金泰尔", "Drew McIntyre", "Drew McIntyre"], "aliases": ["drew", "mcintyre", "德鲁", "麦金泰尔"]},
  {"labels": ["Andrade “Cien” Almas", "Andrade “Cien” Almas", "Andrade “Cien” Almas", "安德拉德", "Andrade “Cien” Almas", "Andrade “Cien” Almas"], "aliases": ["andrade", "andrade cien almas", "cien almas", "阿尔马斯"]},
  {"labels": ["Kevin Owens", "Kevin Owens", "Kevin Owens", "凯文·欧文斯", "Kevin Owens", "Kevin Owens"], "aliases": ["owens", "ko", "欧文斯"]},
  {"labels": ["Matt Hardy", "Matt Hardy", "Matt Hardy", "马特·哈迪", "Matt Hardy", "Matt Hardy"], "aliases": ["matt", "马特"]},
  {"labels": ["Jeff Hardy", "Jeff Hardy", "Jeff Hardy", "杰夫·哈迪", "Jeff Hardy", "Jeff Hardy"], "aliases": ["jeff", "杰夫"]},
  {"labels": ["Christian", "Christian", "Christian", "克里斯蒂安", "Christian", "Christian"], "aliases": ["christian cage", "克里斯汀"]},
  {"labels": ["Bubba Ray Dudley", "Bubba Ray Dudley", "Bubba Ray Dudley", "布巴·雷·达德利", "Bubba Ray Dudley", "Bubba Ray Dudley"], "aliases": ["bubba", "bubba ray", "布巴"]},
  {"labels": ["D-Von Dudley", "D-Von Dudley", "D-Von Dudley", "迪冯·达德利", "D-Von Dudley", "D-Von Dudley"], "aliases": ["dvon", "devon dudley", "迪冯"]},
  {"labels": ["Kofi Kingston", "Kofi Kingston", "Kofi Kingston", "科菲·金士顿", "Kofi Kingston", "Kofi Kingston"], "aliases": ["kofi", "kingston", "科菲", "金士顿"]},
  {"labels": ["Xavier Woods", "Xavier Woods", "Xavier Woods", "泽维尔·伍兹", "Xavier Woods", "Xavier Woods"], "aliases": ["woods", "xavier", "伍兹"]},
  {"labels": ["Big E", "Big E", "Big E", "大 E", "Big E", "Big E"], "aliases": ["big e langston", "大伊"]},
  {"labels": ["Dean Ambrose", "Dean Ambrose", "Dean Ambrose", "迪安·安布罗斯", "Dean Ambrose", "Dean Ambrose"], "aliases": ["dean", "ambrose", "jon moxley", "安布罗斯"]},
  {"labels": ["Ric Flair", "Ric Flair", "Ric Flair", "瑞克·弗莱尔", "Ric Flair", "Ric Flair"], "aliases": ["ric", "nature boy", "瑞克", "里克弗莱尔"]},
  {"labels": ["Shawn Michaels", "Shawn Michaels", "Shawn Michaels", "肖恩·迈克尔斯", "Shawn Michaels", "Shawn Michaels"], "aliases": ["hbk", "shawn", "michaels", "肖恩", "心碎小子"]},
  {"labels": ["X-Pac", "X-Pac", "X-Pac", "X 帕克", "X-Pac", "X-Pac"], "aliases": ["xpac", "1 2 3 kid", "艾克斯帕克"]},
  {"labels": ["Chyna", "Chyna", "Chyna", "柴娜", "Chyna", "Chyna"], "aliases": ["chyna", "查娜"]},
  {"labels": ["Rob Van Dam", "Rob Van Dam", "Rob Van Dam", "罗伯·范·达姆", "Rob Van Dam", "Rob Van Dam"], "aliases": ["rvd", "范达姆"]},
  {"labels": ["Dolph Ziggler", "Dolph Ziggler", "Dolph Ziggler", "道夫·齐格勒", "Dolph Ziggler", "Dolph Ziggler"], "aliases": ["ziggler", "齐格勒"]},
  {"labels": ["Damien Sandow", "Damien Sandow", "Damien Sandow", "达米恩·桑道", "Damien Sandow", "Damien Sandow"], "aliases": ["sandow", "桑道"]},
  {"labels": ["Mr. Kennedy", "Mr. Kennedy", "Mr. Kennedy", "肯尼迪先生", "Mr. Kennedy", "Mr. Kennedy"], "aliases": ["kennedy", "肯尼迪"]},
  {"labels": ["New Jersey", "Nueva Jersey", "Nova Jersey", "新泽西州", "New Jersey", "New Jersey"], "aliases": ["nj", "nueva jersey", "nova jersey", "新泽西"]},
  {"labels": ["New York", "Nueva York", "Nova York", "纽约州", "New York", "New York"], "aliases": ["ny", "nueva york", "nova york", "纽约"]},
  {"labels": ["Florida", "Florida", "Flórida", "佛罗里达州", "Floride", "Florida"], "aliases": ["fl", "flórida", "floride", "佛罗里达", "佛州"]},
  {"labels": ["Texas", "Texas", "Texas", "得克萨斯州", "Texas", "Texas"], "aliases": ["tx", "德克萨斯", "德州", "得州", "德克萨斯州", "得克萨斯"]},
  {"labels": ["California", "California", "Califórnia", "加利福尼亚州", "Californie", "California"], "aliases": ["ca", "califórnia", "californie", "加州", "加利福尼亚"]},
  {"labels": ["Louisiana", "Luisiana", "Luisiana", "路易斯安那州", "Louisiane", "Louisiana"], "aliases": ["la", "luisiana", "louisiane", "路易斯安那"]},
  {"labels": ["Georgia", "Georgia", "Geórgia", "佐治亚州", "Géorgie", "Georgia"], "aliases": ["ga", "geórgia", "géorgie", "佐治亚", "乔治亚州"]},
  {"labels": ["Arizona", "Arizona", "Arizona", "亚利桑那州", "Arizona", "Arizona"], "aliases": ["az", "亚利桑那"]},
  {"labels": ["Illinois", "Illinois", "Illinois", "伊利诺伊州", "Illinois", "Illinois"], "aliases": ["il", "伊利诺伊"]},
  {"labels": ["Michigan", "Michigan", "Michigan", "密歇根州", "Michigan", "Michigan"], "aliases": ["mi", "míchigan", "密歇根"]},
  {"labels": ["Pennsylvania", "Pennsylvania", "Pennsylvania", "宾夕法尼亚州", "Pennsylvania", "Pennsylvania"], "aliases": ["pa", "pensilvania", "pensilvânia", "pennsylvanie", "宾州", "宾夕法尼亚"]},
  {"labels": ["London", "Londres", "Londres", "伦敦", "Londres", "London"], "aliases": ["londres", "london"]},
  {"labels": ["Toronto", "Toronto", "Toronto", "多伦多", "Toronto", "Toronto"], "aliases": ["多倫多"]},
  {"labels": ["Perth", "Perth", "Perth", "珀斯", "Perth", "Perth"], "aliases": ["perth", "柏斯"]},
  {"labels": ["Berlin", "Berlín", "Berlim", "柏林", "Berlin", "Berlin"], "aliases": ["berlín", "berlim"]},
  {"labels": ["Cardiff", "Cardiff", "Cardiff", "卡迪夫", "Cardiff", "Cardiff"], "aliases": ["cardiff", "加的夫"]},
  {"labels": ["Philadelphia", "Filadelfia", "Filadélfia", "费城", "Philadelphie", "Philadelphia"], "aliases": ["filadelfia", "filadélfia", "philadelphie"]},
  {"labels": ["Detroit", "Detroit", "Detroit", "底特律", "Detroit", "Detroit"], "aliases": ["détroit"]},
  {"labels": ["Orlando", "Orlando", "Orlando", "奥兰多", "Orlando", "Orlando"], "aliases": ["orlando"]},
  {"labels": ["Miami Gardens", "Miami Gardens", "Miami Gardens", "迈阿密花园", "Miami Gardens", "Miami Gardens"], "aliases": ["miami", "迈阿密", "迈阿密花园市"]},
  {"labels": ["Tampa", "Tampa", "Tampa", "坦帕", "Tampa", "Tampa"], "aliases": ["tampa"]},
  {"labels": ["SummerSlam", "SummerSlam", "SummerSlam", "夏日狂潮", "SummerSlam", "SummerSlam"], "aliases": ["夏季狂潮", "夏日冲击"]},
  {"labels": ["WrestleMania", "WrestleMania", "WrestleMania", "摔角狂热", "WrestleMania", "WrestleMania"], "aliases": ["mania", "wm", "摔跤狂热", "摔角狂热大赛"]},
  {"labels": ["Survivor Series", "Survivor Series", "Survivor Series", "强者生存", "Survivor Series", "Survivor Series"], "aliases": ["生存者大赛", "幸存者系列赛", "幸存者大赛"]},
  {"labels": ["Royal Rumble", "Royal Rumble", "Royal Rumble", "皇家大战", "Royal Rumble", "Royal Rumble"], "aliases": ["rumble", "rr", "皇家大赛", "王室大战"]},
  {"labels": ["TLC", "TLC", "TLC", "桌梯椅大战", "TLC", "TLC"], "aliases": ["tables ladders and chairs", "桌梯椅"]},
  {"labels": ["Elimination Chamber", "Elimination Chamber", "Elimination Chamber", "铁笼密室", "Elimination Chamber", "Elimination Chamber"], "aliases": ["密室铁笼", "铁笼密室淘汰赛"]},
  {"labels": ["RKO", "RKO", "RKO", "RKO", "RKO", "RKO"], "aliases": ["r k o"]},
  {"labels": ["Attitude Adjustment", "Ajuste de actitud", "Ajuste de atitude", "态度调整", "Attitude Adjustment", "Attitude Adjustment"], "aliases": ["aa", "fu", "态度调整技", "ajuste de actitud", "ajuste de atitude"]},
  {"labels": ["Batista Bomb", "Batista Bomb", "Batista Bomb", "巴蒂斯塔炸弹", "Batista Bomb", "Batista Bomb"], "aliases": ["batistabomb", "巴蒂斯塔炸弹摔"]},
  {"labels": ["Stone Cold Stunner", "Stone Cold Stunner", "Stone Cold Stunner", "冷石断头台", "Stone Cold Stunner", "Stone Cold Stunner"], "aliases": ["stunner", "断头台", "冷石绝招"]},
  {"labels": ["Pedigree", "Pedigree", "Pedigree", "名门攻击", "Pedigree", "Pedigree"], "aliases": ["名门", "血统", "名门终结技"]},
  {"labels": ["Tombstone Piledriver", "Tumba rompecuellos", "Tombstone", "墓碑钉头", "Tombstone", "Tombstone"], "aliases": ["tombstone", "墓碑", "墓碑钉头摔", "墓碑石钉头"]},
  {"labels": ["Chokeslam", "Garra de ultratumba", "Chokeslam", "锁喉摔", "Chokeslam", "Chokeslam"], "aliases": ["choke slam", "喉轮落", "锁喉抛摔"]},
  {"labels": ["Last Ride", "Último viaje", "Última viagem", "最后一程", "Dernier voyage", "Last Ride"], "aliases": ["the last ride", "最后旅程"]},
  {"labels": ["Hell’s Gate", "Puerta del infierno", "Portão do inferno", "地狱之门", "Porte de l’enfer", "Gerbang neraka"], "aliases": ["gogoplata", "地狱门"]},
  {"labels": ["Sweet Chin Music", "Sweet Chin Music", "Sweet Chin Music", "下颚粉碎踢", "Sweet Chin Music", "Sweet Chin Music"], "aliases": ["scm", "下巴音乐", "甜蜜下颚", "超级踢"]},
  {"labels": ["Sharpshooter", "Francotirador", "Atirador de elite", "蝎式固定", "Sharpshooter", "Sharpshooter"], "aliases": ["神枪手", "蝎子固定", "蝎式十字固定"]},
  {"labels": ["Ankle Lock", "Llave de tobillo", "Chave de tornozelo", "脚踝锁", "Clé de cheville", "Kuncian pergelangan kaki"], "aliases": ["anklelock", "ankle", "踝锁", "llave de tobillo", "chave de tornozelo", "clé de cheville", "kuncian pergelangan kaki"]},
  {"labels": ["Figure-Four Leglock", "Figura cuatro", "Figura quatro", "四字固", "Prise en quatre", "Kuncian angka empat"], "aliases": ["figure four", "figure 4", "figure four leg lock", "figure 4 leglock", "四字锁", "四字腿锁", "la figura cuatro", "figura quatro", "prise en quatre"]},
  {"labels": ["Sleeper Hold", "La dormilona", "Mata-leão", "裸绞锁", "Prise du sommeil", "Kuncian tidur"], "aliases": ["sleeper", "睡眠锁", "睡眠固定", "la dormilona", "prise du sommeil"]},
  {"labels": ["Walls of Jericho", "Murallas de Jericó", "Muralhas de Jericó", "杰里科长城", "Murs de Jéricho", "Walls of Jericho"], "aliases": ["walls", "耶利哥之墙"]},
  {"labels": ["Frog Splash", "Plancha de rana", "Salto de sapo", "蛙扑", "Splash de grenouille", "Lompatan katak"], "aliases": ["青蛙飞扑", "蛙式飞扑", "plancha de rana"]},
  {"labels": ["Moonsault", "Moonsault", "Moonsault", "月面宙返", "Moonsault", "Moonsault"], "aliases": ["月面翻", "月面空翻", "salto mortal hacia atrás"]},
  {"labels": ["Diving Elbow Drop", "Codazo volador", "Cotovelada aérea", "飞身肘击", "Descente du coude en vol", "Siku terbang"], "aliases": ["top rope elbow drop", "diving elbow", "codazo volador", "肘落"]},
  {"labels": ["Shooting Star Press", "Shooting Star Press", "Shooting Star Press", "流星飞坠", "Shooting Star Press", "Shooting Star Press"], "aliases": ["ssp", "流星压制", "流星飞扑"]},
  {"labels": ["Mr. McMahon", "Mr. McMahon", "Mr. McMahon", "麦克曼先生", "Mr. McMahon", "Mr. McMahon"], "aliases": ["vince", "mcmahon", "vince mcmahon", "文斯麦克曼", "麦克曼"]},
  {"labels": ["Rick Rude", "Rick Rude", "Rick Rude", "里克·鲁德", "Rick Rude", "Rick Rude"], "aliases": ["rude", "ravishing rick rude", "里克鲁德"]}
]
export const bank=[
  {"id": 0, "pic": "bell", "title": ["Who won the 1997–2002 Royal Rumble match?", "¿Quién ganó el Royal Rumble entre 1997 y 2002?", "Quem venceu o Royal Rumble entre 1997 e 2002?", "谁赢过 1997 至 2002 年的皇家大战主赛？", "Qui a gagné le Royal Rumble de 1997 à 2002 ?", "Siapa pemenang Royal Rumble 1997–2002?"], "good": [2, 1, 4, 106], "choices": [4, 6, 5, 106, 2, 1]},
  {"id": 1, "pic": "ramp", "title": ["Name a Royal Rumble match winner from 2005–09.", "Nombra a un ganador del Royal Rumble de 2005 a 2009.", "Cite um vencedor do Royal Rumble de 2005 a 2009.", "说出一位 2005 至 2009 年的皇家大战主赛冠军。", "Cite un vainqueur du Royal Rumble de 2005 à 2009.", "Sebutkan pemenang Royal Rumble 2005–09."], "good": [0, 6, 8, 5, 3], "choices": [9, 3, 6, 8, 5, 0, 15]},
  {"id": 2, "pic": "spark", "title": ["Who won a women’s Rumble in 2018–21?", "¿Quién ganó el Rumble femenino entre 2018 y 2021?", "Quem venceu o Rumble feminino de 2018 a 2021?", "2018 至 2021 年女子皇家大战的赢家是谁？", "Qui a gagné le Rumble féminin en 2018–2021 ?", "Siapa juara Rumble putri 2018–21?"], "good": [19, 20, 21, 18], "choices": [24, 22, 18, 19, 21, 20]},
  {"id": 3, "pic": "clock", "title": ["Name a Royal Rumble match winner from 2010–14.", "Di un ganador del Royal Rumble de 2010 a 2014.", "Diga um vencedor do Royal Rumble de 2010 a 2014.", "谁赢过 2010 至 2014 年的皇家大战主赛？", "Donne un vainqueur du Royal Rumble de 2010 à 2014.", "Siapa pemenang Royal Rumble 2010–14?"], "good": [0, 5, 7, 14, 17], "choices": [0, 17, 7, 14, 10, 5, 15]},
  {"id": 4, "pic": "chain", "title": ["Who wrestled in TLC II at WrestleMania X-Seven?", "¿Quién luchó en TLC II en WrestleMania X-Seven?", "Quem lutou no TLC II da WrestleMania X-Seven?", "谁是摔角狂热 17 第二场桌梯椅大战的六位选手之一？", "Qui a disputé le TLC II de WrestleMania X-Seven ?", "Siapa peserta TLC II di WrestleMania X-Seven?"], "good": [7, 44, 45, 43, 46, 47], "choices": [7, 13, 45, 47, 53, 43, 46, 44]},
  {"id": 5, "pic": "shield", "title": ["Name an original member of The Shield.", "Nombra a un miembro original de The Shield.", "Cite um integrante original do The Shield.", "说出一名圣盾军团的创始成员。", "Cite un membre fondateur du Shield.", "Siapa anggota asli The Shield?"], "good": [15, 10, 51], "choices": [6, 9, 15, 51, 10]},
  {"id": 6, "pic": "sun", "title": ["Who formed The New Day in 2014?", "¿Quién formó The New Day en 2014?", "Quem formou o New Day em 2014?", "谁在 2014 年组建了新一天组合？", "Qui a formé le New Day en 2014 ?", "Siapa pendiri The New Day pada 2014?"], "good": [48, 50, 49], "choices": [48, 8, 49, 50, 7]},
  {"id": 7, "pic": "dna", "title": ["Name one of the four members of Evolution in 2003.", "Di uno de los cuatro de Evolution en 2003.", "Cite um dos quatro da Evolution em 2003.", "说出进化军团 2003 年的四位成员之一。", "Cite un des quatre membres d’Evolution en 2003.", "Siapa satu dari empat anggota Evolution tahun 2003?"], "good": [4, 6, 5, 52], "choices": [52, 6, 4, 5, 54, 53]},
  {"id": 8, "pic": "boot", "title": ["From this card, pick a finisher used by Cena, Orton, Batista, Triple H, Austin or Michaels.", "Elige un remate de Cena, Orton, Batista, Triple H, Austin o Michaels de esta lista.", "Escolha da lista um golpe final de Cena, Orton, Batista, Triple H, Austin ou Michaels.", "从本题列表选出塞纳、奥顿、巴蒂斯塔、三重 H、奥斯汀或迈克尔斯的终结技。", "Choisis une finition de Cena, Orton, Batista, Triple H, Austin ou Michaels dans la liste.", "Pilih jurus akhir Cena, Orton, Batista, Triple H, Austin atau Michaels dari daftar."], "good": [87, 91, 89, 88, 90, 96], "choices": [98, 96, 88, 91, 90, 87, 103, 89]},
  {"id": 9, "pic": "lock", "title": ["Pick a submission hold from this card.", "Elige una llave de rendición de la lista.", "Escolha uma finalização por submissão da lista.", "从本题列表找出一种降服技。", "Choisis une prise de soumission dans la liste.", "Pilih kuncian menyerah dari daftar."], "good": [97, 98, 99, 101, 100, 95], "choices": [99, 98, 95, 100, 102, 101, 89, 97]},
  {"id": 10, "pic": "flight", "title": ["Pick a top-rope aerial move from this list.", "Elige un salto desde la cuerda superior de la lista.", "Escolha um golpe aéreo do topo da lista.", "从列表中找出一种从顶绳跃下的飞扑技。", "Choisis une attaque aérienne depuis la troisième corde dans la liste.", "Pilih serangan udara dari tali atas dalam daftar."], "good": [103, 102, 104, 105], "choices": [99, 103, 105, 102, 104, 97]},
  {"id": 11, "pic": "moon", "title": ["Pick an Undertaker signature move on this card.", "Elige una técnica típica de Undertaker de esta lista.", "Escolha um golpe típico do Undertaker nesta lista.", "从本题列表选出送葬者的招牌招式。", "Choisis une prise signature de l’Undertaker dans la liste.", "Pilih jurus khas Undertaker dari daftar."], "good": [92, 93, 94, 95], "choices": [94, 93, 87, 88, 95, 92]},
  {"id": 12, "pic": "case", "title": ["Who won a WrestleMania ladder briefcase in 2005–09?", "¿Quién ganó el maletín en WrestleMania de 2005 a 2009?", "Quem ganhou a maleta na WrestleMania de 2005 a 2009?", "谁在 2005 至 2009 年摔角狂热的阶梯赛里赢得公文包？", "Qui a gagné la mallette à WrestleMania de 2005 à 2009 ?", "Siapa pemenang koper tangga WrestleMania 2005–09?"], "good": [7, 9, 56, 59], "choices": [56, 9, 6, 59, 1, 7]},
  {"id": 13, "pic": "ladder", "title": ["Who won a Money in the Bank ladder match in 2010–12?", "¿Quién ganó una lucha Money in the Bank de 2010 a 2012?", "Quem ganhou uma luta Money in the Bank de 2010 a 2012?", "谁赢过 2010 至 2012 年的合约阶梯赛？", "Qui a gagné un match Money in the Bank en 2010–2012 ?", "Siapa pemenang laga Money in the Bank tahun 2010–12?"], "good": [0, 11, 13, 12, 17, 57], "choices": [13, 12, 4, 11, 57, 0, 17, 15]},
  {"id": 14, "pic": "key", "title": ["Who won a women’s briefcase in 2017–20?", "¿Quién ganó el maletín femenino de 2017 a 2020?", "Quem conquistou a maleta feminina de 2017 a 2020?", "2017 至 2020 年女子合约阶梯赛的获胜者是谁？", "Qui a gagné la mallette féminine de 2017 à 2020 ?", "Siapa pemenang koper putri 2017–20?"], "good": [18, 24, 27, 26], "choices": [26, 18, 19, 24, 20, 27]},
  {"id": 15, "pic": "contract", "title": ["Who won a Money in the Bank ladder match in 2013–15?", "¿Quién ganó Money in the Bank de 2013 a 2015?", "Quem venceu a luta pela maleta de 2013 a 2015?", "2013 至 2015 年谁赢过合约阶梯赛？", "Qui a remporté la mallette de 2013 à 2015 ?", "Siapa pemenang laga koper pada 2013–15?"], "good": [10, 6, 14, 58], "choices": [6, 12, 58, 7, 14, 10]},
  {"id": 16, "pic": "globe", "title": ["Which US state hosted WrestleMania 29 through 34?", "¿En qué estado de EE. UU. se celebró WrestleMania 29 a 34?", "Qual estado dos EUA sediou uma WrestleMania de 29 a 34?", "哪个美国州举办过第 29 至 34 届摔角狂热之一？", "Quel État a accueilli une édition de WrestleMania de 29 à 34 ?", "Negara bagian mana menjadi tuan rumah WrestleMania 29–34?"], "good": [62, 60, 65, 63, 64], "choices": [60, 62, 70, 61, 63, 64, 65]},
  {"id": 17, "pic": "plane", "title": ["Pick a European city on the list that hosted a WWE stadium or arena event in 2022–24.", "Elige una ciudad europea de la lista con un evento WWE en 2022–24.", "Escolha uma cidade europeia da lista com evento da WWE em 2022–24.", "从列表中选择一个 2022 至 2024 年举办过 WWE 大型赛事的欧洲城市。", "Choisis une ville européenne de la liste ayant accueilli la WWE en 2022–24.", "Pilih kota Eropa di daftar yang menggelar acara WWE tahun 2022–24."], "good": [71, 75, 74], "choices": [75, 73, 72, 74, 71]},
  {"id": 18, "pic": "ticket", "title": ["Which state hosted WrestleMania 22 through 28?", "¿Qué estado acogió una WrestleMania de la 22 a la 28?", "Que estado sediou uma WrestleMania de 22 a 28?", "哪个美国州举办过第 22 至 28 届摔角狂热之一？", "Quel État a accueilli une édition de WrestleMania de 22 à 28 ?", "Negara bagian mana menjadi tuan rumah WrestleMania 22–28?"], "good": [62, 63, 68, 69, 66, 67], "choices": [68, 69, 66, 63, 64, 67, 61, 62]},
  {"id": 19, "pic": "pin", "title": ["Name a Florida city that hosted WrestleMania by 2021.", "Nombra una ciudad de Florida sede de WrestleMania hasta 2021.", "Cite uma cidade da Flórida que recebeu a WrestleMania até 2021.", "截至 2021 年，佛州哪座城市举办过摔角狂热？", "Quelle ville de Floride a accueilli WrestleMania avant fin 2021 ?", "Kota Florida mana menggelar WrestleMania hingga 2021?"], "good": [78, 79, 80], "choices": [76, 78, 77, 79, 80]},
  {"id": 20, "pic": "crown", "title": ["Who won King of the Ring from 1993 to 1997?", "¿Quién ganó King of the Ring entre 1993 y 1997?", "Quem venceu o King of the Ring de 1993 a 1997?", "1993 至 1997 年谁赢过擂台之王锦标赛？", "Qui a gagné le King of the Ring de 1993 à 1997 ?", "Siapa pemenang King of the Ring 1993–97?"], "good": [2, 29, 30, 32, 31], "choices": [3, 31, 2, 32, 0, 30, 29]},
  {"id": 21, "pic": "throne", "title": ["Name a King of the Ring winner from 1998–2002.", "Nombra un Rey del Ring de 1998 a 2002.", "Cite um Rei do Ringue de 1998 a 2002.", "说出一位 1998 至 2002 年的擂台之王。", "Cite un King of the Ring de 1998 à 2002.", "Sebutkan pemenang King of the Ring 1998–2002."], "good": [16, 7, 35, 34, 33], "choices": [35, 16, 7, 33, 34, 24, 6]},
  {"id": 22, "pic": "belt", "title": ["Who held the men’s NXT Championship in 2016 or 2017?", "¿Quién tuvo el título masculino de NXT en 2016 o 2017?", "Quem foi campeão masculino do NXT em 2016 ou 2017?", "谁在 2016 或 2017 年持有过 NXT 男子冠军头衔？", "Qui a détenu le titre masculin NXT en 2016 ou 2017 ?", "Siapa pemegang gelar NXT putra pada 2016 atau 2017?"], "good": [36, 37, 38, 39, 40, 41], "choices": [38, 42, 10, 41, 37, 36, 40, 39]},
  {"id": 23, "pic": "gold", "title": ["Who held the Raw Women’s title during 2021?", "¿Quién tuvo el título femenino de Raw en 2021?", "Quem foi campeã feminina do Raw durante 2021?", "谁在 2021 年持有过 Raw 女子冠军头衔？", "Qui a détenu le titre féminin de Raw en 2021 ?", "Siapa pemegang gelar wanita Raw tahun 2021?"], "good": [19, 20, 23, 18, 28], "choices": [24, 20, 25, 28, 18, 23, 19]},
  {"id": 24, "pic": "four", "title": ["Name one of WWE’s traditional Big Four events.", "Nombra uno de los cuatro grandes eventos clásicos de WWE.", "Cite um dos quatro grandes eventos clássicos da WWE.", "说出 WWE 传统四大赛事之一。", "Nomme un des quatre grands événements historiques de la WWE.", "Sebutkan satu acara klasik Big Four WWE."], "good": [82, 84, 81, 83], "choices": [85, 86, 83, 81, 84, 82]},
  {"id": 25, "pic": "team", "title": ["Who was in the original 1997 DX group on this card?", "¿Quién de esta lista estaba en DX en 1997?", "Quem desta lista estava na DX em 1997?", "本题选项中谁是 1997 年 DX 的原始成员？", "Qui dans la liste faisait partie de DX en 1997 ?", "Siapa di daftar ini anggota awal DX tahun 1997?"], "good": [4, 53, 55, 107], "choices": [4, 52, 5, 107, 55, 53]},
  {"id": 26, "pic": "flash", "title": ["Name a WWE Four Horsewoman.", "Nombra a una de las Four Horsewomen de WWE.", "Cite uma das Four Horsewomen da WWE.", "说出 WWE 女子四骑士中的一位。", "Nomme une membre des Four Horsewomen de la WWE.", "Siapa anggota Four Horsewomen WWE?"], "good": [19, 20, 24, 25], "choices": [20, 24, 27, 19, 26, 25]},
  {"id": 27, "pic": "duo", "title": ["From this list, who faced The Rock or Austin one on one at WrestleMania 15, 17, 19, 28 or 29?", "De la lista, ¿quién luchó contra The Rock o Austin en un duelo de WrestleMania 15, 17, 19, 28 o 29?", "Na lista, quem enfrentou The Rock ou Austin em duelo na WrestleMania 15, 17, 19, 28 ou 29?", "列表中谁在第 15、17、19、28 或 29 届摔角狂热与巨石或冷石进行过单打？", "Qui de la liste a affronté The Rock ou Austin en simple à WrestleMania 15, 17, 19, 28 ou 29 ?", "Siapa dalam daftar lawan tunggal The Rock atau Austin di WrestleMania 15, 17, 19, 28 atau 29?"], "good": [1, 2, 0], "choices": [9, 2, 15, 0, 1]}
]
const forms=words.map(w=>new Set([...w.labels,...w.aliases].map(normalize).filter(Boolean)))
export function match(q,answer){
 const key=normalize(answer)
 return q.good.find(i=>forms[i].has(key))??-1
}
export const points=(q,id)=>q.good.includes(id)?60+20*Math.floor(q.good.indexOf(id)*3/q.good.length):0
export const utc=()=>new Date().toISOString().slice(0,10)
export const detect=tags=>tags.map(t=>languages.indexOf(String(t).toLowerCase().split(/[-_]/)[0])).find(i=>i>=0)??0
// One prompt per topic. Each four-day block visits every card once.
const editions=[
 {
  "lane": 2,
  "pic": "boot",
  "good": [
   87,
   88,
   91
  ],
  "title": [
   "Pick the signature finisher associated with Randy Orton, John Cena or Triple H on this card.",
   "Elige el remate de Randy Orton, John Cena o Triple H en esta tarjeta.",
   "Escolha o golpe final de Randy Orton, John Cena ou Triple H nesta carta.",
   "从这张卡中选出兰迪·奥顿、约翰·塞纳或 Triple H 的招牌终结技。",
   "Choisis dans cette carte la prise de finition de Randy Orton, John Cena ou Triple H.",
   "Pilih jurus penutup Randy Orton, John Cena atau Triple H di kartu ini."
  ],
  "id": 28,
  "choices": [
   99,
   87,
   97,
   91,
   101,
   103,
   88,
   100
  ],
  "date": "2026-12-28"
 },
 {
  "lane": 6,
  "pic": "flash",
  "good": [
   19,
   20,
   21
  ],
  "title": [
   "Who uses the nickname The Man, The Queen or The EST of WWE?",
   "¿Quién usa el apodo The Man, The Queen o The EST of WWE?",
   "Quem usa o apelido The Man, The Queen ou The EST of WWE?",
   "谁的绰号是 The Man、The Queen 或 The EST of WWE？",
   "Qui est surnommée The Man, The Queen ou The EST of WWE ?",
   "Siapa yang dijuluki The Man, The Queen atau The EST of WWE?"
  ],
  "id": 29,
  "choices": [
   25,
   20,
   23,
   28,
   24,
   21,
   27,
   19
  ],
  "date": "2026-12-28"
 },
 {
  "lane": 1,
  "pic": "chain",
  "good": [
   7,
   43,
   46
  ],
  "title": [
   "At WrestleMania X-Seven, who partnered Christian, Jeff Hardy or D-Von Dudley in TLC II?",
   "En TLC II de WrestleMania X-Seven, ¿quién hizo pareja con Christian, Jeff Hardy o D-Von Dudley?",
   "No TLC II da WrestleMania X-Seven, quem fez dupla com Christian, Jeff Hardy ou D-Von Dudley?",
   "在摔角狂热 17 的 TLC II 中，谁是克里斯蒂安、杰夫·哈迪或 D-Von 的搭档？",
   "À WrestleMania X-Seven, qui faisait équipe avec Christian, Jeff Hardy ou D-Von Dudley en TLC II ?",
   "Di TLC II WrestleMania X-Seven, siapa rekan Christian, Jeff Hardy atau D-Von Dudley?"
  ],
  "id": 30,
  "choices": [
   1,
   13,
   9,
   2,
   50,
   43,
   46,
   7
  ],
  "date": "2026-12-28"
 },

 {
  "lane": 4,
  "pic": "globe",
  "good": [
   61,
   64,
   69
  ],
  "title": [
   "Which state hosted WrestleMania XX, 21 or 23?",
   "¿Qué estado recibió WrestleMania XX, 21 o 23?",
   "Qual estado sediou a WrestleMania XX, 21 ou 23?",
   "哪个州举办过第 20、21 或 23 届摔角狂热大赛？",
   "Quel État a accueilli WrestleMania XX, 21 ou 23 ?",
   "Negara bagian mana yang menggelar WrestleMania XX, 21 atau 23?"
  ],
  "id": 31,
  "choices": [
   61,
   64,
   68,
   62,
   69,
   65,
   63,
   60
  ],
  "date": "2026-12-29"
 },
 {
  "lane": 3,
  "pic": "case",
  "good": [
   10,
   51,
   9
  ],
  "title": [
   "Who grabbed a Money in the Bank briefcase in 2008, 2014 or 2016?",
   "¿Quién ganó el maletín de Money in the Bank en 2008, 2014 o 2016?",
   "Quem ganhou a maleta do Money in the Bank em 2008, 2014 ou 2016?",
   "谁在 2008、2014 或 2016 年赢得了合约公文包？",
   "Qui a remporté la mallette Money in the Bank en 2008, 2014 ou 2016 ?",
   "Siapa pemenang koper Money in the Bank pada 2008, 2014 atau 2016?"
  ],
  "id": 32,
  "choices": [
   12,
   57,
   9,
   7,
   51,
   0,
   14,
   10
  ],
  "date": "2026-12-29"
 },
 {
  "lane": 5,
  "pic": "throne",
  "good": [
   33,
   35,
   16
  ],
  "title": [
   "Who took the King of the Ring crown in 1998, 2000 or 2002?",
   "¿Quién ganó King of the Ring en 1998, 2000 o 2002?",
   "Quem venceu o King of the Ring em 1998, 2000 ou 2002?",
   "谁在 1998、2000 或 2002 年赢得擂台之王？",
   "Qui a remporté le King of the Ring en 1998, 2000 ou 2002 ?",
   "Siapa juara King of the Ring pada 1998, 2000 atau 2002?"
  ],
  "id": 33,
  "choices": [
   16,
   33,
   34,
   7,
   35,
   2,
   30,
   29
  ],
  "date": "2026-12-29"
 }
,

 {
  "lane": 1,
  "pic": "shield",
  "good": [
   15,
   48,
   6
  ],
  "title": [
   "Which man represented The Shield, The New Day or Evolution: the Big Dog, the Ghanaian-born champion or the Viper?",
   "¿Quién representó a The Shield, The New Day o Evolution como Big Dog, campeón nacido en Ghana o Víbora?",
   "Quem representou The Shield, The New Day ou Evolution como Big Dog, campeão nascido em Gana ou Víbora?",
   "谁是圣盾的“大狗”、新一天的加纳出生冠军或进化军团的“毒蛇”？",
   "Qui était le Big Dog du Shield, le champion né au Ghana du New Day ou la Vipère d’Evolution ?",
   "Siapa Big Dog dari The Shield, juara kelahiran Ghana dari The New Day atau Viper dari Evolution?"
  ],
  "id": 34,
  "choices": [
   48,
   14,
   7,
   16,
   13,
   15,
   12,
   6
  ],
  "date": "2026-12-30"
 },
 {
  "lane": 6,
  "pic": "duo",
  "good": [
   0,
   1,
   5
  ],
  "title": [
   "Which WWE star played Peacemaker, Luke Hobbs or Drax on screen?",
   "¿Qué estrella de WWE interpretó a Peacemaker, Luke Hobbs o Drax?",
   "Qual estrela da WWE interpretou Peacemaker, Luke Hobbs ou Drax?",
   "哪位 WWE 明星演过和平使者、卢克·霍布斯或德拉克斯？",
   "Quelle star de la WWE a incarné Peacemaker, Luke Hobbs ou Drax ?",
   "Bintang WWE mana yang memerankan Peacemaker, Luke Hobbs atau Drax?"
  ],
  "id": 35,
  "choices": [
   4,
   8,
   5,
   16,
   3,
   0,
   6,
   1
  ],
  "date": "2026-12-30"
 },
 {
  "lane": 0,
  "pic": "ramp",
  "good": [
   0,
   6,
   7
  ],
  "title": [
   "Who won the Royal Rumble match in 2008, 2009 or 2010?",
   "¿Quién ganó el Royal Rumble en 2008, 2009 o 2010?",
   "Quem venceu o Royal Rumble em 2008, 2009 ou 2010?",
   "谁在 2008、2009 或 2010 年赢得皇家大战？",
   "Qui a remporté le Royal Rumble en 2008, 2009 ou 2010 ?",
   "Siapa juara Royal Rumble tahun 2008, 2009 atau 2010?"
  ],
  "id": 36,
  "choices": [
   1,
   8,
   4,
   7,
   0,
   6,
   3,
   5
  ],
  "date": "2026-12-30"
 }

]
bank.push(...editions)
const replacements={'2026-12-30':{"4":15,"5":19,"6":22},'2026-12-29':{"2":3,"3":7},'2026-12-28':{}}
export function deck(day,mode,now=Date.now()){
 const cutoff=new Date(now).toISOString().slice(0,10)
 const n=Math.floor(Date.parse(day)/86400000)
 const queue=Array.from({length:7},(_,k)=>4*k+(mode==='daily'?(n*(k%2?3:1)+k+Math.floor(n/4)*(k+1))%4:Math.floor(Math.random()*4)))
 const cut=mode==='daily'?n%7:Math.floor(Math.random()*7)
 return queue.slice(cut).concat(queue.slice(0,cut)).map((id,i)=>{
  const lane=Math.floor(id/4)
  if(mode==='daily')return editions.find(q=>q.date===day&&q.lane===lane)?.id??replacements[day]?.[i]??id
  const extra=editions.filter(q=>q.lane===lane&&q.date<cutoff)
  if(!extra.length)return id
  const index=Math.floor(Math.random()*(4+extra.length))
  return index<4?4*lane+index:extra[index-4].id
 })
}

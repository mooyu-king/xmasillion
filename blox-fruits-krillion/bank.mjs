// One edition per UTC date. Each prompt has its own pictured selection.
// Names are keyed by position, score tiers are editorial, never survey data.
export const languages=['en','es','pt','zh','fr','id']
const traditional=Object.fromEntries(Array.from('龍鳳電劍雙門靈魂鳥煙葉魚軍凍頭樹劃獄霧訓傳詛島風雲鑽彈戰獅燈凱瑪爾遺獨紅號隻體聖靚貓變訣舊術葉',(c,i)=>[c,'龙凤电剑双门灵魂鸟烟叶鱼军冻头树划狱雾训传诅岛风云钻弹战狮灯凯玛尔遗独红号只体圣靓猫变诀旧术叶'[i]]))
export const normalize=s=>String(s).normalize('NFKD').toLowerCase().replace(/[龍鳳電劍雙門靈魂鳥煙葉魚軍凍頭樹劃獄霧訓傳詛島風雲鑽彈戰獅燈凱瑪爾遺獨紅號隻體聖靚貓變訣舊術葉]/g,c=>traditional[c]||c).replace(/[^a-z0-9\u3400-\u9fff]/g,'')
const names=`Flame|Llama|Chama|火焰|Flamme|Api|fire,火,火焰果实
Ice|Hielo|Gelo|冰|Glace|Es|ice fruit,冰冻
Light|Luz|Luz|光|Lumière|Cahaya|光明
Sand|Arena|Areia|沙|Sable|Pasir|沙子,沙沙
Dark|Oscuridad|Escuridão|暗|Ténèbres|Kegelapan|darkness,黑暗
Magma|Magma|Magma|岩浆|Magma|Magma|lava,熔岩
Smoke|Humo|Fumaça|烟雾|Fumée|Asap|烟
Blizzard|Ventisca|Nevasca|暴风雪|Blizzard|Badai salju|暴雪
Buddha|Buda|Buda|佛|Bouddha|Buddha|大佛,human buddha
Kitsune|Kitsune|Kitsune|九尾狐|Kitsune|Kitsune|狐妖,狐狸
Dragon|Dragón|Dragão|龙|Dragon|Naga|神龙
T-Rex|Tiranosaurio|Tiranossauro|霸王龙|T-Rex|T-Rex|tyrannosaurus,trex
Yeti|Yeti|Yeti|雪人|Yéti|Yeti|雪怪
Phoenix|Fénix|Fênix|凤凰|Phénix|Phoenix|不死鸟,feniks
Mammoth|Mamut|Mamute|猛犸象|Mammouth|Mamut|猛犸
Rubber|Goma|Borracha|橡胶|Caoutchouc|Karet|gum
Bomb|Bomba|Bomba|炸弹|Bombe|Bom|爆炸
Spin|Giro|Giro|旋转|Rotation|Putaran|转转
Rocket|Cohete|Foguete|火箭|Fusée|Roket
Diamond|Diamante|Diamante|钻石|Diamant|Berlian
Spider|Araña|Aranha|蜘蛛|Araignée|Laba-laba|String,线,线线,hilo,fio,fil,benang
Portal|Portal|Portal|传送门|Portail|Portal|Door,门,puerta,porta,porte,pintu
Pain|Dolor|Dor|痛苦|Douleur|Rasa sakit|Paw,肉球,熊掌,patte,pata,telapak
Ghost|Fantasma|Fantasma|幽灵|Fantôme|Hantu|Revive,复活,revivir,reviver,revivre,bangkit
Jungle|Selva|Selva|丛林|Jungle|Hutan|森林
Desert|Desierto|Deserto|沙漠|Désert|Gurun
Frozen Village|Aldea helada|Vila congelada|冰雪村|Village gelé|Desa beku|雪村,snow village
Marine Fortress|Fortaleza marina|Fortaleza da Marinha|海军要塞|Forteresse marine|Benteng Marinir|海军堡垒
Prison|Prisión|Prisão|监狱|Prison|Penjara|jail
Fountain City|Ciudad fuente|Cidade da fonte|喷泉城|Ville fontaine|Kota air mancur|水之都
Kingdom of Rose|Reino de la Rosa|Reino da Rosa|玫瑰王国|Royaume de la rose|Kerajaan Mawar|rose kingdom,花之国
Green Zone|Zona verde|Zona verde|绿区|Zone verte|Zona hijau|绿色区域
Hot and Cold|Calor y frío|Quente e frio|冰火岛|Chaud et froid|Panas dan dingin|hot cold,hot n cold,冷热岛
Ice Castle|Castillo de hielo|Castelo de gelo|冰城堡|Château de glace|Kastel es|冰堡
Forgotten Island|Isla olvidada|Ilha esquecida|遗忘岛|Île oubliée|Pulau terlupakan|被遗忘的岛屿
Hydra Island|Isla Hidra|Ilha Hydra|九头蛇岛|Île Hydra|Pulau Hydra|hydra,海德拉岛
Great Tree|Gran árbol|Grande árvore|巨树|Grand arbre|Pohon besar|大树
Floating Turtle|Tortuga flotante|Tartaruga flutuante|浮龟岛|Tortue flottante|Kura-kura terapung|浮龟
Haunted Castle|Castillo encantado|Castelo assombrado|幽灵城堡|Château hanté|Kastel berhantu|鬼堡
Sea of Treats|Mar de dulces|Mar de doces|甜点海|Mer des friandises|Laut manisan|糖果海,甜食海
Gorilla King|Rey gorila|Rei gorila|猩猩王|Roi gorille|Raja gorila|the gorilla king,大猩猩王
Bobby|Bobby|Bobby|巴比|Bobby|Bobby|巴基
Warden|Carcelero|Carcereiro|狱卒|Gardien|Sipir|看守
Chief Warden|Jefe de guardias|Chefe dos guardas|典狱长|Gardien en chef|Kepala sipir|监狱长
Swan|Cisne|Cisne|天鹅|Cygne|Angsa
Magma Admiral|Almirante de magma|Almirante de magma|岩浆上将|Amiral de magma|Laksamana magma|赤犬
Diamond (boss)|Diamante (jefe)|Diamante (chefe)|钻石首领|Diamant (boss)|Berlian (bos)|diamond,diamante,钻石,diamant,berlian
Jeremy|Jeremy|Jeremy|杰里米|Jeremy|Jeremy|杰瑞米
Fajita|Fajita|Fajita|藤虎|Fajita|Fajita|法吉塔
Smoke Admiral|Almirante de humo|Almirante de fumaça|烟雾上将|Amiral de fumée|Laksamana asap|斯摩格
Tide Keeper|Guardián de mareas|Guardião das marés|潮汐守护者|Gardien des marées|Penjaga pasang|潮汐
Stone|Piedra|Pedra|石头|Pierre|Batu|石头人
Island Empress|Emperatriz de la isla|Imperatriz da ilha|岛屿女帝|Impératrice de l'île|Ratu pulau|女帝
Kilo Admiral|Almirante kilo|Almirante quilo|千克上将|Amiral kilo|Laksamana kilo|公斤上将
Captain Elephant|Capitán elefante|Capitão elefante|大象船长|Capitaine éléphant|Kapten gajah|象队长
Beautiful Pirate|Pirata hermoso|Pirata belo|美丽海盗|Beau pirate|Bajak laut tampan|美丽的海盗
Katana|Katana|Katana|武士刀|Katana|Katana|太刀
Dual Katana|Katana doble|Katana dupla|双刀|Double katana|Katana ganda|双武士刀
Triple Katana|Katana triple|Katana tripla|三刀|Triple katana|Tiga katana|三把武士刀
True Triple Katana|Katana triple verdadera|Katana tripla verdadeira|真三刀|Vrai triple katana|Tiga katana sejati|ttk,真三刀流
Cursed Dual Katana|Katana doble maldita|Katana dupla amaldiçoada|诅咒双刀|Double katana maudit|Katana ganda terkutuk|cdk,咒双刀
Saber|Sable de combate|Sabre|军刀|Sabre|Pedang|西洋剑
Dark Blade|Hoja oscura|Lâmina escura|暗刃|Lame sombre|Pedang hitam|yoru,黑刀,夜
Rengoku|Rengoku|Rengoku|炼狱|Rengoku|Rengoku
Slingshot|Tirachinas|Estilingue|弹弓|Lance-pierre|Ketapel
Musket|Mosquete|Mosquete|火枪|Mousquet|Senapan lontak
Cannon|Cañón|Canhão|大炮|Canon|Meriam|加农炮
Kabucha|Kabucha|Kabucha|卡布查|Kabucha|Kabucha
Skull Guitar|Guitarra calavera|Guitarra de caveira|骷髅吉他|Guitare crâne|Gitar tengkorak|soul guitar,灵魂吉他,sg
Combat|Combate|Combate|战斗|Combat|Bertarung|基础格斗
Dark Step|Paso oscuro|Passo sombrio|黑步|Pas sombre|Langkah gelap|black leg,黑足
Electric|Eléctrico|Elétrico|电击|Électrique|Listrik|电气
Water Kung Fu|Kung fu acuático|Kung fu aquático|水上功夫|Kung-fu aquatique|Kungfu air|water kungfu,鱼人空手道
Dragon Breath|Aliento de dragón|Sopro de dragão|龙息|Souffle du dragon|Napas naga|dragon breath,dragonbreath
Superhuman|Superhumano|Super-humano|超人|Surhumain|Manusia super
Sharkman Karate|Karate de tiburón|Karatê de tubarão|鲨鱼人空手道|Karaté du requin|Karate manusia hiu|鲨鱼空手道
Electric Claw|Garra eléctrica|Garra elétrica|电爪|Griffe électrique|Cakar listrik|電爪
Dragon Talon|Garra de dragón|Garra do dragão|龙爪|Griffe du dragon|Cakar naga
Godhuman|Dios humano|Deus humano|神人|Divin humain|Manusia dewa|god human,神之人`
export const words=names.split('\n').map((row,id)=>{
 const fields=row.split('|'), labels=fields.slice(0,6), aliases=(fields[6]||'').split(',').filter(Boolean)
 const keys=[...labels,...aliases].map(normalize)
 if(id<24) keys.push(normalize(labels[0]+' fruit'),normalize(labels[3]+'果实'),normalize('fruta de '+labels[1]),normalize('fruta de '+labels[2]))
 return {id,labels,aliases,keys}
})
const rows=`sun|2 0 1 5 4 7 3 6|8 9 15 16 17|Name an Elemental fruit|Una fruta elemental|Uma fruta elemental|说出一种自然系元素果实|Un fruit élémentaire|Sebutkan buah Elemental
paw|10 9 8 11 12 14 13|3 4 15 18|Name a Beast fruit|Una fruta de tipo bestia|Uma fruta do tipo fera|说出一种动物系果实|Un fruit bestial|Sebutkan buah Beast
gem|15 16 21 20 23 22 19 18 17|2 10 12|Name a Natural fruit|Una fruta natural|Uma fruta natural|说出一种超人系果实|Un fruit naturel|Sebutkan buah Natural
mask|21 20 22 23|8 1 2 15 3|Which fruit used to be Door, String, Paw or Revive?|Antes Puerta, Hilo, Pata o Revivir. ¿Y ahora?|Antes Porta, Fio, Pata ou Reviver. E agora?|门、线、肉球、复活果实的新名任选一个|Anciennement Porte, Fil, Patte ou Revive. Et maintenant ?|Nama baru dari Door, String, Paw atau Revive?
palm|24 25 26 28 27 29|32 38 30 35|Name a First Sea location|Un lugar del primer mar|Um local do primeiro mar|说出第一海域的一个地点|Un lieu de la première mer|Lokasi di Laut Pertama
rose|30 32 31 33 34|24 27 35 29|Name a Second Sea location|Un lugar del segundo mar|Um local do segundo mar|说出第二海域的一个地点|Un lieu de la deuxième mer|Lokasi di Laut Kedua
tree|37 35 36 38 39|31 33 29 28|Name a Third Sea location|Un lugar del tercer mar|Um local do terceiro mar|说出第三海域的一个地点|Un lieu de la troisième mer|Lokasi di Laut Ketiga
snow|26 33 32|24 25 29 35 36|Where can you find snow or ice?|¿Dónde hay nieve o hielo?|Onde há neve ou gelo?|哪里能见到冰雪？|Où trouver de la neige ou de la glace ?|Di mana ada salju atau es?
crown|40 41 44 45 42 43|47 48 49 52|Name a First Sea boss|Un jefe del primer mar|Um chefe do primeiro mar|说出第一海域的一位首领|Un boss de la première mer|Bos di Laut Pertama
tide|46 47 49 48 50|41 45 51 53|Name a Second Sea boss|Un jefe del segundo mar|Um chefe do segundo mar|说出第二海域的一位首领|Un boss de la deuxième mer|Bos di Laut Kedua
helm|51 52 54 55 53|44 43 48 49|Name a Third Sea boss|Un jefe del tercer mar|Um chefe do terceiro mar|说出第三海域的一位首领|Un boss de la troisième mer|Bos di Laut Ketiga
lock|44 42 43|41 46 48 49 50|Name a boss at Prison|Un jefe de la prisión|Um chefe da prisão|说出监狱的一位首领|Un boss de la prison|Sebutkan bos di Penjara
sword|56 61 62 60 59 63 57 58|65 67 68 72|Name a sword|Una espada|Uma espada|说出一把剑或刀|Une épée|Sebutkan senjata pedang
moon|56 60 59 57 58|61 62 63 65|Name a weapon with Katana in its English name|Un arma con Katana en inglés|Uma arma com Katana em inglês|说出英文名中有 Katana 的武器|Une arme avec Katana en anglais|Nama Inggris senjata memuat Katana
target|68 64 66 67 65|57 63 62 76|Name a weapon in the Gun category|Un arma de la clase Gun|Uma arma da classe Gun|说出一件枪类武器|Une arme de la classe Gun|Senjata dalam kategori Gun
scroll|60 59 68|56 57 58 62 64 67|Expand CDK, TTK or SG (short forms count)|CDK, TTK o SG. También valen las siglas|CDK, TTK ou SG. Siglas também valem|写出 CDK、TTK 或 SG 的全名或缩写|CDK, TTK ou SG. Sigles acceptés|Kepanjangan CDK, TTK atau SG (singkatan boleh)
fist|69 78 74 70 71 72 73 76 75 77|9 30 42 67|Name a fighting style|Un estilo de lucha|Um estilo de luta|说出一种格斗流派|Un style de combat|Sebutkan gaya bertarung
storm|71 76 72 75|70 74 73 78|A fighting style tied to water or electricity|Estilo de agua o electricidad|Estilo de água ou eletricidade|说出水或电相关的格斗流派|Un style lié à l’eau ou à l’électricité|Gaya bertarung air atau listrik
scale|73 77 70|72 76 75 69|A fighting style with Dragon or Dark in English|Estilo con Dragon o Dark en inglés|Estilo com Dragon ou Dark em inglês|英文名中含 Dragon 或 Dark 的格斗流派|Un style avec Dragon ou Dark en anglais|Nama Inggris gaya memuat Dragon atau Dark
dojo|70 71 72|74 75 76 77 78|A fighting style taught in the First Sea|Estilo enseñado en el primer mar|Estilo ensinado no primeiro mar|可在第一海域拜师学会的格斗流派|Un style enseigné en première mer|Gaya yang diajarkan di Laut Pertama
letter|10 4 19 62 57 70 73 77|9 1 68 72|An English name starting with D|Nombre en inglés con D inicial|Nome em inglês iniciado por D|英文以 D 开头的名称|Un nom anglais commençant par D|Nama Inggris berawalan D
snake|6 3 20 17 61 64 68 74 75|22 56 63 78|An English name starting with S|Nombre en inglés con S inicial|Nome em inglês iniciado por S|英文以 S 开头的名称|Un nom anglais commençant par S|Nama Inggris berawalan S
bell|8 16 7 41 55|9 11 39 51 60|An English name starting with B|Nombre en inglés con B inicial|Nome em inglês iniciado por B|英文以 B 开头的名称|Un nom anglais commençant par B|Nama Inggris berawalan B
kite|9 56 30 67 53|2 15 36 49 62|An English name starting with K|Nombre en inglés con K inicial|Nome em inglês iniciado por K|英文以 K 开头的名称|Un nom anglais commençant par K|Nama Inggris berawalan K
flag|45 49 53|41 44 52 54 55|Name a boss with the rank of Admiral|Un jefe con rango de almirante|Um chefe com patente de almirante|说出头衔为上将的首领|Un boss de rang amiral|Bos berpangkat laksamana
fort|33 38 27|24 25 29 30 31|A location named Castle or Fortress in English|Lugar con Castle o Fortress en inglés|Local com Castle ou Fortress em inglês|英文名含 Castle 或 Fortress 的地点|Un lieu avec Castle ou Fortress en anglais|Lokasi dengan Castle atau Fortress dalam bahasa Inggris
twin|57 60 58 59|56 61 62 63 64|A weapon wielding two or three blades|Un arma de dos o tres hojas|Uma arma com duas ou três lâminas|说出双刀或三刀武器|Une arme à deux ou trois lames|Senjata dengan dua atau tiga bilah
dragon|10 73 77|9 11 12 14 62 76|A fruit or style with Dragon in its English name|Fruta o estilo con Dragon en inglés|Fruta ou estilo com Dragon em inglês|英文名有 Dragon 的果实或流派|Fruit ou style avec Dragon en anglais|Buah atau gaya dengan Dragon dalam nama Inggris`
export const bank=rows.split('\n').map((s,id)=>{
 const [pic,list,other,...title]=s.split('|'),ids=t=>t.split(' ').map(Number), good=ids(list)
 const choices=good.concat(ids(other)).sort((a,b)=>words[a].labels[0].localeCompare(words[b].labels[0],'en'))
 return {pic,id,good,title,choices}
})
export const points=(q,id)=>id<0?0:60+20*Math.floor(q.good.indexOf(id)*3/q.good.length)
export function match(q,raw){
 const t=normalize(raw)
 return q.good.find(i=>words[i].keys.includes(t))??-1
}
export const utc=()=>new Date().toISOString().slice(0,10)
const editions=[
 {
  "lane": 3,
  "pic": "sword",
  "good": [
   61,
   62,
   63
  ],
  "title": [
   "Which sword here has no Katana in its English name?",
   "¿Qué espada de aquí no lleva Katana en su nombre inglés?",
   "Qual espada aqui não tem Katana no nome inglês?",
   "下列哪把剑的英文名不含 Katana？",
   "Quelle épée ici ne contient pas Katana dans son nom anglais ?",
   "Pedang mana di sini yang nama Inggrisnya tidak memuat Katana?"
  ],
  "id": 28,
  "choices": [
   60,
   67,
   62,
   56,
   68,
   63,
   59,
   61
  ],
  "date": "2026-12-26"
 },
 {
  "lane": 0,
  "pic": "sun",
  "good": [
   0,
   2,
   1
  ],
  "title": [
   "Which fruit grants fire, light or ice powers?",
   "¿Qué fruta otorga fuego, luz o hielo?",
   "Qual fruta concede fogo, luz ou gelo?",
   "哪种果实能赋予火、光或冰的能力？",
   "Quel fruit donne le feu, la lumière ou la glace ?",
   "Buah mana memberi kekuatan api, cahaya, atau es?"
  ],
  "id": 29,
  "choices": [
   15,
   20,
   0,
   2,
   10,
   1,
   3,
   9
  ],
  "date": "2026-12-26"
 },
 {
  "lane": 2,
  "pic": "crown",
  "good": [
   40,
   45,
   41
  ],
  "title": [
   "Pick the boss at Jungle, Magma Village or Pirate Village.",
   "Elige al jefe de la Jungla, la Aldea Magma o la Aldea Pirata.",
   "Indique o chefe da Selva, Vila Magma ou Vila Pirata.",
   "说出丛林、岩浆村或海贼村的一位首领。",
   "Cite le boss de la jungle, du village du magma ou du village pirate.",
   "Sebutkan bos Jungle, Magma Village, atau Pirate Village."
  ],
  "id": 30,
  "choices": [
   41,
   45,
   40,
   51,
   55,
   43,
   53,
   47
  ],
  "date": "2026-12-26"
 },

 {
  "lane": 1,
  "pic": "palm",
  "good": [
   24,
   25,
   28
  ],
  "title": [
   "Which First Sea stop is named for a jungle, a desert or a jail?",
   "¿Qué parada del Primer Mar lleva el nombre de selva, desierto o prisión?",
   "Qual lugar do Primeiro Mar tem nome de selva, deserto ou prisão?",
   "第一海中哪个地点以丛林、沙漠或监狱命名？",
   "Quel lieu de la Première Mer porte le nom de jungle, désert ou prison ?",
   "Lokasi First Sea mana yang bernama hutan, gurun, atau penjara?"
  ],
  "id": 31,
  "choices": [
   38,
   31,
   24,
   33,
   25,
   35,
   28,
   32
  ],
  "date": "2026-12-27"
 },
 {
  "lane": 3,
  "pic": "target",
  "good": [
   64,
   65,
   66
  ],
  "title": [
   "Which First Sea ranged weapon is a sling, a long gun or a piece of artillery?",
   "¿Qué arma a distancia del Primer Mar es una honda, un arma larga o una pieza de artillería?",
   "Qual arma à distância do Primeiro Mar é um estilingue, uma arma longa ou uma peça de artilharia?",
   "第一海的哪种远程武器是弹弓、长枪或火炮？",
   "Quelle arme à distance de la Première Mer est un lance-pierre, un fusil ou une pièce d’artillerie ?",
   "Senjata jarak jauh First Sea mana yang berupa ketapel, senapan, atau meriam?"
  ],
  "id": 32,
  "choices": [
   64,
   66,
   68,
   61,
   56,
   67,
   65,
   57
  ],
  "date": "2026-12-27"
 },
 {
  "lane": 5,
  "pic": "snake",
  "good": [
   3,
   6,
   17
  ],
  "title": [
   "Which fruit starts with S and means sand, smoke or a spinning motion?",
   "¿Qué fruta empieza con S en inglés y significa arena, humo o giro?",
   "Qual fruta começa com S em inglês e significa areia, fumaça ou giro?",
   "哪种果实英文名以 S 开头，意为沙、烟或旋转？",
   "Quel fruit commence par S en anglais et signifie sable, fumée ou rotation ?",
   "Buah apa yang berawalan S dalam bahasa Inggris dan berarti pasir, asap, atau putaran?"
  ],
  "id": 33,
  "choices": [
   6,
   10,
   15,
   19,
   17,
   3,
   9,
   5
  ],
  "date": "2026-12-27"
 }
,

 {
  "lane": 1,
  "pic": "rose",
  "good": [
   31,
   33,
   34
  ],
  "title": [
   "Where in the Second Sea can you train among green plants, in an icy castle or on a forgotten island?",
   "¿Dónde puedes entrenar en el Segundo Mar entre plantas verdes, en un castillo helado o en una isla olvidada?",
   "Onde treinar no Segundo Mar entre plantas verdes, num castelo de gelo ou numa ilha esquecida?",
   "第二海中，哪处练级点的名字里有绿色、冰堡或遗忘之岛？",
   "Où s’entraîner dans la deuxième mer parmi la verdure, dans un château de glace ou sur une île oubliée ?",
   "Di Laut Kedua, di mana kamu berlatih di area hijau, kastel es, atau pulau terlupakan?"
  ],
  "id": 34,
  "choices": [
   35,
   33,
   38,
   25,
   39,
   31,
   34,
   27
  ],
  "date": "2026-12-28"
 },
 {
  "lane": 3,
  "pic": "sword",
  "good": [
   62,
   60,
   68
  ],
  "title": [
   "Which weapon name contains Dark, Cursed or Skull in English?",
   "¿Qué arma lleva Dark, Cursed o Skull en su nombre inglés?",
   "Qual arma tem Dark, Cursed ou Skull no nome em inglês?",
   "哪把武器的英文名里有 Dark、Cursed 或 Skull？",
   "Quelle arme porte Dark, Cursed ou Skull dans son nom anglais ?",
   "Senjata mana yang nama Inggrisnya memuat Dark, Cursed, atau Skull?"
  ],
  "id": 35,
  "choices": [
   60,
   58,
   68,
   65,
   56,
   66,
   61,
   62
  ],
  "date": "2026-12-28"
 },
 {
  "lane": 0,
  "pic": "gem",
  "good": [
   18,
   17,
   16
  ],
  "title": [
   "Which starter fruit suggests a launch, a spin or an explosion?",
   "¿Qué fruta inicial sugiere un lanzamiento, un giro o una explosión?",
   "Qual fruta inicial lembra lançamento, giro ou explosão?",
   "哪种入门果实让你想到发射、旋转或爆炸？",
   "Quel fruit de départ évoque un lancement, une rotation ou une explosion ?",
   "Buah pemula apa yang mengingatkanmu pada peluncuran, putaran, atau ledakan?"
  ],
  "id": 36,
  "choices": [
   17,
   7,
   12,
   13,
   8,
   16,
   18,
   10
  ],
  "date": "2026-12-28"
 }
,

 {
  "lane": 4,
  "pic": "fist",
  "good": [
   75,
   76,
   77
  ],
  "title": [
   "Which style has Claw, Talon or Sharkman in its English name?",
   "¿Qué estilo incluye Claw, Talon o Sharkman en inglés?",
   "Qual estilo inclui Claw, Talon ou Sharkman em inglês?",
   "哪种格斗术的英文名中带有 Claw、Talon 或 Sharkman？",
   "Quel style contient Claw, Talon ou Sharkman en anglais ?",
   "Nama Inggris gaya apa yang memuat Claw, Talon atau Sharkman?"
  ],
  "id": 37,
  "choices": [
   70,
   74,
   76,
   69,
   77,
   75,
   72,
   71
  ],
  "date": "2026-12-29"
 },
 {
  "lane": 2,
  "pic": "tide",
  "good": [
   46,
   47,
   48
  ],
  "title": [
   "Which Second Sea boss has an English name starting with D, J or F?",
   "¿Qué jefe del Segundo Mar empieza por D, J o F en inglés?",
   "Qual chefe do Segundo Mar começa com D, J ou F em inglês?",
   "第二海中哪位首领的英文名以 D、J 或 F 开头？",
   "Quel boss de la deuxième mer commence par D, J ou F en anglais ?",
   "Nama Inggris bos Laut Kedua mana yang diawali D, J atau F?"
  ],
  "id": 38,
  "choices": [
   52,
   41,
   48,
   46,
   47,
   42,
   40,
   53
  ],
  "date": "2026-12-29"
 },
 {
  "lane": 5,
  "pic": "letter",
  "good": [
   5,
   14,
   65
  ],
  "title": [
   "Which fruit or gun starts with M in English?",
   "¿Qué fruta o arma de fuego empieza por M en inglés?",
   "Qual fruta ou arma de fogo começa com M em inglês?",
   "哪种果实或枪械的英文名以 M 开头？",
   "Quel fruit ou fusil commence par M en anglais ?",
   "Buah atau senjata api mana yang berawalan M dalam bahasa Inggris?"
  ],
  "id": 39,
  "choices": [
   5,
   46,
   61,
   14,
   65,
   24,
   6,
   9
  ],
  "date": "2026-12-29"
 }
,

 {
  "lane": 1,
  "pic": "tree",
  "good": [
   35,
   36,
   37
  ],
  "title": [
   "Which Third Sea stop is named for a hydra, a tree or a turtle?",
   "¿Qué lugar del Tercer Mar lleva el nombre de una hidra, un árbol o una tortuga?",
   "Qual lugar do Terceiro Mar tem nome de hidra, árvore ou tartaruga?",
   "第三海哪个地点以九头蛇、大树或海龟命名？",
   "Quel lieu de la troisième mer porte le nom d’une hydre, d’un arbre ou d’une tortue ?",
   "Tempat Laut Ketiga mana yang dinamai menurut hidra, pohon atau kura-kura?"
  ],
  "id": 40,
  "choices": [
   37,
   27,
   24,
   28,
   35,
   25,
   36,
   31
  ],
  "date": "2026-12-30"
 },
 {
  "lane": 0,
  "pic": "paw",
  "good": [
   10,
   13,
   14
  ],
  "title": [
   "Which Beast fruit evokes a fire-breathing reptile, a reborn bird or a woolly giant?",
   "¿Qué fruta Bestia recuerda a un reptil de fuego, un ave que renace o un gigante lanudo?",
   "Qual fruta Fera lembra um réptil de fogo, uma ave que renasce ou um gigante lanoso?",
   "哪种野兽果实让你想到喷火爬行动物、浴火重生的鸟或长毛巨兽？",
   "Quel fruit de type Bête évoque un reptile de feu, un oiseau qui renaît ou un géant laineux ?",
   "Buah Beast apa yang menyerupai reptil penyembur api, burung yang lahir kembali atau raksasa berbulu?"
  ],
  "id": 41,
  "choices": [
   13,
   0,
   1,
   17,
   14,
   10,
   19,
   7
  ],
  "date": "2026-12-30"
 },
 {
  "lane": 6,
  "pic": "fort",
  "good": [
   27,
   30,
   39
  ],
  "title": [
   "Which location starts with Marine, Kingdom or Sea in English?",
   "¿Qué lugar empieza por Marine, Kingdom o Sea en inglés?",
   "Qual local começa com Marine, Kingdom ou Sea em inglês?",
   "哪个地点的英文名以 Marine、Kingdom 或 Sea 开头？",
   "Quel lieu commence par Marine, Kingdom ou Sea en anglais ?",
   "Nama lokasi mana yang diawali Marine, Kingdom atau Sea dalam bahasa Inggris?"
  ],
  "id": 42,
  "choices": [
   39,
   37,
   25,
   27,
   26,
   34,
   30,
   32
  ],
  "date": "2026-12-30"
 }

]
bank.push(...editions)
export function deck(day,mode,now=Date.now()){
 const cutoff=new Date(now).toISOString().slice(0,10)
 // Advance each chart once per UTC day. Weekly topic order changes.
 const n=Math.floor(Date.parse(day)/86400000)
 if(mode!=='daily')return Array.from({length:7},(_,lane)=>{
   const options=[0,1,2,3].map(i=>4*lane+i).concat(editions.filter(q=>q.date<cutoff&&q.lane===lane).map(q=>q.id))
   return options[Math.floor(Math.random()*options.length)]
 })
 // Four days form a cycle. Every illustration appears once per cycle.
 const ids=Array.from({length:7},(_,i)=>{
  const offset=Math.floor(n/4)*[3,5,7,11,13,17,19][i]
  const turn=(n%4)*(i%2?3:1)
  return 4*i+(turn+i+Math.floor(offset/(i+2)))%4
 })
 const fixes=day==='2026-12-30'?{"3":8,"6":23}:day==='2026-12-29'?{"1":27}:day==='2026-12-28'?{"0":18,"1":22}:day==='2026-12-27'?{"4":1}:day==='2026-12-26'?{"2":16,"3":21}:{}
 return ids.slice(n%7).concat(ids.slice(0,n%7)).map((id,i)=>editions.find(q=>q.date===day&&q.lane===Math.floor(id/4))?.id??fixes[i]??id)
}
export const detect=tags=>tags.map(t=>languages.indexOf(t.toLowerCase().split('-')[0])).find(n=>n>=0)??0

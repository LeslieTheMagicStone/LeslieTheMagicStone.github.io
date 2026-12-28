// Bilingual portfolio copy.
export const works = ['Bop Shop', 'Por Una Cabeza', 'Earlier Works'];
export const lobby = {
  roles: [
    ['独立开发，实体扫码枪节奏游戏', 'Solo, physical barcode scanner rhythm game'],
    ['程序与硬件改造，实体电话叙事游戏', 'Code &amp; hardware, physical telephone mystery']
  ],
  heading: ['早期作品与实验', 'Earlier Works &amp; Experiments'],
  intro: [
    '这六项课设、混合现实实验和 48 小时 Game Jam 作品，有些做在两款展览游戏之前，有些做在两者之间。最早我在屏幕上调炸弹的抛物线、做多人联机，后来试着用塑料锤打铁，也给队友写了谱面和搭关工具。',
    'I made these course prototypes, a mixed reality experiment and 48-hour game jam entries before and between the two exhibition games. I went from tuning bomb arcs and multiplayer networking to experimenting with physical input and writing tools for my teammates.'
  ]
};
export const title = ['收银员正在打碟', 'Bop Shop'];
export const intro = [
  ['纸箱底下藏着一个转盘。左手转箱子，右手握扫码枪，收银台就成了打碟台。', 'A turntable sits under a cardboard box. Your left hand spins the box. Your right holds a barcode scanner. The checkout counter becomes a DJ booth.'],
  ['屏幕上亮起一个小人。把印着它的那一面转到跟前，踩着拍子扣下扳机。扫中了，小人就从箱子上跳进袋里。轮到星星，右手得伸出去，扫旁边那只纸袋。', 'A character lights up on screen. Find its face on the box, spin it toward you and pull the trigger on the beat. The character jumps into the bag. When the star appears, reach across the counter and scan the paper bag itself.'],
  ['我想，玩音游时能进入心流，有一部分靠的是动作之间的流动性。右手扣扳机只用一瞬，左手却能把两拍连起来。红三角刚扫过，顺着转盘的惯性一带，下一面就到了跟前。', 'Part of what gets me into a flow state in rhythm games is how fluidly one movement leads into the next. My right hand only needs an instant to pull the trigger. My left hand connects the beats. As the scanner catches the red triangle, a nudge keeps the box turning and brings the next face into view.']
];
export const feel = [
  ['玩《蔚蓝》的时候，光是让 Madeline 漫无目的地跑来跑去，我就很开心。', 'Sometimes I play Celeste just to run back and forth as Madeline. I’m perfectly happy going nowhere.'],
  ['我喜欢她加速、急停时的手感，还有落地那一下的动画和声音。连暂停都让我印象很深。按下去，低通滤波让音乐一下子变得闷闷的。画面停了，我还觉得自己在那座山上。', 'I love how she builds up speed and how it looks and sounds when she lands. Even when I hit pause and a low-pass filter muffles the music, I still feel like I’m on that mountain.'],
  ['我希望自己做的每个游戏，哪怕把目标和分数都拿掉，光是动一动也能这么舒服。Bop Shop 里，玩家握着一把真的扫码枪。稍微瞄偏就得重扫，或者每次扣下扳机，游戏回应的快慢都不一样，手上的节奏就断了。', 'I want the simplest action in every game I make to feel that good, even without a goal or a score. That matters even more when you’re holding a real scanner. Having to aim twice or getting a different delay with every squeeze can throw you off the beat.']
];
export const design = {
  origin: ['从扫条码发声，到翻箱子找码', 'From scanning sound to turning the box'],
  inspiration: 'https://www.youtube.com/watch?v=bOfpQt4KFCc',
  lead: [
    '看完 ELECTRONICOS FANTASTICOS! 的 {video}，我也想拿扫码枪玩音乐。可做了两版，才发现我一直在琢磨扫到以后响什么，没想过扫之前手在干什么。',
    'After watching ELECTRONICOS FANTASTICOS! play {video}, I wanted to make music with a scanner too. Two prototypes in, I realised I’d spent all my time on the sound after a scan. What were my hands doing before it?'
  ],
  prototypes: [
    ['第一版叫《条码钢琴》。我把琴键排成一长条连续的条码，玩家抽爵士大师卡、组牌、扫着弹。光是教和弦就够费劲了。换成鼠标划过琴键，居然也一样好玩。那我还要这把枪干嘛？', 'In Barcode Piano, I turned a keyboard into one long barcode. You built a deck of jazz masters and scanned across the keys to play. Teaching the chords took ages. Then I tried it with a mouse. It was just as much fun. Why bother with the scanner?'],
    ['第二版《午夜补给站》里，玩家扫大、中、小三种商品，给顾客编一段节奏。有次我先写好谱面让人跟着扫，反倒比请人现场创作好玩得多。', 'In Midnight Shop, you scanned small, medium and large items to compose a rhythm for each customer. I wrote a pattern for people to play back and it felt much better than making one up on the spot. I kept the prewritten charts.']
  ],
  images: [
    ['proto-piano', ['第一代原型：扫连续条码弹爵士，因为换鼠标也能玩而砍掉', 'Prototype 1: a barcode-piano jazz game, cut because a mouse could replace the scanner']],
    ['proto-midnight', ['第二代原型《午夜补给站》：扫小/中/大三种商品拼 1/2/4 拍节奏，之后转向预设谱面', 'Prototype 2 (Midnight Shop): scanning small, medium and large items to compose 1/2/4-beat rhythms before moving to prewritten charts']]
  ],
  questions: ['什么玩法非得用扫码枪？路过的人看一眼，能不能就看懂，也想上手？', 'What can you only play with a scanner? Could someone walking by get it at a glance and want a turn?'],
  turn: ['我想起在超市自助结账时，光是把东西翻来翻去、找到条码、对准枪口，就占了我一半的工夫。我给纸箱四面各贴了一个码。左手一转，右手一扫，这游戏一下就对了。', 'I thought about the self-checkout. Half the job comes before the beep. You turn the groceries over, find the code and line it up with the scanner. I put a different code on each side of a box. One spin with my left hand, one scan with my right, and it clicked.'],
  iterations: [
    {
      title: ['全程不碰键鼠，放弃方向键映射', 'Hands off the keyboard, no D-pad metaphor'],
      body: [
        ['最初试玩时，整局手里都握着扫码枪，唯独失败重来、暂停和选菜单得放下枪去碰键鼠，节奏一下就断了。我先改掉了所有只有一步的界面——重来、过章、通关，全部改成扫箱子上任意图案继续，再加一秒防误触，挡掉收尾时的惯性扫码。', 'In the first playtest, you held the scanner for the whole song—until retry, pause or the menu forced you to put it down and reach for a mouse. I fixed every single-step screen first: retry, chapter clear and the finale all became “scan any side to continue”, with a brief lockout to catch follow-through scans.'],
        ['到了主菜单和暂停这类多选项界面，我下意识照搬了传统手柄逻辑：把箱面、纸袋和暂停贴分别映射成上、下、确认、返回，用来挪动光标。可拿到一把陌生外设，玩家根本记不住哪个形状代表「下」，拿扫码枪一格格移光标也格外别扭。', 'For multi-option screens like the menu and pause, my first instinct was a gamepad layout: map the faces, the bag and the pause sticker to up, down, confirm and back to move a cursor. On an unfamiliar device, nobody could remember which shape meant “down”, and nudging a highlight bar with a scanner felt painfully indirect.'],
        ['回头一数，主菜单总共才四个选项，暂停页也只有三个，根本没必要模拟方向键。我干脆砍掉光标，把贴纸图标直接贴到对应选项旁边——看见哪个扫哪个，零学习成本，从开机到通关彻底告别键鼠。', 'Then I counted. The menu only had four options, and pause had three. There was no reason to fake a D-pad at all. I dropped the cursor and placed a sticker icon right next to each option—scan the shape you see, trigger that action straight away. From boot to finish, you never touch a keyboard or mouse.']
      ]
    },
    {
      title: ['删掉耦合的提示，统一成一句话', 'Cutting redundant cues down to one rule'],
      body: [
        ['我想让人从开工一口气玩到收摊，中间不插选关，重试和转场都尽量快。可节奏一快，画面里的两套提示就打起了架：黄色包络线往里收，上方图标还有三个点在倒数。两边都在报时，眼睛根本来不及两边看。', 'I wanted the whole shift to play in one run, with quick retries, short transitions and no level select along the way. At speed, two cues competed for attention: a yellow outline shrank around the box while three dots counted down above the icon. Both told you when to scan, and there was no time to watch both.'],
        ['我干脆删掉三个点，让箱子跟着节拍轻轻弹。现在在展台只要一句话就能说清：<strong>「包络线贴到箱子就按」</strong>。', 'I took the dots out and gave the box a little bounce on each beat. Now I can explain the timing in one line: <strong>“Press when the envelope reaches the box.”</strong>']
      ]
    },
    {
      title: ['展台当场闪购的蛋糕转盘', 'A cake turntable ordered mid-exhibition'],
      body: [
        ['一开始我得挨个提醒玩家，左手边的箱子可以转。有个玩家问，底下垫个转盘呢？我当场打开美团闪购，下单了一个蛋糕转盘。', 'At first I had to tell people they could turn the box on their left. One player asked if I’d tried putting it on a spinning plate. I ordered a cake turntable through Meituan Flash Delivery right there at the booth.'],
        ['同一个箱子，搁桌上谁也不敢乱动，搁转盘上就想拨一下。它替我教了第一步，手感还真有点像在搓唱片。', 'On the table, people hesitated to move the box. On the turntable, it begged for a spin. That took care of the first lesson, and now it even felt a little like scratching a record.']
      ]
    }
  ]
};
export const music = {
  lead: ['我想让人跟着鼓点晃，也能听清扫码的「滴」和小人落袋的「扑通」。', 'I wanted a beat you could nod to, with room for the beep and the thump of a landing.'],
  tracks: [
    ['开场铺垫，弹跳合成贝斯与电钢', 'Bouncy synth bass &amp; electric piano'],
    ['切分鼓点与律动推进', 'Tight funk pocket &amp; syncopated groove']
  ],
  body: [
    ['1974 年，超市收银台第一次扫出了商品条码。我把美术、界面和声音都定在了那个年代，想要一点 70 年代杂货店里轻松、诙谐的烟火气。', 'The first supermarket barcode scan happened in 1974. That gave me a decade for the art, the interface and the sound. I wanted the easy humour of a neighbourhood grocery store in the ’70s.'],
    ['我用 Suno 生成了几版，挑了 120 BPM 的 Electro-Funk 和 Nu-Disco，带一点 Future Funk 的明亮劲儿。我没在编曲上花太多时间。挑的时候就听四四拍的鼓够不够清楚，弹跳的合成贝斯和切分的电钢和弦，玩完了还会不会在脑子里转。高频留一点空，扫码和小人的声音才冒得出来。', 'I generated tracks in Suno and picked a mix of Electro-Funk and Nu-Disco at 120 BPM, with a little of the brightness of Future Funk. I spent more time choosing than arranging. Could I follow the drums in 4/4? Did the springy synth bass and syncopated electric piano keep my head bobbing? I left room up top for the scanner and the characters.'],
    ['我把更多时间花在了 29 条音效上。《节奏天国》里，出手和接住各有一下。我也把这两个落点拆开，借了点《Pikuniku》里短音的俏皮劲。', 'I spent more time on the 29 sound effects. In Rhythm Heaven, the throw and the catch each get a sound. I gave the jump and the landing their own accents, with a bit of the mischief I love in Pikuniku’s short chirps.'],
    ['按暂停，磁带慢下来，停住。大厅音乐隔着 1,200 Hz 的低通滤波器，闷闷地响起来。继续时有半秒钟越转越快的倒带声，正好把你送回这一段的开头。', 'Hit pause and the tape slows to a stop. The lobby music comes through a 1,200 Hz low-pass filter, slightly muffled. Hit resume and a half-second rewind speeds up as the game winds back to the start of the phrase.']
  ]
};
export const evolution = {
  stages: [
    {file: 'evo-v1', step: 'V1', title: ['单图形加短条码', 'Plain shape + short barcode'], body: ['一开始用的是标准短条码。枪凑近一点，或是箱子一斜，就容易漏读。', 'Started with a standard short barcode. Move close or tilt the box and it was easy to miss.']},
    {file: 'evo-v2', step: 'V2', title: ['一半图标，一半条码', 'Half icon, half barcode'], body: ['试过几轮配色和排版，选了左图标、右长条的版本，像张 70 年代的杂货贴。', 'After testing layouts and colours, I put the icon on the left and tall bars on the right like a ’70s grocery label.']},
    {file: 'evo-v3', step: 'V3', title: ['给图形加上表情', 'Adding character faces'], body: ['点上眼睛，几何图形就成了住在箱子里的小人，纸箱也从道具变成了角色。', 'A pair of eyes turned each geometric shape into a character living on the box.']},
    {final: true, step: 'FINAL', title: ['六款加高重复条纹', 'Six tall repeated-bar stickers'], body: ['四面小人贴箱侧，星星贴纸袋，黑白暂停贴箱顶；条纹加高并横向重复五遍，大幅放宽瞄准。', 'Four characters for the box, star for the bag, pause on the lid—bars stretched tall and repeated five times for forgiving aim.']}
  ]
};
export const boxArchive = {
  eyebrow: ['纸箱与贴纸印稿档案', 'Box and sticker print archive'],
  title: ['箱体与白墨水晶贴', 'Kraft box &amp; white UV transfers'],
  body: [
    ['展台用的 200 × 200 × 150 mm 牛皮纸箱没法直接印白墨。我把 BOPSHOP 字标、搬运符号和四面几何剪影排成 A4 白墨专色水晶贴，一条条手工转印到空白纸箱上。', 'The 200 × 200 × 150 mm kraft box couldn’t be printed with white ink directly, so I laid out the BOPSHOP wordmark, handling icons and four shape silhouettes as an A4 white-ink UV transfer sheet and applied them by hand.'],
    ['下面两份原大印稿都按 100% 尺寸排版，可直接送印或在家打印复现同一套道具。', 'Both sheets are laid out at 100% print scale so the full box and sticker set can be reproduced directly.']
  ],
  files: [
    ['print/labels-a4.pdf', ['六款贴纸 A4 彩印稿', 'Six stickers — A4 colour sheet'], 'labels-a4.pdf'],
    ['print/white-transfer-a4.pdf', ['箱体白墨水晶贴 A4 专色稿', 'Box UV transfers — A4 white-ink sheet'], 'white-transfer-a4.pdf']
  ],
  caption: ['A4 白墨专色转印原稿（三箱份，深底仅作网页预览）', 'A4 white-ink UV transfer sheet (three boxes; dark ground for screen preview)']
};
export const scanNotes = [
  {
    title: ['让左手接着转', 'Keeping the box in motion'],
    body: [
      ['最早我直接用扫码枪自带的条码识别。想把整条码收进镜头，右手得往后撤很远。箱子一转，哪怕只缺一截，也容易扫不出来。要是每次都得先按停箱子再瞄准，转盘就白加了。', 'My first prototype used the scanner’s built-in barcode reader. I had to pull my right hand way back to fit the entire code in view. As the box turned, losing even one end could spoil the scan. What was the point of a turntable if you had to stop it to aim?'],
      ['我只需要区分六张贴纸，能不能只认局部？我给每张贴纸设计了一组独有的条纹，横着重复印五遍。枪读不出编号时，游戏就取回一张 160 × 120 的灰度图，沿几条线比对条纹的宽窄。瞄偏了，只拍到一角，也有机会认出是哪一张。', 'With just six stickers to tell apart, I figured a fragment might be enough. I designed a distinct pattern of bars for each sticker and repeated it five times across the label. When the scanner returns no code, the game takes a 160 × 120 grayscale frame and compares the widths of the bars along several lines. You can be off-centre and still get a read.']
    ]
  },
  {
    title: ['把没扫出来的那一枪留下来', 'Keeping the misses'],
    body: [
      ['展台上每次漏扫，我都让游戏存下枪拍到的画面。三天攒了 2,196 张。我挑出其中 172 张能从外形认出贴纸的，逐张标好答案，留着每次改完程序重放。', 'I saved a frame every time the scanner missed at the booth. In three days I had 2,196. I labelled 172 where I could tell the sticker by sight and replayed them after each change.'],
      ['有些图里条纹很清楚，一斜过来却近宽远窄。我先顺着倾角找条纹，校正透视和局部明暗，再用整张图复核。我用同一批 92,400 张模拟压力图比较三版的读对率，又拿 37,200 张常规图复测。', 'Even in sharp shots, a tilt made the near bars look wider. I followed the angle, corrected for perspective and uneven light, then checked the match against the whole frame. I compared the percentage of correct reads on the same 92,400 simulated stress frames, then checked each version against a standard set of 37,200.']
    ]
  },
  {
    title: ['判分和反馈，我分开调', 'Scoring and feedback'],
    body: [
      ['图难认，不能算玩家慢了。扫码枪一报漏读，游戏就记下音乐播到了哪儿。等后台认出贴纸，再按记下的时间判分。', 'A tricky scan shouldn’t cost you a beat. When the scanner reports a missed read, I save the song position. Once the game identifies the sticker in the background, it scores the hit against that saved time.'],
      ['可要是小人一会儿跳得早，一会儿跳得晚，就算每拍都得了分，手上还是觉得别扭。我让识别得快的那几枪稍等一下，尽量让扣扳机到小人跳起、音效响起的间隔保持一致。', 'Even when the score was right, the jump felt off if the timing changed from beat to beat. I held the faster reads back a little so the jump and its sound would follow each pull of the trigger more consistently.']
    ]
  }
];
export const replay = {
  caption: ['92,400 张斜拍、反光与大幅偏移压力测试', '92,400 stress frames — tilt, glare &amp; heavy offset'],
  passes: [
    ['44.6%', ['初版局部识别', 'Initial decoder']],
    ['75.1%', ['倾角、透视与明暗校正', 'Tilt, perspective &amp; light']],
    ['95.2%', ['整图复核', 'Full-frame check']]
  ],
  highlights: [
    ['99.85%', ['常规测试读对率<br>（37,200 张）', 'Standard set (37,200 frames)']],
    ['94.8%', ['展台实拍漏扫找回<br>（172 张）', 'Booth misses recovered (172)']],
    ['0', ['六款贴纸互串', 'Cross-sticker misreads']]
  ]
};
// Two separate missed shots per sticker, recorded at the booth on 20 December.
export const observations = [
  ['右图里，搬运标志倒是拍得很清楚，条纹只剩左上角那一截。', 'In the frame on the right, the handling symbols are clear. Only a sliver of the barcode made it into the top left.'],
  ['右图里，红三角的脸已经出了画面，条纹斜着贴在左上角。', 'On the right, the triangle’s face is out of frame. A strip of bars runs diagonally across the top left.'],
  ['右图拍得很斜，反光还盖住了几根条纹。', 'The shot on the right is tilted, with a spot of glare washing out several bars.'],
  ['右图里，棕八角的脸不见了，只剩一截模糊的条纹。', 'On the right, the octagon’s face is out of view and the remaining bars are blurred.'],
  ['右图拍到了星星的笑脸，条纹只在画面底部露出一点。', 'The shot on the right caught the star’s smile, with just the tops of the bars along the bottom edge.'],
  ['右图这一拍，谱面要的是红三角，镜头对着的却是暂停键。识别时我只让程序看图，不拿谱面猜答案。', 'In the shot on the right, the chart called for a red triangle but the scanner was pointing at pause. The decoder only sees the image. It never gets to peek at the chart.']
];
export const chapters = {
  story: {name: ['转一面，扫一拍', 'Spin, then scan'], body: intro},
  design: {name: ['玩法怎么长出来的', 'How the gameplay took shape']},
  scanner: {name: ['扫码枪看见了什么？', 'What the scanner sees']},
  sound: {name: ['声音与配乐', 'Music &amp; sound']},
  stickers: {name: ['贴纸与纸箱', 'Stickers &amp; box']},
  references: {name: ['参考图板', 'Visual references'], body: [
    ['《节奏天国》的这三帧，把一拍拆成了三个动作。接住糖果，松手，落进盒子。在《Pikuniku》里，一个几何形状长出两条腿，就能跟着节奏蹦起来。', 'Three frames from Rhythm Heaven Fever show the timing of a catch. The hands close, let go, and a sweet drops into the box. In Pikuniku, a shape only needs a pair of legs to bounce to the beat.'],
    ['再看玉米片包装、唱片店纸袋、爵士乐海报和印花布。几根平行线可以是唱片的纹路，也可以是纸箱上的条码。', 'The packaging references range from a cornflakes box to a record shop bag, a jazz poster and a printed textile. A few parallel lines can read as the grooves of a record or the bars on a sticker.']
  ]}
};
export const stickers = [
  ['4101', '橙圆', 'Orange circle', '箱侧', 'Box side'],
  ['4102', '红三角', 'Red triangle', '箱侧', 'Box side'],
  ['4103', '绿方块', 'Green square', '箱侧', 'Box side'],
  ['4104', '棕八角', 'Brown octagon', '箱侧', 'Box side'],
  ['4201', '星星', 'Star', '纸袋', 'Paper bag'],
  ['4301', '暂停', 'Pause', '箱顶', 'Box lid']
];
// Each image is an unaltered embedded original from the project's PureRef board.
export const sources = [
  {size:[320,180],files:['3.jpg','4.jpg','5.jpg'], label:['节奏天国', 'Rhythm Heaven Fever'], desc:['接住、松手、落盒','Catch, release, land'],href:'https://www.nintendo.co.jp/wii/somj/games/game6.html'},
  {size:[2880,1800],files:['9.png'], label:['Pikuniku','Pikuniku'], desc:['几何角色的动作','Shapes in motion'],href:'https://pikuniku.net/presskit/sheet.php?p=pikuniku'},
  {size:[1120,1560],files:['46.webp'], label:["Sainsbury’s","Sainsbury’s"], desc:['玉米片包装','Cornflakes packaging'],href:'https://www.londonmuseum.org.uk/blog/sainsburys-food-packaging-history-own-label/'},
  {size:[1024,1018],files:['58.jpg'], label:['唱片店纸袋','Slough Record Centre'], desc:['音符和竖条纹','Notes and stripes'],href:'https://flashbak.com/british-record-store-bags-1960-1990-35773/'},
  {size:[1825,2560],files:['63.webp'], label:['蒙特勒爵士音乐节','Montreux Jazz Festival'], desc:['1978 年海报','1978 poster'],href:'https://www.montreuxjazzfestival.com/en/posters/'},
  {size:[550,550],files:['73.jpg'], label:['Verner Panton','Verner Panton'], desc:['Puzzle I 印花布','Puzzle I textile'],href:'https://www.classic-modern.co.uk/vintage-midcentury-modern-textiles/danish-art-textile-verner-panton-puzzle-I-design-1970s'}
];

export const puc = {
  title: ['一步之遥', 'Por Una Cabeza'],
  bilibili: 'https://www.bilibili.com/video/BV1D77A6uEPu/',
  eyebrow: ['合作项目，程序与硬件改造', 'Team project, code and hardware'],
  intro: [
    ['桌边放着一台改装过的老式按键电话。屏幕里的报社办公室来电时，真机上的红灯跟着铃声一起闪。摘起听筒贴到耳边，能听见来自布宜诺斯艾利斯深夜的匿名电话，再按桌上便签拨出号码，进语音信箱翻线索。', 'A modified push-button telephone sits beside the screen. When a call arrives in the newsroom, the red lamp on the casing flashes with the ring. Lift the handset and an anonymous voice speaks from late-night Buenos Aires. Dial the numbers from desk notes to unlock the voicemail archive and piece the case together.'],
    ['这是一款五人合作的实体外设叙事解谜游戏，先后在 ChinaJoy 2026、北京机核 BOOOM 和上海漕河泾展出。我在课程原型后期作为程序加入团队，接手日常玩法更新后，把重心放在了展会稳定性和电话机硬件的彻底重写上。', 'Por Una Cabeza is a five-person physical-controller mystery shown at ChinaJoy 2026, Gcores BOOOM in Beijing and Caohejing in Shanghai. I joined as a programmer late in the course prototype, took over ongoing gameplay updates, and then focused on making the build and hardware survive multi-day exhibitions.'],
    ['把展机搬到现场，才发现桌上跑得通的原型和能连转三天的机器完全是两回事。下面记录了我去掉 SD 卡、改写串口实时音频流、自研双层载板，以及拆分重构整套工程工具链的过程。', 'Taking a desk prototype onto an exhibition floor exposes every weak joint. What follows covers dropping the SD card, streaming audio live over USB serial, designing a two-layer carrier board, and splitting the Unity codebase into a maintainable pipeline.']
  ],
  trailer: ['在 B 站观看早期课程 PV', 'Watch early course trailer on Bilibili'],
  booth: ['北京机核 BOOOM 展台实拍，老式电话机与开场界面', 'The telephone and opening screen at Gcores BOOOM in Beijing'],
  scene: {
    caption: ['1975 年布宜诺斯艾利斯的深夜报社桌面，电话、稿纸与打字机', 'A 1975 Buenos Aires newsroom desk at night: telephone, proofs and typewriter'],
    eyebrow: ['接手时的现场处境', 'What broke on the show floor'],
    lead: ['把一台老式电话搬进吵闹的展馆，最先暴露的不是玩法，是线和卡。', 'Bring a modified landline into a noisy hall, and the first things to fail are the wires and the card.'],
    body: [
      ['初版电话机用面包板接 ESP32、两块功放和一张本地 SD 卡。在教室里赶进度时，这套方案其实很合理：音频直接从卡里读，串口只要传几条播放指令，不用操心带宽和缓冲。', 'The first telephone wired an ESP32, two amplifiers and a local SD card on a breadboard. For a classroom deadline that made sense: audio read straight off the card, so serial only carried short playback commands.'],
      ['可一到线下连展，代价就全冒出来了。每多装一台备用机都要配卡，策划和音效每次改一条录音，就得拔卡重刷所有展机。机壳里全是杜邦线、热熔胶和外挂降压板，装包搬运两趟，松掉一根线就得在展台当场拆壳抢修。', 'On multi-day exhibitions the hidden costs showed up fast. Every backup unit needed its own card, and every voice edit meant pulling cards out to re-flash them. Inside the shell, jumper wires, hot glue and an external power board worked loose after a couple of trips, forcing repairs right on the booth table.']
    ]
  },
  stream: {
    title: ['去掉那张 SD 卡', 'Dropping the SD card'],
    retired: ['旧方案：本地 SD 卡 ×', 'Retired: Local SD card ×'],
    worker: ['Unity 串口线程', 'Unity serial worker'],
    chip: ['ESP32-S3 双核', 'ESP32-S3 dual core'],
    cores: [
      ['Core 1', ['串口收包、叉簧与键盘', 'UART, hook and keypad']],
      ['Core 0', ['32 KiB 缓冲与双路 I2S', '32 KiB buffer and I2S']]
    ],
    outputs: [
      [['听筒 MAIN', 'MAIN'], ['I2S0 语音与按键音', 'I2S0 voice and tones']],
      [['振铃 RING', 'RING'], ['I2S1 外放来电铃声', 'I2S1 ring speaker']]
    ],
    annotation: ['试听通过串口推入听筒的游戏录音。', 'Listen to game recordings streamed to the handset.'],
    calls: [
      [['开场来电', 'Opening call'], ['「她是被你们杀死的。」', '“You were the ones who killed her.”']],
      [['第一日信箱 200#', 'Day 1 voicemail 200#'], ['「一万索尔。我了解所有的情况。今晚八点到玛利亚区人马雕像的第三个巷口。」', '“Ten thousand soles. I know everything. Eight tonight, third alley by the Centaur statue.”']],
      [['第三日匿名留言', 'Day 3 anonymous message'], ['「她一直被流言折磨着。你觉得是谁造成了她的死亡？」', '“Rumours wore her down. Who do you think caused her death?”']]
    ],
    notes: [
      {
        title: ['用串口实时流换掉 SD 卡', 'Streaming PCM instead of flashing cards'],
        body: [
          ['SD 卡确实省去了实时传输的麻烦，但代价是每台机器的硬件成本和改素材的迭代时间。我把传输重写成 V2 二进制协议：Unity 在独立串口线程里按 460800 波特率推送 16 kHz 单声道 PCM16，加上 COBS 分帧、CRC-16 校验和绝对字节流控。', 'An SD card avoids real-time streaming, but costs hardware per unit and slows down every audio tweak. I replaced it with a v2 binary protocol: a dedicated Unity serial worker streams 16 kHz mono PCM16 at 460800 baud with COBS framing, CRC-16 checks and absolute byte flow control.'],
          ['ESP32-S3 的两个核心各自盯住一件事。Core 1 管串口收包、120 ms 叉簧去抖和 12 键矩阵扫描，Core 0 专心维护 32 KiB 缓冲并驱动听筒和振铃两路 I2S。之后再换录音，只要替换 Unity 工程里的音频文件，不用再拆机碰卡。', 'The ESP32-S3 splits the work cleanly across both cores. Core 1 handles UART frames, 120 ms hook debouncing and the keypad matrix; Core 0 owns the 32 KiB audio buffer and both I2S outputs. Swapping a voice line now means replacing one asset in Unity, with no cards left to flash.']
        ]
      },
      {
        title: ['补齐 Windows 写阻塞与会话串台', 'Windows write stalls and session isolation'],
        body: [
          ['在展台常用的 Windows 笔记本上，串口写入偶尔会被系统调度拖慢，直接按帧喂数据容易触发缓冲饥饿。我把发送循环挪出 Unity 主线程，改用单调时钟并把串口写阻塞耗时计入调度补偿，同时在编辑器里预重采样所有固定录音，开播时直接命中缓存发流。', 'On Windows exhibition laptops, serial writes occasionally stall under OS scheduling and starve the buffer if driven from Unity frames. I moved pacing off the main thread onto a monotonic clock that accounts for time spent inside serial writes, and pre-resampled fixed clips in the editor so playback hits the cache directly.'],
          ['更隐蔽的问题出现在玩家快速摘挂机或切幕时。旧播放延迟返回的完成事件如果撞上新剧情，就会误触发下一段对白。每次挂机、切场景或恢复连接，系统都会递增会话编号，旧会话残留的回调和按键队列会被直接拦截丢弃。', 'A subtler class of bugs came from rapid hook flips and scene cuts, where a late completion event from an older call could misfire the next story beat. Every hangup, scene transition or recovery increments the phone session so stale callbacks and queued keys are dropped before they can touch story state.']
        ]
      },
      {
        title: ['断线热恢复与键鼠热切', 'Mid-call reconnect and keyboard fallback'],
        body: [
          ['展馆里观众一激动，很容易把 USB 线扯松。串口意外断开时，游戏不会崩回标题页，而是原地保留当前播到一半的录音、听筒逻辑状态、已拨号码和剧情进度，弹出恢复界面。', 'An excited player in a crowded booth can easily tug a USB cable loose. If the serial link drops mid-call, the game holds the active clip, logical hook state, dial buffer and story position in place instead of throwing away the run.'],
          ['插回线缆重新握手后，字幕时钟会自动补偿暂停时长并接着播；如果现场外设一时修不好，也能在恢复界面直接切到键鼠把整局玩完。', 'Once reconnected and re-handshaken, the caption clock shifts by the pause duration and resumes cleanly. If the physical handset needs attention, the same screen lets a player switch to keyboard and mouse without restarting.']
        ]
      }
    ],
    metrics: {
      caption: ['V2 串口实时音频流运行规格', 'V2 serial audio stream parameters'],
      highlights: [
        ['460,800', ['波特率<br>16 kHz 单声道 PCM16', 'Baud rate<br>16 kHz mono PCM16']],
        ['256 ms', ['8 KiB 预缓冲<br>32 KiB 设备环形缓冲', '8 KiB prebuffer<br>32 KiB device buffer']],
        ['32 MiB', ['主机 PCM 缓存<br>编辑器预重采样', 'Host PCM cache<br>Editor pre-resampled']]
      ]
    }
  },
  pcb: {
    title: ['从面包板到一块载板', 'From breadboard to one board'],
    origin: ['每个改动都要有理由，多余的元件一个不加', 'Every part had to earn its place'],
    body: [
      ['8 月去北京参加机核 BOOOM 时，展台上那台面包板电话还是松了线，最后硬是在摊位边掏出热熔胶枪临时固定。展会回来后，我决定把内部电路彻底重做一遍，在 KiCad 里画了一块 100 × 75 mm 的双层直插载板，送嘉立创打样后自己焊接装机。', 'At Gcores BOOOM in August, one of the breadboard phones worked loose mid-day and had to be patched on the table with a hot-glue gun. Back from Beijing, I designed a 100 × 75 mm two-layer through-hole carrier PCB in KiCad, had it fabricated and soldered the assembly myself.'],
      ['设计时坚持做减法：原机壳里没出问题的按键排线和听筒接口尽量沿用，直接插上对应针座；把 ESP32-S3、听筒功放和振铃功放收进同一块板，只在电源入口补一颗 470 µF 电解电容稳压，去掉原来那块外挂降压板。板边留出六个扎带孔锁紧 USB 数据线，整机少了一根外接供电线，之后再没在展台拆过壳。', 'The layout stays deliberately spare. Working original cables plug straight into matching ZH and XH headers. The ESP32-S3 and both MAX98357A amplifiers sit on one board with a single 470 µF decoupling capacitor at the 5 V rail, retiring the separate power board. Six cable-tie holes anchor the USB lead at the edge, dropping an external power cable and ending booth-side shell teardowns.']
    ],
    images: [
      ['puc-booth-repair', ['北京机核 BOOOM 现场，拆壳露出面包板、SD 卡模块与热熔胶枪', 'On-site repair at Gcores BOOOM: open shell, breadboard jumpers, SD module and hot-glue gun']],
      ['puc-breadboard', ['改装前金属底板实拍，量尺寸核对壳内空间与模块孔距', 'Original breadboard and power module on the metal baseplate, measured before layout']],
      ['puc-pcb-3d', ['自研双层载板 3D 视图，集成主控、双路 I2S 功放与各路插座', 'Custom two-layer carrier board 3D render with ESP32-S3, dual I2S amps and headers']],
      ['puc-pcb-top', ['双层布线与中文丝印，右侧预留 USB 线缆扎带固定孔', 'Two-layer routing and silkscreen, with cable-tie holes along the right edge for strain relief']]
    ],
    archive: {
      eyebrow: ['载板档案', 'Hardware archive'],
      title: ['原理图与 1:1 对孔图纸', 'Schematic and 1:1 print check'],
      body: [
        ['载板的原理图、器件坐标、线宽与双面铺铜全部由 Python 脚本生成，每次修改都会自动重新跑完电气与布线规则检查，并导出 1:1 打印对孔图。', 'The schematic, placement, trace widths and copper pours are generated from a Python design script that re-runs electrical and design-rule checks on every change and exports a 1:1 paper check sheet.'],
        ['下单打板前按 100% 尺寸把对孔图打在 A4 纸上，直接把开发板、功放模块和原厂插头摆上去比对孔距，就能提前挡掉绝大多数封装误差。下面两份原大图纸可直接查阅。', 'Printing the 1:1 sheet at actual scale lets us seat the dev board, amplifiers and original plugs directly onto paper before fabrication to catch footprint errors early. Both full-scale documents are linked below.']
      ],
      files: [
        ['print/phone-carrier-schematic.pdf', ['电话机载板原理图', 'Carrier board schematic'], 'phone-carrier-schematic.pdf'],
        ['print/phone-carrier-1to1.pdf', ['1:1 实物核对打印图', '1:1 footprint verification sheet'], 'phone-carrier-1to1.pdf']
      ],
      caption: ['元件装配位置图，左侧为后续话筒与扩展口预留了焊盘', 'Component placement map with reserved pads on the left for future mic and expansion headers']
    }
  },
  tools: {
    title: ['让团队顺手改，让展台稳稳跑', 'Built for fast edits and long booths'],
    iterations: [
      {
        title: ['把单体控制器拆回清晰的边界', 'Splitting a monolith back into clear boundaries'],
        body: [
          ['接手工程时，标题菜单、电话拨号、信箱留言、字幕同步、桌面探索和各章剧情几乎全挤在同一个主脚本里，动一处交互经常牵出别处的回归。', 'When I took over the codebase, title menus, dialing, voicemail, captions, desk exploration and chapter scripting all lived inside one sprawling controller where touching one flow easily broke another.'],
          ['我按职责把主控制器拆分成 46 个独立模块，把电话音频播放、硬件协议与剧情状态彻底解耦，并在保留全部原有场景引用的前提下，把后续第五章的新办公室探索与物件悬停描边稳稳接了进去。', 'I split the controller into 46 focused modules, separated hardware transport and audio playback from story state, and integrated the later Chapter 5 office exploration and hover outlines without breaking existing scene bindings.']
        ]
      },
      {
        title: ['YAML 剧本字幕导入与音频预转换', 'YAML script imports and preconverted audio'],
        body: [
          ['展会前一周最频繁的改动不是写新系统，而是编剧调一句台词、改半秒字幕节拍，或是换一版电话录音。', 'The week before a show is rarely about new features. Most edits are writers tightening a line, nudging caption timing by half a second or swapping a voice take.'],
          ['我把全部剧情文案和电话字幕时间轴收拢进两份 YAML 源文件，在 Unity 编辑器里做了统一配置窗口、格式校验与一键导入，又补了电话录音自动重采样缓存构建器。素材替换后自动刷新，不用再在场景 Inspector 里逐格翻找字段。', 'I consolidated all story text and phone caption timelines into two source YAML files, built a unified Unity configuration window with validation and one-click import, and added an editor builder that pre-resamples handset recordings automatically.']
        ]
      },
      {
        title: ['按章节一键出包与展陈自查清单', 'Chapter-scoped builds and booth checklists'],
        body: [
          ['不同展会对试玩时长要求不一样，有的只开放前两章，有的放完整进度。我做了按第 1 到第 5 章范围一键导出包体的构建窗口，同步接上防误触锁、一键重开与调试跳章键位。', 'Different exhibitions call for different demo lengths. I built a chapter-scoped exporter for chapters 1 through 5 alongside anti-misclick locks, one-key session resets and staff debug shortcuts.'],
          ['另外还给值班同学做了一页可打印的展陈自查单。开馆前按 6 步核对完铃声、摘挂机、12 键矩阵、信箱语音和防误触锁，确认无误再把听筒交给第一位观众。', 'I also wrote a printable one-page booth checklist so staff can run through six quick checks covering ringing, hook state, the 12-key matrix, voicemail playback and lock status before handing the receiver to the first visitor.']
        ]
      }
    ]
  }
};

export const archive = {
  title: ['早期作品', 'Earlier Works'],
  years: '2024 – 2026',
  intro: [
    ['从 2024 到 2026 年，除了 Bop Shop 和《一步之遥》，我还做过一批课设原型、混合现实实验和四十八小时 Game Jam 作品。它们体量不大，有的只验证了一个机制，也有不少早期留下的粗糙痕迹。', 'Before and between the two exhibition projects, I built course prototypes, mixed-reality experiments and 48-hour Game Jam entries. They are smaller in scope, and some stopped as soon as a single mechanic worked.'],
    ['按时间排在一起，正好能看清一条从基础玩法、联机和图形练手，走到空间交互、团队工具链，最后做出完整展台作品的路线。', 'Set in chronological order, they trace the path from early physics and networking exercises to spatial input, procedural geometry and team tooling before taking full builds onto exhibition floors.']
  ],
  items: [
    {
      id: 'arc-rising-ground', date: '2024.03', title: 'Rising Ground', image: 'arc-rising-ground', size: [1256, 706],
      meta: ['个人课设原型，Unity 与物理', 'Solo prototype, Unity physics'],
      caption: ['体素破坏地形、炸弹抛物线与场内敌人、治疗和道具', 'Destructible voxel terrain with bomb arc, enemies, healing pickups and gear'],
      body: [
        ['最早一批 Unity 练手项目之一。整块场地由上千个独立方块拼出，玩家扔出两种炸弹炸塌地形、借爆炸冲击和道具在不断塌陷的岛上立足。', 'One of my earliest Unity prototypes. The arena is built from over a thousand individual cubes that break apart under two bomb types, turning the shrinking island into a physics platformer.'],
        ['这个项目主要把基础物理手感摸了一遍：网格地形批量生成与局部销毁、爆炸范围受力计算、实时抛物线落点预测，以及人物钻进深坑后的镜头遮挡处理。', 'It was my first pass at core gameplay feel: grid generation and destruction, explosion impulse math, live throw trajectory previews and camera occlusion handling inside deep craters.']
      ],
      links: [
        ['https://www.bilibili.com/video/BV1458ce7EHh', ['B 站演示', 'Bilibili demo']],
        ['https://github.com/LeslieTheMagicStone/rising-ground', ['GitHub 仓库', 'GitHub repository']]
      ]
    },
    {
      id: 'arc-mana-mingle', date: '2024.06', title: 'Mana Mingle', image: 'arc-mana-mingle', size: [676, 380],
      meta: ['课程合作原型，多人联机', 'Course prototype, multiplayer'],
      caption: ['第一人称法术对战庭院场景与小地图界面', 'First-person spell arena with HUD and minimap'],
      body: [
        ['用 Unity Netcode for GameObjects 做的第一人称多人法术对战原型。玩家选定阵营进入同一座庭院，消耗法力值释放不同弹道技能互相对抗。', 'A first-person multiplayer spell-duel prototype built on Unity Netcode for GameObjects. Players join a shared courtyard and trade projectile spells around a mana resource.'],
        ['这是我第一次认真考虑代码扩展性：把法术配置、投射物行为和伤害结算拆成独立模块，通过 ScriptableObject 配置新技能，顺手写了 Unity 编辑器脚本自动补齐碰撞体并统一预制体结构。', 'This was my first attempt at extensible architecture: splitting spells, projectiles and damage handling into decoupled components driven by ScriptableObjects, backed by a Unity editor script that generates colliders and keeps prefabs consistent.']
      ],
      links: [
        ['https://www.bilibili.com/video/BV16t8ceBEbo', ['B 站演示', 'Bilibili demo']],
        ['https://github.com/LeslieTheMagicStone/mana-mingle', ['GitHub 仓库', 'GitHub repository']]
      ]
    },
    {
      id: 'arc-env-secrets', date: '2025.12', title: 'Env Secrets', image: 'arc-env-secrets', size: [1440, 810],
      meta: ['HoloLens 混合现实，国青杯三等奖', 'HoloLens MR, National Youth Cup 3rd Prize'],
      caption: ['左上为展厅实拍，主画面为 HoloLens 视角下的亚克力展柜、虚拟钓竿与重金属水母标本卡', 'Gallery view at top left with the HoloLens view of the acrylic vitrine, virtual fishing rod and Heavy Metals specimen card'],
      body: [
        ['第一次彻底离开键鼠和平面显示器。展厅展柜里放着一只普通塑料瓶，戴上 HoloLens 对准标签后，Vuforia 会在真实亚克力盒里叠出一缸浑浊海水和游动的水母。', 'My first project away from keyboards and flat monitors. A real acrylic case holds an ordinary plastic bottle; through HoloLens, Vuforia anchors murky water and swimming jellyfish inside the box.'],
        ['我负责 MRTK 手部追踪驱动的虚拟钓竿、绳索抛投物理，以及收集双酚 A、邻苯二甲酸酯和重金属三类污染水母后的标本卡片与水体渐清反馈。也是从这里开始，我发现自己更着迷让真实物件直接参与交互。', 'I implemented the MRTK hand-tracked fishing rod, rope physics for casting and retrieval, specimen cards for three marine pollutants and the water clearing as they are removed. It sparked my interest in bringing physical objects directly into play.']
      ],
      links: [
        ['https://www.bilibili.com/video/BV1DkNN62EUF', ['B 站演示', 'Bilibili demo']]
      ]
    },
    {
      id: 'arc-exit-code', date: '2026.01', title: 'Exit Code: 1', image: 'arc-exit-code', size: [1120, 630],
      meta: ['Global Game Jam 2026，48 小时合作', 'Global Game Jam 2026, 48-hour team entry'],
      caption: ['复古桌面上的多窗口对话、记事本线索与监工雷达', 'Retro desktop workspace with chat windows, notepad clues and patrol radar'],
      body: [
        ['在 2026 年 Global Game Jam 四十八小时里完成的作品，也是我和《一步之遥》美术的第一次合作。玩家被困在电诈园区的旧电脑前，要在装作正常聊天的客服模式与偷偷入侵系统的黑客模式之间来回切换。', 'Built in 48 hours for Global Game Jam 2026, and my first collaboration with the artist behind Por Una Cabeza. Trapped at an old workstation, you flip between a cover chat job and a hacking mode while dodging a patrolling supervisor.'],
        ['核心潜行小游戏借鉴了《星露谷物语》的钓鱼判定思路，我主要负责多窗口拖拽对话、监工雷达预警、多结局分支以及大量美术预制体和界面的快速整合。', 'The hacking minigame borrows its tension bar from Stardew Valley fishing. I handled the draggable chat windows, patrol radar warnings, branching endings and rapid integration of art prefabs under a tight jam deadline.']
      ],
      links: [
        ['https://globalgamejam.org/games/2026/exit-code1yichangtuichu-0', ['Global Game Jam 页面', 'Global Game Jam page']]
      ]
    },
    {
      id: 'arc-forge', date: '2026.03 – 06', title: 'Forge', image: 'arc-forge', size: [1440, 810],
      meta: ['实体敲击节奏游戏，国青杯一等奖', 'Physical rhythm game, National Youth Cup 1st Prize'],
      caption: ['铁匠铺开场场景，高音与低音谱号拼出的 Forge 招牌', 'Blacksmith workshop title screen, with treble and bass clefs forming the Forge sign'],
      body: [
        ['四人合作的打铁节奏游戏，也是我第一次尝试把物理外设和音游结合起来。队友负责塑料锤上的颜色标记追踪与压力传感器，我负责五轨 JSON 谱面引擎、浏览器端可视化谱面编辑器，以及铁砧上的核心锻造表现。', 'A four-person blacksmithing rhythm game and my first attempt at pairing a physical input with a rhythm engine. Teammates built the camera tracking and pressure-sensor pad while I built the five-lane JSON chart engine, a browser chart editor and the forging visuals.'],
        ['最花心思的是不靠美术手做 BlendShape 的实时顶点形变：程序自动裁出任意武器网格的刃部，把归一化顶点投影到带倒角的立方体表面生成同拓扑钢坯，再随敲击准确率沿刃轴以滑窗 SmoothStep 渐进锻出剑形，配合局部受击发热与菲涅尔透明教练锤着色器。那次外设做得还很粗糙，但踩过的节奏手感、谱面工具和物理延迟坑，后来都直接用在了 Bop Shop 上。', 'The technical highlight was real-time vertex mesh morphing without authored blend shapes. Code isolates the blade of any target weapon, projects its normalized vertices onto a beveled cube surface to build a matching steel ingot, then sweeps vertices into the final blade along the axis as accuracy climbs, paired with a local hit-glow shader and a Fresnel ghost-hammer guide. The prototype hardware was rough, yet the lessons on chart tooling and input feel carried straight into Bop Shop.']
      ],
      links: []
    },
    {
      id: 'arc-unmoored', date: '2026.07 – 11', title: 'Unmoored', image: 'arc-unmoored', size: [1440, 810],
      meta: ['CiGA Game Jam 2026，48 小时与赛后打磨', 'CiGA Game Jam 2026, 48-hour build and post-jam polish'],
      caption: ['沉没废墟与水面反射开场画面', 'Opening frame over flooded ruins and water reflections'],
      body: [
        ['三人队四十八小时完成的双人合作爬塔游戏，核心绳索机制受《面包和年糕》启发：两只拴在一起的小动物轮流把自己固定在墙面或边缘当支点，让队友借绳子荡过缺口。', 'A three-person, 48-hour co-op climbing game inspired by Bread & Fred. Two tethered creatures take turns anchoring themselves to ledges and walls so their partner can swing across the gap.'],
        ['相比早期的 Jam 赶工，这次我从头搭了静态 EventBus 与 ScriptableObject 参数体系，写好九套独立机关组件和给关卡策划用的独立搭关规格书与绳长辅助工具，让三个人能并行装配关卡。赛后又陆续修掉了移动平台带人滑落、碎裂平台跨命残留计时器和重生缩放干扰物理等边界问题。', 'Compared with earlier jam rushes, I structured the codebase around a static EventBus and ScriptableObject tuning, built nine modular level contraptions and wrote a blockout spec with rope-span editor guides so our level designer could work independently. After the jam, I kept fixing real edge cases including moving-platform carry, stale timers on crumbling tiles across lives and respawn scale interference.']
      ],
      links: [
        ['https://www.bilibili.com/video/BV1GMNu64EKA/', ['B 站 PV', 'Bilibili PV']],
        ['https://github.com/LeslieTheMagicStone/unmoored', ['GitHub 仓库', 'GitHub repository']]
      ]
    }
  ]
};

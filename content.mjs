// Bilingual portfolio copy.
export const works = ['Bop Shop', 'Por Una Cabeza', 'Earlier Works'];
export const lobby = {
  roles: [
    ['独立开发，实体扫码枪节奏游戏', 'Solo, physical barcode scanner rhythm game'],
    ['程序与硬件改造，实体电话叙事游戏', 'Code &amp; hardware, physical telephone mystery']
  ],
  heading: ['早期作品与实验', 'Earlier Works &amp; Experiments'],
  intro: [
    '在两项展台主作之外，这里按时间收录了六项课设原型、混合现实实验与 Game Jam 作品。',
    'Alongside the two exhibition projects, six course prototypes, mixed reality experiments and Game Jam entries arranged chronologically.'
  ]
};
export const title = ['收银员正在打碟', 'Bop Shop'];
export const research = {
  subtitle: ['用真实超市扫码枪游玩的实体节奏游戏','A physical rhythm game played with a real supermarket barcode scanner'],
  artist: ['和田永与 ELECTRONICOS FANTASTICOS!', 'Ei Wada &amp; ELECTRONICOS FANTASTICOS!'],
  bio: ['第一次想拿扫码枪玩音乐，是看了和田永和他的艺术团体 ELECTRONICOS FANTASTICOS! 演奏条码琴。和田永是 1987 年出生的日本艺术家、音乐人。他把淘汰的家电改成乐器，光是显像管电视，就能拿来弹、拿来敲。','I first wanted to play music with a scanner after watching Ei Wada and his collective ELECTRONICOS FANTASTICOS! perform with the Barcoder. Born in 1987, the Japanese artist and musician turns discarded appliances into instruments. Old TV sets alone give him strings to strum and drums to beat.'],
  barcoder: ['条码琴','The Barcoder'],
  signal: ['他把超市扫码枪的扫描信号直接接到扬声器上。条纹的粗细和间距改变了信号的频率，听起来就有了高低音。手扫得多快、在哪儿停一拍，都能用来演奏旋律和节奏。','Wada routes the scan signal from a supermarket scanner straight to a speaker. The width and spacing of the bars change the signal frequency, so you hear different pitches. By varying the speed and rhythm of each pass, he plays melodies and beats.'],
  instruments: [['gamelan','Braun Tube Gamelan'],['telelele','Telelele'],['odaiko','CRT O-Daiko']],
  misuse: ['创造性误用','Creative Misuse'],
  principles: [
    [['反差感','Playful Contrast'],['在收银台听惯了那声「滴」，突然听见有人拿它演奏，光是这个反差就让人想笑。','You know that beep from the checkout line. Hearing someone play a tune with it catches you off guard and makes you smile.']],
    [['自带直觉','Built-in Affordance'],['换了个玩法，手上的动作还是熟悉的。拿到扫码枪，玩家就知道怎么握、往哪儿瞄。','The scanner has a new job, but the grip and the aim are familiar. Players know what to do as soon as they pick it up.']]
  ],
  calculator: ['计算器音乐','Calculator Music'],
  keypad: ['用 AR-7778 计算器弹歌也是一样。平时按来算账的数字键，各有各的音高，按顺序敲下去就能弹出一整段旋律。','The AR-7778 calculator works much the same way. Each number key has its own pitch, so the same keypad you use for sums can play a whole melody.']
};
export const design = {
  inspiration: 'https://www.youtube.com/watch?v=bOfpQt4KFCc',
  turn: ['在 Barcoders Jamming 里，扫过条纹，音乐就出来了。可我在超市结账，最忙的是「滴」之前那几下。于是到了 Bop Shop，转过纸箱、找到贴纸、扣下扳机，都要踩着拍子来。','In Barcoders Jamming, scanning stripes makes the music. In Bop Shop, the rhythm shifts to what your hands do before the beep: turning the box, finding the sticker, and pulling the trigger on beat.'],
  games: [
    {
      title:['节奏天国','Rhythm Heaven Fever'], credit:'Nintendo SPD / TNX, 2011',
      href:'https://www.nintendo.co.jp/wii/somj/games/game6.html', images:['3.jpg','4.jpg','5.jpg'],
      body:['我喜欢它用两个按键就能把一小段情景打得很准。我把两个动作分给两只手，左手转、右手扫。两次没过就能先跳过，到最后再补玩。','I borrowed the short vignettes, tight timing and two simple inputs, one for each hand. Spin with the left, scan with the right. You can skip a stage after two failed attempts and play it again at the finale.']
    },{
      title:['太鼓达人','Taiko no Tatsujin: Rhythm Festival'], credit:'Bandai Namco, 2022', images:['bop-ref-taiko'],
      body:['连击越长，观众跳得越起劲。我还让每次命中都添一位舞伴，重来时也不散场。第一次玩的人也能慢慢攒满一屋子观众。','Long streaks make the crowd dance harder. I also add a dancer for every hit and keep the crowd through retries, so a first-time player can fill the room too.']
    },{
      title:['Pikuniku','Pikuniku'], credit:'Sectordub / Devolver Digital, 2019',
      href:'https://pikuniku.net/presskit/sheet.php?p=pikuniku', images:['9.png'],
      body:['给简单的几何图形添上弹来弹去的手脚，箱子转得再快，也能一眼认出是哪一面。第一章里，小人还会咿咿呀呀地帮你数拍。','Simple shapes with springy limbs stay readable through a fast spin. The characters have their own little chirps, which also count out the beat in Chapter 1.']
    },{
      title:['蔚蓝','Celeste'], credit:'Maddy Makes Games, 2018', images:['bop-ref-celeste'],
      body:['跑出平台边缘还能起跳，提前按下的跳跃也算数。我给早扫和晚扫都留了余地，条码只扫到一截也尽量认出来。玩家跟着提示试几次，就能自己摸清节奏。','Celeste gives you coyote time and buffers early jumps. I widened the scan window and recovered partial codes, so players can learn the timing by trying it, without written instructions.']
    }
  ]
};
export const music = {
  lead: ['1974 年，超市收银台第一次扫出商品条码。店里看起来什么样、听起来什么样，我都从 70 年代找起。','The first supermarket barcode was scanned in 1974. That gave me a decade to draw on for both the look and the sound of the shop.'],
  tracks: [
    ['弹跳的合成贝斯与电钢','Bouncy synth bass and electric piano'],
    ['切分鼓点','Syncopated drums']
  ],
  pillars: [
    [['70 年代放克与比波普','70s Funk &amp; Bebop Energy'],['最早研究比波普时，我记下了 Bop 这个名字，也留下了它的摇摆感。即兴的部分后来写成了固定谱面。我从 Suno 生成的曲子里挑出 120 BPM 的 Electro-Funk 和 Nu-Disco，四四拍要清楚，高频还得留点空，让扫码的「滴」冒出来。','Early experiments with bebop gave the game its name and swing. I simplified the improvisation into preset charts and picked 120 BPM Electro-Funk and Nu-Disco tracks I generated in Suno, with a clear 4/4 pulse and room up top for the beep.']],
    [['两段式拟音与人声节拍','Two-Step Foley &amp; Chirps'],['《节奏天国》里，抛出去和接回来各有一声。我也把小人起跳和落袋拆开，扣下扳机听见它跳起来，隔一下才听见纸袋里一声「扑通」。算上报拍的哼唱，一共做了 29 条音效，听着也能跟上拍子。','Rhythm Heaven gives the throw and the catch separate sounds. Pull the trigger and you hear a character jump, then a soft thump as it lands in the bag. Across 29 custom effects, chirps call the beat and the two-part foley lets you follow it by ear.']]
  ]
};

export const intro = [
  ['左手转动蛋糕转盘上的纸箱，右手握着超市扫码枪。屏幕上亮起哪个图案，就把贴着它的那一面转到跟前，踩着拍子扣下扳机。', 'Spin the cardboard box on a cake turntable with your left hand. Hold a supermarket scanner in your right. Turn the matching sticker toward you and pull the trigger on the beat.'],
  ['轮到星星那一拍，右手得伸出去，扫旁边那只纸袋。选菜单、暂停、重来，也都用这把枪，全程不用碰键盘和鼠标。', 'When the star comes up, reach over and scan the paper bag. You can scan your way through the menus, pause and retry without ever touching a keyboard or mouse.']
];
export const loop = [
  [['看提示','Read the Cue'],['看箱子上方的图标，盯着彩色轮廓往箱子缩紧。','Check the shape icon above the box and watch the colored outline shrink onto the box.']],
  [['转箱踩拍扫','Spin &amp; Scan on Beat'],['左手把对应贴纸转到正前方，等轮廓线贴上箱子那一拍扣下扳机。','Turn the box until the right sticker faces you, then pull the trigger when the outline meets the box.']],
  [['攒起欢呼人群','Build the Crowd'],['每扫中一拍，小人跳进纸袋里，收银台后的观众也越聚越多。','Each hit sends a character into the paper bag and adds dancers to the crowd behind the counter.']]
];
export const levels = {
  intro: ['前五章够展台上的人玩完一轮，排队的人也不用等太久。还想挑战的话，第六到十章的返场里，拍子更密，箱子还会假转。','Chapters 1 to 5 give booth visitors a complete run without holding up the line. Chapters 6 to 10, the Encore, add faster patterns and fake box turns.'],
  shift: [
    [['找拍子','Find the Beat'],['先连扫九次圆形，等三角形出现再学转箱。','Nine circles give you time to find the beat before the triangle asks you to turn.']],
    [['跟住拍子','Hold the Beat'],['多了方块这一面，左手得提前动起来。','Square adds a third face. Start each turn a little earlier.']],
    [['箱子和纸袋','Two Boxes'],['箱子上只扫圆形，看到星星就伸手去扫纸袋。','Back to circles on the box. Reach across to the bag for the star.']],
    [['连扫两拍','Double Up'],['两层轮廓线相隔一拍收紧，在箱子和纸袋间连扫两次。','Two outlines close a beat apart for quick double scans on the box and bag.']],
    [['完整轮班','Full Shift'],['四面和纸袋都用上了。屏幕里的箱子开始提前转向下一面。','All four faces and the bag come into play. The box turns early to show what’s next.']]
  ],
  encore: [['再来一拍','One More Tap'],['来回切换','Back &amp; Forth'],['三三二拍','Three Three Two'],['换手接力','Changing Hands'],['终场返场','Last Call']],
  difficulty: [3,4,2,3,4,5,3.5,4,5,4],
  shapes: ['ct','cts','c*','ct*','ctso*'],
  flows: [
    [['提前转到圆形','Circle turns into view'],['跟着转到圆形','Turn to Circle'],['命中，建立信任','A hit builds trust']],
    [['提前转到圆形','Circle turns into view'],['下意识跟转','Turn by reflex'],['要扫方块，赶紧拧回','Square. Spin back']]
  ],
  trick: [
    ['有一次，提示还没出来，屏幕里的箱子就转错了面。我跟着转了过去，赶在拍子落下前又拧了回来。救回这一拍挺好玩，我就把这个 bug 留到了返场。','Once, a bug made the box turn to the wrong face before the cue. I followed it, then spun back just in time. Saving that beat felt so good I kept the trick for the Encore.'],
    ['用鼠标玩时，屏幕里的箱子归你转，骗不到你。手里有个真箱子，你就得自己拿主意，跟着转，还是等图标亮起来？','With a mouse you rotate the on-screen box yourself, so the trick only works with the scanner. With a real box under your hand, do you copy the turn or wait for the icon?']
  ],
  feints: [
    [['建立信任','Build trust'],['第 5 到 7 章有 5 次提前转箱，每次都和下一拍的图标一致。慢慢地，左手就敢跟着转了。','In Chapters 5 to 7, all five early turns match the next cue. You learn to move before the icon appears.']],
    [['打破习惯','Break the habit'],['第 8 到 10 章混入 9 次假转箱。跟错了，就得赶在拍子落下前转回来。','Chapters 8 to 10 slip in nine feints. Follow one and you have to spin back before the beat lands.']]
  ]
};
export const feel = [
  ['玩《蔚蓝》的时候，光是让 Madeline 跑来跑去我就很开心。加速、急停，落地那一下的动画和声音，哪怕拿掉目标，我也想再跳一次。','Sometimes I play Celeste just to run back and forth as Madeline. The way she accelerates, stops short and lands makes me want to jump again, even with nowhere to go.'],
  ['我想把这种手感留在两拍之间。右手扣扳机只用一瞬，左手却能顺着转盘的惯性，把下一面带到跟前。要是瞄偏一点就得按停箱子重扫，这点流动性就没了。','I wanted that feeling between beats. A squeeze takes an instant, but my left hand can ride the momentum of the turntable right into the next scan. If I have to stop the box and aim twice, that flow disappears.']
];
export const timeline = [
  ['Sep', [
    ['12','proto-piano',['V1 条码钢琴','V1 Barcode Piano'],
      ['抽爵士大师卡，扫一排条码琴键弹和弦。光是教和弦就花了好久，换鼠标划过琴键，居然也一样好玩。','You drew jazz chord cards and scanned a flat barcode keyboard. The chords took ages to teach, and a mouse was just as much fun.']],
    ['22','proto-midnight',['V2 午夜补给站','V2 Midnight Shop'],
      ['扫小、中、大三种商品，分别添上一拍、两拍、四拍。试玩时我写好一段节奏让大家跟着扫，反倒比现场即兴更受欢迎。','Scanning small, medium or large items added one, two or four beats. In playtests people preferred following a chart I wrote to improvising their own.']]
  ]],
  ['Nov', [
    ['02','bop-iter-box',['转向纸箱','Box Pivot'],
      ['我把平铺的卡片贴到纸箱四面。要踩准下一拍，得先伸手把箱子转过来。第一版转箱玩法就这么跑通了。','I moved the flat cards onto four sides of a box. Turning it in time for the next scan gave me the first playable box loop.']],
    ['21','bop-iter-retry',['首轮试玩与重来流程','First Playtest &amp; Retry Flow'],
      ['调了扫码枪的曝光，让箱子转着也能读。第一次试玩，重来还得放下枪去摸鼠标，等 6 秒又嫌久，过关却来不及喘气。我把等待缩到 3 秒，加了暂停。','I tuned the exposure to read a spinning box. Players had to reach for a mouse to retry. Six seconds felt too long to wait, yet clears felt rushed. I cut the wait to three seconds and added a pause.']],
    ['23','bop-iter-campus',['校园试玩','Campus Playtest'],
      ['来学校试玩的客人卡在了第一章。箱子转得太勤，枪又容易漏扫。我让前面大部分拍子都落在同一面，也把命中反馈调得更紧。','Visitors on campus struggled with frequent turns and missed scans in Chapter 1. I kept most of the cues on one face and tightened the hit feedback.']],
    ['29','bop-iter-menu',['全程扫码菜单','Hands-Off Menu Input'],
      ['菜单也全改成扫码。起初照着手柄做了方向键，没人记得哪个图案代表「下」。主菜单才四项，干脆把贴纸图标直接放在选项旁。','I moved every menu onto the scanner. Nobody remembered which shape meant “down” on my makeshift D-pad, so I put a sticker icon beside each option.']],
    ['30','bop-iter-70s',['70 年代视觉定调','70s Visual Direction'],
      ['把店铺搬回 70 年代，用暖红色和 Blippo 字体做招牌，画了结账流程的分镜，也出了第二版贴纸。','Warm reds and Blippo lettering turned the prototype into a 1970s grocery store. I drew checkout storyboards and made the V2 stickers.']]
  ]],
  ['Dec', [
    ['01','bop-iter-cube',['分体条码方块试错','Split-Code Cube Trial'],
      ['我把条码拆成两半，试着让玩家拧动上下两块，把条纹对齐再扫。做出来的方块太重，连着转几拍就吃力，只好作罢。','I split each barcode across a two-part cube. You twisted the halves to line up the bars before scanning. The cube was too heavy to turn on beat, so I cut it.']],
    ['05','bop-iter-mascot',['吉祥物与纸箱角色','Mascot &amp; Box Cast'],
      ['原想让店长出场教大家玩。他一露面有点吓人，讲完规则又耽误开局。我把他那双橡皮管似的胳膊和腿留给了箱子四面的小人。','I tried a store manager who explained the rules. He felt uncanny and slowed down the start. His rubbery limbs lived on in the characters on the four box faces.']],
    ['13','bop-iter-clicker',['印稿套件与青轴按压器','Print Kit &amp; Merch'],
      ['条纹拉高，横着重复五遍，瞄偏一点也能扫。这天还做完了箱体的白墨水晶贴，设计了一个装青轴的 3D 打印扫码枪按压器。','I stretched the bars taller and repeated them five times to give your aim some leeway. I finished the UV box transfers and designed a 3D-printed scanner clicker with a blue switch.']],
    ['16','bop-iter-juice',['判定、动效与重来宽容','Timing, Juice &amp; Retry Relief'],
      ['早一点、晚一点都能拿 Good，目标条上添了火焰。谱面里 7 处连续翻两面全删了。重来时观众留下，没过两次可以先跳过，到最后再补玩。','I added early and late Good windows and flames on the goal bar, then cut all seven double flips. Dancers stayed for retries. After two failed attempts you could skip a stage and replay it at the finale.']],
    ['17','bop-iter-load',['降低视觉负担','Reducing Cognitive Load'],
      ['速度一快，眼睛不知道该盯倒数的三个点还是箱子。我把倒数收成一圈缩紧的轮廓，加上人声报拍，也让程序试着认出只扫到一截的条码。','At speed, players had to choose between watching three countdown dots and the box. I replaced the dots with one shrinking outline, added wordless chirps and began recovering partial scans.']],
    ['19','bop-iter-turntable',['展台现场热修','Live Exhibition Hotfixes'],
      ['纸箱搁在桌上，大家都不敢动。我当场下单了蛋糕转盘。又把屏幕上的条码换成指向桌面的箭头，快拍提示改成蓝色，返场加了假转箱。','Visitors hesitated to spin a bare box, so I ordered a cake turntable at the booth. I replaced on-screen codes with arrows pointing to the table, turned fast cues blue and added feints to the Encore.']],
    ['22',null,['漏扫回放与手感分离','Booth-Data Replay &amp; Feel'],
      ['展台留下的 2,196 张漏扫图里，我标出了能看清的 172 张，找回 163 张（94.8%），没有认错贴纸。判分按漏扫那一刻算，命中反馈单独调到稳定的节奏。','Of 2,196 booth misses, I could label 172 by sight. The decoder recovered 163 of those (94.8%) with zero mix-ups. I scored the original beat and timed the hit feedback separately to keep it steady.']]
  ]]
];
export const display = {
  shots: [
    ['展台上的玩家和纸袋','A player at the counter with the paper bag'],
    ['转箱找条码','Turning the box to find a barcode'],
    ['展台试玩现场','Visitors trying the game'],
    ['收银台和选曲界面','The checkout setup and chapter selection'],
    ['扫码动作和游戏画面对照','A live scan alongside the game'],
    ['扫码枪和贴好条码的纸箱','The scanner and the labelled box']
  ],
  awards: [
    ['第十一届中国大学生游戏设计大赛（金辰奖）实物类铜奖','Bronze Award, 11th China Collegiate Game Design Competition (Physical Game Track)'],
    ['参展星图游戏嘉年华','Exhibited at StarMap Game Carnival']
  ],
  scope: ['游戏设计、Unity 程序开发、扫码枪串口残码识别、纸箱与贴纸印稿套件及 70 年代视觉方向。','Game design, Unity programming, scanner serial decoding, printable box &amp; sticker kit, and 70s visual direction.']
};
export const hardware = [
  [['光学传感器','Optical Sensor'],['漏扫时传回一帧原图，让游戏从局部条纹认出贴纸。','A missed scan sends a raw camera frame so the game can decode a partial barcode.']],
  [['扳机与漏扫反馈','Trigger &amp; Fast Miss'],['把超时从 3 秒缩到 100 毫秒，打开漏扫通知。没扫中也能在这一拍得到回应。','I cut the timeout from 3 seconds to 100 ms and enabled miss signals so even a missed pull gets a response on beat.']],
  [['扫码枪蜂鸣器','Scanner Buzzer'],['关掉开机声，扫码的「滴」也交给游戏播放，跟着音乐走。','I silenced the startup chime and let the game play the beep in time with the music.']],
  [['USB 串口模式','USB Serial Mode'],['从模拟键盘切到 USB 串口，游戏就能给枪发指令，也能收图。','Switching from keyboard mode to USB serial lets the game send commands and receive camera frames.']]
];
export const evolution = {
  stages: [
    {file: 'evo-v1', step: 'V1', title: ['单图形加短条码', 'Plain shape + short barcode'], body: ['一开始用的是标准短条码。枪凑近一点，或是箱子一斜，就容易漏读。', 'Started with a standard short barcode. Move close or tilt the box and it was easy to miss.']},
    {file: 'evo-v2', step: 'V2', title: ['一半图标，一半条码', 'Half icon, half barcode'], body: ['试过几轮配色和排版，选了左图标、右长条的版本，像张 70 年代的杂货贴。', 'After testing layouts and colours, I put the icon on the left and tall bars on the right like a ’70s grocery label.']},
    {file: 'evo-v3', step: 'V3', title: ['给图形加上表情', 'Adding character faces'], body: ['点上眼睛，几何图形就成了住在箱子里的小人，纸箱也从道具变成了角色。', 'A pair of eyes turned each geometric shape into a character living on the box.']},
    {final: true, step: 'FINAL', title: ['六款加高重复条纹', 'Six tall repeated-bar stickers'], body: ['条纹拉高，横向重复五遍。转箱时只要抓到其中一段，就有机会认出贴纸。', 'I stretched the bars taller and repeated them five times so even a glimpse could be enough to identify the sticker.']}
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
    ['print/labels-a4.pdf', ['六款贴纸 A4 彩印稿', 'A4 colour sheet for six stickers'], 'labels-a4.pdf'],
    ['print/white-transfer-a4.pdf', ['箱体白墨水晶贴 A4 专色稿', 'A4 white-ink UV transfers'], 'white-transfer-a4.pdf']
  ],
  caption: ['A4 白墨专色转印原稿（三箱份，深底仅作网页预览）', 'A4 white-ink UV transfer sheet (three boxes, dark ground for screen preview)']
};
export const scanNotes = [
  {title:['只拍到一角，能认出来吗？','How much of a code is enough?'],body:[
    ['要把整条码收进镜头，右手得往后撤很远，箱子一转还是容易漏读。只要能分清这六张贴纸，能不能看一小段就认出来？','I had to pull my hand way back to fit the whole barcode in view. Even then, a turn could cut off one end. With just six stickers to tell apart, could I get by with a fragment?'],
    ['我给每张贴纸设计了不同的条纹。枪读不出编号时，电脑就从 160 × 120 的灰度图里找出几行条纹，比对每一根的宽窄。','I gave each sticker a distinct pattern. When the scanner returns no number, the computer compares bar widths along several lines of the 160 × 120 grayscale frame.']
  ]},
  {title:['把漏扫留下来','Replaying missed scans'],body:[
    ['三天展览存下 2,196 张漏扫图。我挑出能凭外形认出的 172 张，逐张标好答案。斜着拍，条纹会近宽远窄。我顺着倾角找条纹，校正透视和明暗，再用整张图复核。这 172 张里，最后找回了 163 张。','I saved 2,196 misses over three days and labelled the 172 stickers I could identify by sight. At an angle, the near bars looked wider. I followed the tilt, corrected for perspective and light, then checked the match against the full frame. That recovered 163 of the 172 labelled misses.']
  ]},
  {title:['判分和反馈分开调','Scoring and feedback'],body:[
    ['图难认，不能算玩家慢了。我在枪报漏读时记下音乐的位置，等认出贴纸再按那个时间判分。读得快的那几枪稍等一下，让小人每次都在扣扳机后差不多同一刻跳起。','A difficult image shouldn’t cost you a beat. I score against the song position saved when the scanner reported the miss. I hold faster reads back a little so the jump and its sound follow each trigger pull by a consistent interval.']
  ]}
];
export const replay = {
  caption: ['同一批 92,400 张模拟压力图的读对率', 'Correct reads on the same 92,400 simulated stress frames'],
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
  design: ['灵感与参考','Inspiration &amp; References'],
  sound: ['声音与配乐','Music &amp; Sound'],
  references: ['视觉参考','Visual References'],
  story: ['机制与玩法','Mechanics'],
  scanner: ['硬件重配与残码识别','Hardware &amp; Partial Decoding'],
  levels: ['关卡与欺骗','Levels &amp; Deception'],
  iteration: ['迭代与测试','Iteration &amp; Playtest'],
  stickers: ['贴纸与纸箱','Stickers &amp; Box'],
  display: ['展台呈现','Final Display']
};
export const visualIntro = ['玉米片盒上的大字、唱片店纸袋上的条纹、爵士乐海报和印花布里的色块，都能用在这家 70 年代的杂货店里。把唱片的纹路拉直，就成了箱子上的条码。','I borrowed bold type from cereal boxes, stripes from a record shop bag and blocks of colour from posters and textiles for my 1970s shop. Straighten out the grooves of a record and you have the bars on a sticker.'];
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
  {size:[1120,1560],files:['46.webp'], label:["Sainsbury’s","Sainsbury’s"], desc:['玉米片包装','Cornflakes packaging'],href:'https://www.londonmuseum.org.uk/blog/sainsburys-food-packaging-history-own-label/'},
  {size:[1024,1018],files:['58.jpg'], label:['唱片店纸袋','Slough Record Centre'], desc:['音符和竖条纹','Notes and stripes'],href:'https://flashbak.com/british-record-store-bags-1960-1990-35773/'},
  {size:[1825,2560],files:['63.webp'], label:['蒙特勒爵士音乐节','Montreux Jazz Festival'], desc:['1978 年海报','1978 poster'],href:'https://www.montreuxjazzfestival.com/en/posters/'},
  {size:[550,550],files:['73.jpg'], label:['Verner Panton','Verner Panton'], desc:['Puzzle I 印花布','Puzzle I textile'],href:'https://www.classic-modern.co.uk/vintage-midcentury-modern-textiles/danish-art-textile-verner-panton-puzzle-I-design-1970s'}
];

export const puc = {
  title: ['一步之遥', 'Por Una Cabeza'],
  eyebrow: ['合作项目，程序与硬件改造', 'Team project, code and hardware'],
  intro: [
    ['桌边放着一台改装过的老式按键电话。屏幕里的报社办公室来电时，真机上的红灯跟着铃声一起闪。摘起听筒贴到耳边，能听见来自布宜诺斯艾利斯深夜的匿名电话，再按桌上便签拨出号码，进语音信箱翻线索。', 'A modified push-button telephone sits beside the screen. When a call arrives in the newsroom, the red lamp on the casing flashes with the ring. Lift the handset and an anonymous voice speaks from late-night Buenos Aires. Dial the numbers from desk notes to unlock the voicemail archive and piece the case together.'],
    ['这是一款五人合作的实体外设叙事解谜游戏，先后在 ChinaJoy 2026、北京机核 BOOOM 和上海漕河泾展出。我在课程原型后期作为程序加入团队，接手日常玩法更新后，把重心放在了展会稳定性和电话机硬件的彻底重写上。', 'Por Una Cabeza is a five-person physical-controller mystery shown at ChinaJoy 2026, Gcores BOOOM in Beijing and Caohejing in Shanghai. I joined as a programmer late in the course prototype, took over ongoing gameplay updates, and then focused on making the build and hardware survive multi-day exhibitions.']
  ],
  posters: [
    ['puc-poster-main', ['展台主视觉海报，由团队美术洪烨设计', 'Exhibition poster, designed by teammate Hong Ye']],
    ['puc-booth', ['北京机核 BOOOM 展台上的电话机与开场界面', 'The telephone and opening screen at Gcores BOOOM in Beijing']]
  ],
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
      ]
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
  years: '2024 – 2026',
  items: [
    {
      id: 'arc-rising-ground', date: '2024/03', title: 'Rising Ground',
      meta: ['独立开发，物理破坏地形游戏', 'Solo, physics terrain-destruction game'],
      award: null,
      hook: ['上千块体素方块拼成浮岛，两种炸弹既能炸塌地形也能掀飞角色；重点做了抛物线落点预览、爆炸击退与坑内镜头遮挡处理。', 'An island of over a thousand destructible cubes with two bomb types for blasting terrain and knocking enemies back, with throw-arc preview and crater camera occlusion.'],
      shots: [
        ['arc-rising-ground',1256,706,'投掷轨迹与道具','Bomb arc and pickups'],
        ['arc-rg-02',1256,706,'整岛方块塌陷破碎','Full voxel island collapse'],
        ['arc-rg-03',1256,706,'红面上升与爆破','Rising hazard plane and blast']
      ],
      links: [
        ['https://www.bilibili.com/video/BV1458ce7EHh', ['B 站演示', 'Bilibili demo']],
        ['https://github.com/LeslieTheMagicStone/rising-ground', ['GitHub 仓库', 'GitHub repository']]
      ]
    },
    {
      id: 'arc-mana-mingle', date: '2024/06', title: 'Mana Mingle',
      meta: ['合作项目（主程），多人联机法术对战', 'Team (Lead Programmer), multiplayer spell-duel'],
      award: null,
      hook: ['在庭院里拾取漂浮法术卡、消耗法力施放弹道技能并在沙尘缩圈中对抗。用 ScriptableObject 拆解法术、弹道与伤害，并基于 Unity Netcode 实现联机。', 'Pick up floating spell cards in a sunlit courtyard and duel across an expanding dust storm. Modular ScriptableObject spell, projectile and damage architecture on Unity Netcode.'],
      shots: [
        ['arc-mana-mingle',960,540,'亭中拾取法术卡','Collecting a floating spell card'],
        ['arc-mm-02',960,540,'庭院沙尘缩圈','Approaching dust storm in the courtyard'],
        ['arc-mm-03',960,540,'俯瞰城镇广场','Overlooking the courtyard plaza']
      ],
      links: [
        ['https://www.bilibili.com/video/BV16t8ceBEbo', ['B 站演示', 'Bilibili demo']],
        ['https://github.com/LeslieTheMagicStone/mana-mingle', ['GitHub 仓库', 'GitHub repository']]
      ]
    },
    {
      id: 'arc-env-secrets', date: '2025/12', title: 'Env Secrets',
      meta: ['合作项目（程序），HoloLens 混合现实体验', 'Team (Programmer), HoloLens mixed-reality experience'],
      award: ['国青杯三等奖', 'National Youth Cup 3rd Prize'],
      hook: ['戴上 HoloLens 看向实体亚克力展柜标签，Vuforia 将浑水与污染物水母叠进盒中；用 MRTK 手部追踪挥出虚拟钓竿，每钓起一只水母就弹出标本卡并让海水变清。', 'Vuforia anchors murky water and pollutant jellyfish inside a physical acrylic case on HoloLens; an MRTK hand-tracked fishing rod pulls specimen cards and clears the water.'],
      shots: [
        ['arc-env-secrets',1440,810,'HoloLens 展柜视角与重金属水母标本卡','HoloLens vitrine view and Heavy Metals specimen card']
      ],
      links: [
        ['https://www.bilibili.com/video/BV1DkNN62EUF', ['B 站演示', 'Bilibili demo']]
      ]
    },
    {
      id: 'arc-exit-code', date: '2026/01', title: 'Exit Code: 1',
      meta: ['合作项目（主程），复古桌面潜入解谜', 'Team (Lead Programmer), retro desktop stealth puzzle'],
      award: null,
      hook: ['表面在电诈园区装作客服聊天，暗地里切面具入侵系统，同时盯紧角落的监工雷达。实现了可拖动多窗口复古桌面、雷达巡逻监测与多结局分支。', 'Pose as support staff while sneaking into the system between chats as a patrol radar sweeps closer. Built the draggable retro desktop windows, radar detection and branching endings.'],
      shots: [
        ['arc-exit-code-cover',1120,630,'封面界面','Cover'],
        ['arc-exit-code',1120,630,'多窗口对话与监工雷达','Chat windows and patrol radar'],
        ['arc-ec-02',1107,623,'入侵模式','Intrusion mode']
      ],
      links: [
        ['https://globalgamejam.org/games/2026/exit-code1yichangtuichu-0', ['Global Game Jam 页面', 'Global Game Jam page']]
      ]
    },
    {
      id: 'arc-forge', date: '2026/03 – 06', title: 'Forge',
      meta: ['合作项目（主程），实体敲击节奏游戏', 'Team (Lead Programmer), physical hammering rhythm game'],
      award: ['国青杯一等奖', 'National Youth Cup 1st Prize'],
      hook: ['挥动传感器锤跟着节拍把钢坯锻造成剑。从成品剑刃网格反推钢坯并建立顶点一一对应，踩拍越准形变越完整；配套做了五轨谱面引擎与网页谱面编辑器。', 'Hammer a steel billet into a sword in time with the music using a tracked hammer and pressure pad. Reverse-mapped blade vertices onto the billet for live hit-driven morphing, plus a five-lane engine and web chart editor.'],
      shots: [
        ['arc-forge',1440,810,'铁匠铺招牌封面','Smithy cover'],
        ['arc-forge-02',1280,720,'铁砧敲击与火花判定','Anvil strike and sparks'],
        ['arc-forge-03',1280,720,'铁匠铺工作间','Blacksmith workshop'],
        ['arc-forge-04',1280,720,'锻成的剑刃','Completed glowing blade']
      ],
      links: []
    },
    {
      id: 'arc-unmoored', date: '2026/07 – 11', title: 'Unmoored',
      meta: ['合作项目（程序），双人连绳协作平台', 'Team (Programmer), tethered co-op platformer'],
      award: null,
      hook: ['两只拴在同一根绳上的小动物交替抓墙充当支点，趁涨潮前借力摆荡向上。基于 EventBus 解耦了九套物理机关，并为关卡策划做了绳长标尺工具。', 'Two tethered creatures take turns anchoring to walls so the other can swing above the rising tide. Built nine EventBus-decoupled physical obstacles and a rope-length guide tool.'],
      shots: [
        ['arc-unmoored',1440,810,'开场封面','Cover'],
        ['arc-unmoored-02',1280,720,'双人摆荡','Tethered swing'],
        ['arc-unmoored-03',1280,720,'涨潮时的支点','Anchor above the tide']
      ],
      links: [
        ['https://www.bilibili.com/video/BV1GMNu64EKA/', ['B 站 PV', 'Bilibili PV']],
        ['https://github.com/LeslieTheMagicStone/unmoored', ['GitHub 仓库', 'GitHub repository']]
      ]
    }
  ]
};

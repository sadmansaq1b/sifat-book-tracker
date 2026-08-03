import { useState, useMemo } from "react";

const FontLink = () => (
  <style>{`@import url('https://fonts.googleapis.com/css2?family=Literata:ital,wght@0,300;0,400;0,600;1,300;1,400&family=IBM+Plex+Mono:wght@400;500&family=Epilogue:wght@300;400;500;700;900&display=swap');`}</style>
);

const GlobalStyle = () => (
  <style>{`
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --bg:#0f0f11;--bg2:#161619;--bg3:#1e1e23;--bg4:#252529;
      --border:#28282e;--border2:#333338;
      --text:#e8e4dc;--muted:#6e6a64;--faint:#3a3836;
      --gold:#c9913a;--gold2:#e8c47a;--gold-bg:#1e1500;
      --font-display:'Epilogue',sans-serif;
      --font-body:'Literata',serif;
      --font-mono:'IBM Plex Mono',monospace;
      --radius:6px;
    }
    body{background:var(--bg);color:var(--text);font-family:var(--font-display);font-size:14px;line-height:1.65;}
    button{cursor:pointer;font-family:var(--font-display);}
    input,select{font-family:var(--font-display);}
    ::-webkit-scrollbar{width:5px;height:5px;}
    ::-webkit-scrollbar-track{background:var(--bg);}
    ::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:3px;}
    .fade-in{animation:fadeIn 0.18s ease;}
    @keyframes fadeIn{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}
  `}</style>
);

const ALL_BOOKS = [
  // ── READING NOW ──
  {id:1,name:"Read Tafseer Daily",author:"",desc:"Daily readings or interpretations of the Quran for spiritual reflection.",tags:["deen"],status:"reading",priority:"top"},
  {id:2,name:"Jannati Narider — পর্ব ১",author:"",desc:"Afterlife 'ilm — who loves the maidens of Jannah and what they stand for.",tags:["deen"],status:"reading",priority:"top",note:"In progress"},
  {id:3,name:"Feel Good Productivity",author:"Ali Abdaal",desc:"Achieving productivity in a sustainable, enjoyable way — energy, motivation, fun.",tags:["mindset","productivity"],status:"reading",priority:"top"},
  {id:4,name:"Ek Nojore Quran",author:"",desc:"A bird's-eye view of the Quran — thematic overview and structure.",tags:["deen"],status:"reading",priority:"top"},
  // ── CLASSICAL SCHOLARS ──
  {id:5,name:"Captured Thoughts (Sayd al-Khatir)",author:"Ibn al-Jawzi",desc:"Feels like reading the private thoughts of a man who understood life, people, time, ambition, worship, and the traps of the nafs. It teaches you how to think.",tags:["deen","classical","psychology"],status:"want",priority:"top"},
  {id:6,name:"Al-Fawa'id",author:"Ibn al-Qayyim",desc:"Concentrated wisdom. The heart, sin, dunya, regret, worship and discipline. Some pages will make you put the book down and just sit there.",tags:["deen","classical","soul"],status:"want",priority:"top"},
  {id:7,name:"Jami' al-Ulum wal-Hikam",author:"Ibn Rajab al-Hanbali",desc:"Teaches the foundations — intentions, halal and haram, the heart, character, worship. How a Muslim is supposed to actually live.",tags:["deen","classical"],status:"want",priority:"top"},
  {id:8,name:"Men Around the Messenger",author:"Khalid Muhammad Khalid",desc:"Real men to study — courage, sacrifice, brotherhood, loyalty and leadership. A Muslim man needs role models. This book gives you them.",tags:["deen","biography","seerah"],status:"want",priority:"top"},
  {id:9,name:"The Disease and the Cure (Al-Jawab Al-Kafi)",author:"Ibn al-Qayyim",desc:"Exposes what is inside you — sins, desires, the heart, repentance, and why a man keeps returning to what destroys him.",tags:["deen","classical","soul","psychology"],status:"want",priority:"top"},
  {id:10,name:"Relief from the Traps of Satan (Ighathat al-Lahfan)",author:"Ibn al-Qayyim",desc:"Categorizes the heart into three types and exhaustively details every psychological and spiritual trap Shaytan uses.",tags:["deen","classical","psychology"],status:"want",priority:"top"},
  {id:11,name:"Ranks of the Divine Seekers (Madarij al-Salikin)",author:"Ibn al-Qayyim",desc:"Magnum opus on the spiritual journey to Allah — stations of the believer, filtered through strict orthodox theology.",tags:["deen","classical","soul"],status:"want",priority:"high"},
  {id:12,name:"Masalih al-Abdan wa al-Anfus",author:"Abu Zayd al-Balkhi",desc:"9th-century Islamic psychology — diagnosing anxiety, phobias, depression with cognitive techniques centuries before the West.",tags:["deen","classical","psychology","islamic-psychology"],status:"want",priority:"high"},
  // ── BANGLA DEEN BOOKS ──
  {id:13,name:"উসুলুদ দাওয়াহ — ভলি: ১",author:"ওমর বিন জাবির",desc:"Principles of da'wah — foundational Islamic knowledge for calling to the path.",tags:["deen","bangla"],status:"want",priority:"top",note:"৭০০ টাকা"},
  {id:14,name:"কারা জান্নাতী কুমারীদের ভালোবাসে — পর্ব ১",author:"",desc:"Continuation of the afterlife knowledge series — what the men of Jannah look like.",tags:["deen","bangla"],status:"want",priority:"high"},
  {id:15,name:"অবক্ষয়কাল",author:"আসিফ আদনান",desc:"An analysis of moral and civilizational decline in the Muslim world — sharp and urgent.",tags:["deen","bangla","society"],status:"want",priority:"high"},
  {id:16,name:"ব্যাংক",author:"আসিফ আদনান",desc:"Islamic perspective on the banking system — riba, interest, and what the Muslim entrepreneur must know.",tags:["deen","bangla","finance","islamic-economy"],status:"want",priority:"high"},
  {id:17,name:"শিকড়ের সন্ধানে",author:"হামিদা মুবাশ্বেরা",desc:"In search of roots — identity, Islam, and belonging in the modern Bengali context.",tags:["deen","bangla","identity"],status:"want",priority:"high",note:"৩০১ টাকা"},
  {id:18,name:"ইসলামি রাষ্ট্রব্যবস্থার মূলনীতি",author:"শায়খ আব্দুল হাকিম হক্কানি",desc:"Principles of the Islamic state system — governance, fiqh, and political thought.",tags:["deen","bangla","governance"],status:"want",priority:"high",note:"২৮৫ টাকা"},
  {id:19,name:"ইসলামী অর্থব্যবস্থার মূলনীতি",author:"মুহাম্মদ আবদুস সালাম",desc:"Foundations of Islamic economics — halal income, trade ethics, financial systems.",tags:["deen","bangla","finance","islamic-economy"],status:"want",priority:"high",note:"২০০ টাকা"},
  {id:20,name:"ফেরা",author:"সিহিন্তা শরীফা",desc:"Return — a narrative on coming back to the deen, identity, and self.",tags:["deen","bangla","soul"],status:"want",priority:"medium"},
  {id:21,name:"আত্মপরিচয়ের সংকট",author:"ইফতেখার সিফাত",desc:"The identity crisis — who are we as Bengali Muslims in the modern world?",tags:["deen","bangla","identity","society"],status:"want",priority:"medium"},
  {id:22,name:"কষ্টিপাথর",author:"শামসুল আরেফীন শক্তি",desc:"Testing stone — a literary and intellectual reflection on faith and trial.",tags:["deen","bangla","soul"],status:"want",priority:"medium"},
  {id:23,name:"মানসাঙ্ক",author:"শামসুল আরেফীন শক্তি",desc:"Mental accounting — a philosophical exploration of the Muslim mind.",tags:["deen","bangla","soul"],status:"want",priority:"medium"},
  {id:24,name:"ইসলামে দাস-দাসী ব্যবস্থা",author:"শামসুল আরেফীন শক্তি",desc:"A scholarly examination of slavery in Islam — historical, legal, and ethical dimensions.",tags:["deen","bangla","history"],status:"want",priority:"medium"},
  // ── DEEN — ENGLISH ──
  {id:25,name:"The Power of Dua",author:"Aliyah Umm Raiyaan",desc:"Practical guide to the etiquette and power of supplication.",tags:["deen","soul"],status:"want",priority:"top"},
  {id:26,name:"Evil Eye, Jinn Possession, and Mental Health Issues: An Islamic Perspective",author:"",desc:"Bridging ruqyah and psychology — a serious look at spiritual ailments.",tags:["deen","psychology","islamic-psychology"],status:"want",priority:"medium"},
  {id:27,name:"Foundations of Islamic Psychology",author:"",desc:"From classical scholars to contemporary thinkers — the full arc of Islamic psychological thought.",tags:["deen","psychology","islamic-psychology"],status:"want",priority:"high"},
  {id:28,name:"Advancing Islamic Psychology Education",author:"",desc:"Knowledge integration, model, and application — building the field forward.",tags:["deen","psychology","islamic-psychology"],status:"want",priority:"medium"},
  {id:29,name:"Depression & Anxiety: The Causes & Treatment According to the Quran",author:"",desc:"Quranic remedies and spiritual framework for mental health crises.",tags:["deen","psychology","soul"],status:"want",priority:"medium"},
  {id:30,name:"The Barakah Effect",author:"",desc:"How barakah works in real life — relationships, money, time, and business.",tags:["deen","soul","business"],status:"want",priority:"medium"},
  // ── DEEN — SEERAH & HISTORY ──
  {id:31,name:"Ar-Raheeq al-Makhtum (The Sealed Nectar)",author:"Allama Saffiur Rahman Mubarakpuri",desc:"The most celebrated Seerah — complete biography of the Prophet ﷺ.",tags:["deen","seerah","history"],status:"want",priority:"top"},
  {id:32,name:"Nabider Kahini (2 vols.)",author:"Muhammad Asadullah al-Ghalib",desc:"Stories of the Prophets — comprehensive Islamic history of the messengers.",tags:["deen","history","bangla"],status:"want",priority:"high"},
  {id:33,name:"Amar Nabi Muhammad ﷺ",author:"Zakariya Masud",desc:"Seerah — the life of the Prophet ﷺ in Bengali.",tags:["deen","seerah","bangla"],status:"want",priority:"high"},
  {id:34,name:"Yemon Chilen Tini ﷺ (2 vols.)",author:"Muhammad Saleh al-Munajjid",desc:"The character, habits, and personality of the Prophet ﷺ.",tags:["deen","seerah"],status:"want",priority:"high"},
  {id:35,name:"Char Khalifa: Jibon, Shashan o Juddho",author:"Dr. Sayyid Waqil",desc:"Lives, governance, and battles of the four Rightly Guided Caliphs.",tags:["deen","history","bangla"],status:"want",priority:"high"},
  {id:36,name:"Lost Islamic History",author:"Firas Alkhateeb",desc:"Recovering the civilizational history of Muslims that has been forgotten or erased.",tags:["deen","history"],status:"want",priority:"medium"},
  // ── BANGLA BUSINESS ──
  {id:37,name:"সম্পদ গড়ার কৌশল",author:"",desc:"Strategies for wealth building — Islamic-compatible personal finance and asset growth.",tags:["bangla","business","finance"],status:"want",priority:"high",note:"সন্দীপন প্রকাশন"},
  {id:38,name:"বিলিয়ন ডলার মুসলিম",author:"",desc:"Muslim entrepreneurs who built billion-dollar enterprises — case studies and mindset.",tags:["bangla","business","biography","deen"],status:"want",priority:"high",note:"সমকালীন প্রকাশনী"},
  {id:39,name:"সচ্ছল হও অক্ষম থেকো না",author:"ইসলাম জামাল",desc:"Be financially sound, not financially disabled — practical Islamic financial wisdom.",tags:["bangla","business","finance","deen"],status:"want",priority:"high"},
  // ── MINDSET ──
  {id:40,name:"Atomic Habits",author:"James Clear",desc:"Habit-building mastery — essential for discipline, consistency, and rewiring defaults.",tags:["mindset","productivity"],status:"want",priority:"top"},
  {id:41,name:"Mindset",author:"Carol Dweck",desc:"Transforms fixed mindset into growth-focused thinking — core for risk-taking and learning.",tags:["mindset"],status:"want",priority:"top"},
  {id:42,name:"Thinking, Fast and Slow",author:"Daniel Kahneman",desc:"Master cognitive biases and decision-making for long-term thinking.",tags:["mindset","psychology"],status:"want",priority:"top"},
  {id:43,name:"Antifragile",author:"Nassim Nicholas Taleb",desc:"Build psychological toughness — learn to benefit from stress, risk, and chaos.",tags:["mindset","philosophy"],status:"want",priority:"top"},
  {id:44,name:"Essentialism",author:"Greg McKeown",desc:"Ruthless prioritization — avoid burnout chasing too many things.",tags:["mindset","productivity"],status:"want",priority:"top"},
  {id:45,name:"No Excuses",author:"Brian Tracy",desc:"Self-discipline and personal accountability — the foundation of all success.",tags:["mindset"],status:"want",priority:"top"},
  {id:46,name:"The Magic of Thinking Big",author:"David Schwartz",desc:"Expand your vision — think bigger than your current situation.",tags:["mindset"],status:"want",priority:"top"},
  {id:47,name:"Principles",author:"Ray Dalio",desc:"Timeless wisdom on systems thinking, decision-making, and life/business rules.",tags:["mindset","business"],status:"want",priority:"top"},
  {id:48,name:"Can't Hurt Me",author:"David Goggins",desc:"Overcoming extreme adversity through mental toughness and self-discipline.",tags:["mindset","soul"],status:"want",priority:"high"},
  {id:49,name:"Easy Peasy",author:"",desc:"Dopamine control — mindset rewiring. Breaking addictive patterns through awareness.",tags:["mindset","psychology"],status:"want",priority:"high"},
  {id:50,name:"Deep Work",author:"Cal Newport",desc:"Focused, undistracted work — the core skill of the modern knowledge builder.",tags:["mindset","productivity"],status:"want",priority:"high"},
  {id:51,name:"The One Thing",author:"Gary Keller",desc:"Brutal clarity — every hour becomes a sniper bullet instead of scattershot hustle.",tags:["mindset","productivity"],status:"want",priority:"high"},
  {id:52,name:"Ego Is the Enemy",author:"Ryan Holiday",desc:"Kills pride and develops self-awareness — clears the path for growth.",tags:["mindset","soul"],status:"want",priority:"high"},
  {id:53,name:"The 80/20 Principle",author:"Richard Koch",desc:"Leverage framework — cut wasted effort, focus on high-value tasks.",tags:["mindset","business"],status:"want",priority:"high"},
  {id:54,name:"The Art of Thinking Clearly",author:"Rolf Dobelli",desc:"Sharpens logic, reduces mental errors — actionable cognitive clarity.",tags:["mindset","psychology"],status:"want",priority:"high"},
  {id:55,name:"Almanack of Naval Ravikant",author:"Eric Jorgenson",desc:"Wealth, happiness, and leverage from the mind of Naval Ravikant.",tags:["mindset","business","philosophy"],status:"want",priority:"high"},
  {id:56,name:"Your Next Five Moves",author:"Patrick Bet-David",desc:"Master business strategy — thinking 5 moves ahead like a grandmaster.",tags:["business","mindset"],status:"want",priority:"high"},
  {id:57,name:"Outliers",author:"Malcolm Gladwell",desc:"The why behind geniuses — hidden layers behind luck, and how culture + practice builds legends.",tags:["mindset","business","psychology"],status:"want",priority:"high"},
  {id:58,name:"The Black Swan",author:"Nassim Nicholas Taleb",desc:"The impact of the highly improbable — prepare for what you can't predict.",tags:["business","philosophy","mindset"],status:"want",priority:"high"},
  {id:59,name:"Fooled by Randomness",author:"Nassim Nicholas Taleb",desc:"The hidden role of chance in life and markets — epistemic humility.",tags:["business","philosophy","mindset"],status:"want",priority:"high"},
  {id:60,name:"Skin in the Game",author:"Nassim Nicholas Taleb",desc:"Hidden asymmetries in daily life — accountability, risk, and soul in the game.",tags:["business","philosophy"],status:"want",priority:"high"},
  {id:61,name:"Psycho-Cybernetics",author:"Maxwell Maltz",desc:"Classic on self-image and success mindset.",tags:["mindset","psychology"],status:"want",priority:"medium"},
  {id:62,name:"Reality Transurfing",author:"Vadim Zeland",desc:"Metaphysical and dense — use selectively to stretch perspective and intuition.",tags:["mindset","philosophy"],status:"want",priority:"medium"},
  {id:63,name:"12 Rules for Life",author:"Jordan Peterson",desc:"Grounded life principles, tough love, and order in chaos.",tags:["mindset","soul","philosophy"],status:"want",priority:"medium"},
  {id:64,name:"The Paradox of Choice",author:"Barry Schwartz",desc:"Why more options produce less satisfaction — decision architecture and freedom.",tags:["mindset","psychology"],status:"want",priority:"medium"},
  {id:65,name:"The Infinite Game",author:"Simon Sinek",desc:"Shift from finite wins to long-term mindset — play to stay in the game.",tags:["mindset","business"],status:"want",priority:"medium"},
  {id:66,name:"Make Your Bed",author:"Admiral McRaven",desc:"Small disciplines that build big character.",tags:["mindset"],status:"want",priority:"medium"},
  {id:67,name:"The Power of Your Subconscious Mind",author:"Joseph Murphy",desc:"Unlock limiting beliefs — spiritual, useful for the inner game.",tags:["mindset","soul"],status:"want",priority:"medium"},
  {id:68,name:"Do The Work",author:"Steven Pressfield",desc:"Overcome resistance — ship the work before you feel ready.",tags:["mindset","creativity","productivity"],status:"want",priority:"medium"},
  {id:69,name:"How Emotions Are Made",author:"Lisa Feldman Barrett",desc:"Your brain constructs emotions — not reacts to them. A paradigm shift in self-understanding.",tags:["mindset","psychology"],status:"want",priority:"medium"},
  {id:70,name:"The Art of Thinking in Graphs",author:"",desc:"Illustrating 52 principles that shape productivity, decision-making, and how we think.",tags:["mindset","productivity"],status:"want",priority:"medium"},
  // ── PRODUCTIVITY / WRITING ──
  {id:71,name:"Flow: The Psychology of Optimal Experience",author:"Mihaly Csikszentmihalyi",desc:"Get into flow state — peak performance zone.",tags:["mindset","psychology","productivity"],status:"want",priority:"medium"},
  {id:72,name:"Writing to Learn",author:"William Zinsser",desc:"Writing as a tool for thinking more clearly about anything.",tags:["productivity","writing"],status:"want",priority:"medium"},
  {id:73,name:"How to Write a Lot",author:"Paul Silva",desc:"A practical guide to productive academic writing — rhythm and systems.",tags:["productivity","writing"],status:"want",priority:"medium"},
  {id:74,name:"Make Time",author:"Jake Knapp",desc:"Design your days around what matters — time architecture for focused people.",tags:["productivity","mindset"],status:"want",priority:"medium"},
  {id:75,name:"People Skills for Analytical Thinkers",author:"",desc:"Communication and interpersonal intelligence for left-brain people.",tags:["productivity","psychology"],status:"want",priority:"medium"},
  {id:76,name:"Professional Troublemaker: The Fear-Fighter Manual",author:"Luvvie Ajayi Jones",desc:"Permission to do the bold thing you already know you need to do.",tags:["mindset","soul"],status:"want",priority:"medium"},
  {id:77,name:"Tools of Titans",author:"Tim Ferriss",desc:"Tactics, routines, and habits of world-class performers.",tags:["mindset","productivity","business"],status:"want",priority:"medium"},
  {id:78,name:"Barking Up the Wrong Tree",author:"Eric Barker",desc:"The surprising science behind why everything you know about success is wrong.",tags:["mindset","psychology"],status:"want",priority:"medium"},
  {id:79,name:"This is Water",author:"David Foster Wallace",desc:"The most important speech about conscious awareness and the default setting of the human mind.",tags:["philosophy","soul"],status:"want",priority:"medium"},
  {id:80,name:"More With Less",author:"",desc:"Do more meaningful work with fewer resources.",tags:["productivity","mindset"],status:"want",priority:"medium"},
  {id:81,name:"Speed Reading",author:"Tony Buzan",desc:"Train the eye and mind to absorb text faster and retain more.",tags:["productivity"],status:"want",priority:"medium"},
  // ── BUSINESS ──
  {id:82,name:"The Psychology of Money",author:"Morgan Housel",desc:"Reframes how you think about money, risk, and long-term thinking.",tags:["business","finance","mindset"],status:"want",priority:"top"},
  {id:83,name:"How to Get Rich",author:"Felix Dennis",desc:"Raw and honest truths on the solo path to wealth — mental armor for founders.",tags:["business"],status:"want",priority:"top"},
  {id:84,name:"Good to Great",author:"Jim Collins",desc:"What separates average companies from enduring ones — strategic perspective.",tags:["business"],status:"want",priority:"top"},
  {id:85,name:"The Great Mental Models",author:"Shane Parrish",desc:"A mental toolbox — critical for business strategy and thinking like a founder.",tags:["business","mindset"],status:"want",priority:"top"},
  {id:86,name:"How to Win Friends & Influence People",author:"Dale Carnegie",desc:"Timeless guide for networking, leadership, and soft power.",tags:["business","psychology"],status:"want",priority:"top"},
  {id:87,name:"The Laws of Human Nature",author:"Robert Greene",desc:"Deep dive into human motives — perfect for persuasion, sales, and hiring.",tags:["business","psychology"],status:"want",priority:"top"},
  {id:88,name:"The E-Myth Revisited",author:"Michael Gerber",desc:"Build systems so the business runs without you — SOPs, hiring, scaling.",tags:["business"],status:"want",priority:"high"},
  {id:89,name:"The Lean Startup",author:"Eric Ries",desc:"Rapid iteration and validation — testing new services and offers.",tags:["business"],status:"want",priority:"high"},
  {id:90,name:"Drive",author:"Daniel H. Pink",desc:"What moves people? Structure your business and grind around purpose, autonomy, and mastery.",tags:["business","mindset","psychology"],status:"want",priority:"high"},
  {id:91,name:"Never Split the Difference",author:"Chris Voss",desc:"Elite negotiation techniques — pricing, scope, client conversations.",tags:["business","sales"],status:"want",priority:"high"},
  {id:92,name:"The 48 Laws of Power",author:"Robert Greene",desc:"Power dynamics, negotiation, and strategy decoded — important for leadership.",tags:["business","psychology"],status:"want",priority:"high"},
  {id:93,name:"Start with Why",author:"Simon Sinek",desc:"Anchor your brand and messaging in purpose — clarify long-term direction.",tags:["business","brand"],status:"want",priority:"high"},
  {id:94,name:"Creativity, Inc.",author:"Ed Catmull",desc:"Behind-the-scenes on building a creative company — from Pixar.",tags:["business","creativity"],status:"want",priority:"medium"},
  {id:95,name:"The Art of War",author:"Sun Tzu",desc:"Strategic frameworks — apply to competition and leadership battles.",tags:["business","philosophy"],status:"want",priority:"medium"},
  {id:96,name:"The Most Important Thing",author:"Howard Marks",desc:"Strategic thinking about risk and investing.",tags:["business","finance"],status:"want",priority:"high"},
  {id:97,name:"Delivering Happiness",author:"Tony Hsieh",desc:"Customer-centric business + culture lessons — inspiring but practical.",tags:["business"],status:"want",priority:"high"},
  {id:98,name:"The Decision Book",author:"Krogerus & Tschappeler",desc:"Mental chessboard — Eisenhower Matrix, SWOT, 10/10/10 in 2-page bites.",tags:["business","mindset"],status:"want",priority:"medium"},
  {id:99,name:"In Sheep's Clothing",author:"George Simon",desc:"Understanding and dealing with manipulative people — covert aggression unmasked.",tags:["business","psychology"],status:"want",priority:"medium"},
  {id:100,name:"Thinking in Systems",author:"Donella Meadows",desc:"Systems thinking — the foundational lens for building sustainable businesses.",tags:["business","mindset"],status:"want",priority:"medium"},
  {id:101,name:"The Effortless Experience",author:"Matthew Dixon",desc:"Customer success/service excellence — better for scaling stage.",tags:["business"],status:"want",priority:"medium"},
  {id:102,name:"Good to Great",author:"Jim Collins",desc:"Strategic perspective on building enduring companies.",tags:["business"],status:"want",priority:"top"},
  // ── BRAND / MARKETING ──
  {id:103,name:"Ogilvy on Advertising",author:"David Ogilvy",desc:"Insider insight on creative marketing and ad psychology.",tags:["brand","marketing"],status:"want",priority:"high"},
  {id:104,name:"Confessions of an Advertising Man",author:"David Ogilvy",desc:"Craftsmanship, value perception, and persuasion — a copywriting masterclass.",tags:["brand","marketing"],status:"want",priority:"high"},
  {id:105,name:"Positioning: The Battle for Your Mind",author:"Al Ries & Jack Trout",desc:"How to carve a unique mental space for your brand relative to competitors.",tags:["brand","marketing"],status:"want",priority:"high"},
  {id:106,name:"Building a StoryBrand",author:"Donald Miller",desc:"Clarify your message — the customer is the hero, the brand is the guide.",tags:["brand","marketing"],status:"want",priority:"high"},
  {id:107,name:"This Is Marketing",author:"Seth Godin",desc:"Ethical brand building and tribe creation — serve a specific audience through shared values.",tags:["brand","marketing"],status:"want",priority:"high"},
  {id:108,name:"Made to Stick",author:"Chip Heath & Dan Heath",desc:"Why some ideas endure — SUCCES framework for memorable messages.",tags:["brand","marketing"],status:"want",priority:"high"},
  {id:109,name:"Contagious",author:"Jonah Berger",desc:"Six drivers of virality — design word-of-mouth-worthy content and products.",tags:["marketing"],status:"want",priority:"high"},
  {id:110,name:"Expert Secrets",author:"Russell Brunson",desc:"Build audience and monetize influence — authority content and offer creation.",tags:["brand","marketing","business"],status:"want",priority:"high"},
  {id:111,name:"Influence",author:"Robert Cialdini",desc:"Psychological principles behind persuasion — foundational for marketing, copywriting, brand building.",tags:["marketing","psychology"],status:"want",priority:"high"},
  {id:112,name:"The Tipping Point",author:"Malcolm Gladwell",desc:"When does a brand explode? Sticky ideas on virality and behavioral shifts.",tags:["marketing","business"],status:"want",priority:"medium"},
  {id:113,name:"Oversubscribed",author:"Daniel Priestley",desc:"Create high demand before launching — launch strategy and exclusivity.",tags:["marketing","business"],status:"want",priority:"high"},
  {id:114,name:"Neuro Design",author:"Darren Bridger",desc:"Neuromarketing insights to boost engagement and profitability.",tags:["brand","marketing","psychology"],status:"want",priority:"medium"},
  {id:115,name:"$100M Leads",author:"Alex Hormozi",desc:"Scalable lead generation — scaling outreach and traffic sources.",tags:["sales","marketing","business"],status:"want",priority:"high"},
  {id:116,name:"Sell Like Crazy",author:"Sabri Suby",desc:"Sales psychology and funnel execution — getting clients through cold and warm traffic.",tags:["sales","marketing"],status:"want",priority:"high"},
  {id:117,name:"Breakthrough Advertising",author:"Eugene Schwartz",desc:"A legendary copywriting manual — tap into audience awareness levels.",tags:["marketing","brand"],status:"want",priority:"medium"},
  {id:118,name:"Permission Marketing",author:"Seth Godin",desc:"Build trust by offering value first and earning the right to market.",tags:["marketing"],status:"want",priority:"medium"},
  {id:119,name:"The Creative Act: A Way of Being",author:"Rick Rubin",desc:"A meditation on creativity from one of music's greatest producers — what it means to make.",tags:["creativity","soul","brand"],status:"want",priority:"high"},
  {id:120,name:"Everybody Writes",author:"Ann Handley",desc:"Strong writing is a learnable skill critical for marketing success.",tags:["marketing","writing"],status:"want",priority:"medium"},
  {id:121,name:"Shoe Dog",author:"Phil Knight",desc:"Vision and perseverance in brand-building — personal fuel and inspiration.",tags:["biography","business","brand"],status:"want",priority:"high"},
  // ── SALES ──
  {id:122,name:"Psychology of Selling",author:"Brian Tracy",desc:"Classic sales strategy and mindset — sales calls, closing deals.",tags:["sales"],status:"want",priority:"medium"},
  {id:123,name:"Spin Selling",author:"Neil Rackham",desc:"Enterprise/client sales method — useful after you've got traction.",tags:["sales"],status:"want",priority:"medium"},
  {id:124,name:"Predictable Revenue",author:"Aaron Ross",desc:"Sales system design — key once you're building teams and leads.",tags:["sales","business"],status:"want",priority:"medium"},
  {id:125,name:"Pre-suasion",author:"Robert Cialdini",desc:"Advanced persuasion — complements Influence, but not urgent now.",tags:["sales","marketing"],status:"want",priority:"medium"},
  // ── SOUL / PHILOSOPHY ──
  {id:126,name:"Meditations",author:"Marcus Aurelius",desc:"Timeless stoic reflection — cultivates inner strength.",tags:["soul","philosophy"],status:"want",priority:"top"},
  {id:127,name:"Man's Search for Meaning",author:"Viktor Frankl",desc:"Purpose-driven living — necessary to survive and thrive.",tags:["soul","philosophy"],status:"want",priority:"top"},
  {id:128,name:"The Power of Now",author:"Eckhart Tolle",desc:"Awakens presence and stillness — cures mental restlessness.",tags:["soul"],status:"want",priority:"top"},
  {id:129,name:"Keep Going",author:"Austin Kleon",desc:"Artistic survival guide — creativity, persistence, and soul-fed momentum.",tags:["soul","creativity"],status:"want",priority:"medium"},
  {id:130,name:"Emotional Intelligence",author:"Daniel Goleman",desc:"Emotional mastery and empathy — essential for soulful leadership.",tags:["soul","psychology"],status:"want",priority:"high"},
  {id:131,name:"Lives of the Stoics",author:"Ryan Holiday",desc:"Biographical philosophy — stories of living by principles.",tags:["soul","biography","philosophy"],status:"want",priority:"medium"},
  {id:132,name:"The Last Lecture",author:"Randy Pausch",desc:"A man with months to live, teaching how to live fully — time is short, live with meaning.",tags:["soul"],status:"want",priority:"medium"},
  {id:133,name:"Freedom from the Known",author:"J. Krishnamurti",desc:"Not self-help — it's self-destruction in service of truth. Every page is a mirror.",tags:["soul","philosophy"],status:"want",priority:"medium"},
  {id:134,name:"Geetanjali",author:"Rabindranath Tagore",desc:"A song of the soul whispered to the Divine. Not poetry you read — it's light you feel.",tags:["soul","fiction","poetry"],status:"want",priority:"medium"},
  {id:135,name:"The Forty Rules of Love",author:"Elif Shafak",desc:"Rumi meets modern heartbreak, via Sufism — not just a read, it's tasbih for your soul.",tags:["soul","fiction","deen"],status:"want",priority:"medium"},
  {id:136,name:"Hero on a Mission",author:"Donald Miller",desc:"A path to a meaningful life — how to live the story you want to tell.",tags:["soul","business"],status:"want",priority:"medium"},
  {id:137,name:"Letters from a Stoic",author:"Seneca",desc:"Stoic thinking that influences wise business decision-making.",tags:["soul","philosophy"],status:"want",priority:"medium"},
  {id:138,name:"The Four Agreements",author:"Don Miguel Ruiz",desc:"Simple but profound shifts in how we treat others and ourselves.",tags:["soul","philosophy"],status:"want",priority:"medium"},
  // ── FICTION / LITERATURE ──
  {id:139,name:"Crime and Punishment",author:"Fyodor Dostoevsky",desc:"Deep philosophical fiction — confronts morality and guilt.",tags:["fiction","philosophy","soul"],status:"want",priority:"medium"},
  {id:140,name:"The Stranger",author:"Albert Camus",desc:"Cold. Raw. Disturbingly honest. Pokes meaning, justice, and society with an icepick.",tags:["fiction","philosophy"],status:"want",priority:"medium"},
  {id:141,name:"Kafka on the Shore",author:"Haruki Murakami",desc:"Surreal, symbolic — opens up metaphysical perspectives.",tags:["fiction","philosophy"],status:"want",priority:"medium"},
  {id:142,name:"The Monk Who Sold His Ferrari",author:"Robin Sharma",desc:"Personal transformation through spiritual journey — reset your compass.",tags:["soul","fiction"],status:"want",priority:"medium"},
  {id:143,name:"A Thousand Splendid Suns",author:"Khaled Hosseini",desc:"A story of suffering, resilience, and love in war-torn Afghanistan.",tags:["fiction","soul"],status:"want",priority:"medium"},
  {id:144,name:"The Pleasures of the Damned",author:"Charles Bukowski",desc:"Raw, cynical, autobiographical poetry on the human condition and society's underbelly.",tags:["fiction","poetry"],status:"want",priority:"future"},
  {id:145,name:"The Righteous Mind",author:"Jonathan Haidt",desc:"Moral psychology, politics, and religion — why good people are divided.",tags:["psychology","philosophy"],status:"want",priority:"future"},
  {id:146,name:"Games People Play",author:"Eric Berne",desc:"Transactional Analysis — the unconscious games humans play in relationships.",tags:["psychology"],status:"want",priority:"future"},
  {id:147,name:"The Art of Seduction",author:"Robert Greene",desc:"Psychology, influence, and persuasion — the strategic art of attraction.",tags:["psychology","philosophy"],status:"want",priority:"future"},
  // ── BIOGRAPHIES ──
  {id:148,name:"Titan: The Life of John D. Rockefeller Sr.",author:"Ron Chernow",desc:"The definitive biography of America's first billionaire — relentless, strategic, deeply disciplined.",tags:["biography","business"],status:"want",priority:"high"},
  {id:149,name:"The Autobiography of Andrew Carnegie",author:"Andrew Carnegie",desc:"From rags to steel empire — a raw first-person account of ambition and giving.",tags:["biography","business"],status:"want",priority:"high"},
  {id:150,name:"The Autobiography of Henry Ford",author:"Henry Ford",desc:"Vision, systems, and mass production from the man who changed the world.",tags:["biography","business"],status:"want",priority:"high"},
  {id:151,name:"The Everything Store (Amazon Story)",author:"Brad Stone",desc:"Jeff Bezos's relentless build of Amazon — obsession, customer focus, long-term thinking.",tags:["biography","business"],status:"want",priority:"high"},
  {id:152,name:"Alibaba: The House That Jack Ma Built",author:"Duncan Clark",desc:"How Jack Ma built China's internet giant from nothing — persistence against all odds.",tags:["biography","business"],status:"want",priority:"high"},
  {id:153,name:"Elon Musk",author:"Walter Isaacson",desc:"The real story of the man behind Tesla, SpaceX, and X — vision, madness, and scale.",tags:["biography","business"],status:"want",priority:"medium"},
  {id:154,name:"Grinding It Out",author:"Ray Kroc",desc:"Real entrepreneurial story — persistence and systems thinking in action.",tags:["biography","business"],status:"want",priority:"high"},
  {id:155,name:"Sam Walton: Made in America",author:"Sam Walton",desc:"Inspiring founder journey — ground-up entrepreneurial mindset.",tags:["biography","business"],status:"want",priority:"low"},
  // ── FINANCE ──
  {id:156,name:"The Richest Man in Babylon",author:"George S. Clason",desc:"Timeless personal finance principles through ancient parables.",tags:["finance"],status:"want",priority:"medium"},
  {id:157,name:"You Are a Badass at Making Money",author:"Jen Sincero",desc:"Mindset shifts around money — practical and motivating.",tags:["finance","mindset"],status:"want",priority:"medium"},
  {id:158,name:"I Will Teach You to Be Rich",author:"Ramit Sethi",desc:"Actionable personal finance — automation and systems.",tags:["finance"],status:"want",priority:"medium"},
  {id:159,name:"Currency Wars",author:"James Rickards",desc:"Macroeconomics and geopolitics of money — how currencies are weaponized.",tags:["finance","history"],status:"want",priority:"future"},
  {id:160,name:"How to Be a Capitalist Without Any Capital",author:"Nathan Latka",desc:"Modern tactics for building a business with no startup capital.",tags:["business","finance"],status:"want",priority:"future"},
  // ── HISTORY ──
  {id:161,name:"Sapiens: A Brief History of Humankind",author:"Yuval Noah Harari",desc:"History, Anthropology & Human Development — the macro story of our species.",tags:["history","philosophy"],status:"want",priority:"future"},
  {id:162,name:"Ten Cities that Led the World",author:"Paul Strathern",desc:"From Ancient Metropolis to Modern Megacity — civilizational history through urban centers.",tags:["history"],status:"want",priority:"future"},
  // ── PSYCHOLOGY EXTENDED ──
  {id:163,name:"Misbehaving",author:"Richard Thaler",desc:"Behavioral economics — how humans actually behave vs how theory says they should.",tags:["psychology","business"],status:"want",priority:"medium"},
  {id:164,name:"Spark",author:"John Ratey",desc:"The revolutionary science of exercise and the brain.",tags:["psychology","mindset"],status:"want",priority:"medium"},
  {id:165,name:"13 Things Mentally Strong People Don't Do",author:"Amy Morin",desc:"Mental Fortitude & Resilience — practical habits of resilient people.",tags:["mindset","psychology"],status:"want",priority:"future"},
  {id:166,name:"The Way of the Superior Man",author:"David Deida",desc:"Masculinity, Spirituality & Personal Growth.",tags:["soul","mindset"],status:"want",priority:"future"},
  {id:167,name:"The War of Art",author:"Steven Pressfield",desc:"Overcoming Creative Blocks & Artistic Discipline — resistance is the enemy.",tags:["creativity","soul","mindset"],status:"want",priority:"future"},
];

const seen = new Set();
const BOOKS = ALL_BOOKS.filter(b => {
  const k = b.name.trim().toLowerCase();
  if (seen.has(k)) return false;
  seen.add(k);
  return true;
});

const TAG_CONFIG = {
  deen:      { label:"Deen", color:"#2ab86a", bg:"#061610" },
  bangla:    { label:"বাংলা", color:"#c4b030", bg:"#1a1500" },
  classical: { label:"Classical", color:"#9a6ad0", bg:"#12082a" },
  seerah:    { label:"Seerah", color:"#40c4c4", bg:"#061a1a" },
  history:   { label:"History", color:"#40b0d0", bg:"#061418" },
  mindset:   { label:"Mindset", color:"#5a8fd0", bg:"#080e1a" },
  business:  { label:"Business", color:"#c47a30", bg:"#1a0e00" },
  brand:     { label:"Brand", color:"#d060b0", bg:"#1a0615" },
  marketing: { label:"Marketing", color:"#e06030", bg:"#1a0800" },
  sales:     { label:"Sales", color:"#e04040", bg:"#1a0000" },
  soul:      { label:"Soul", color:"#80c080", bg:"#081508" },
  psychology:{ label:"Psychology", color:"#b080d0", bg:"#120818" },
  philosophy:{ label:"Philosophy", color:"#8080c0", bg:"#080818" },
  biography: { label:"Biography", color:"#7070c4", bg:"#08081a" },
  finance:   { label:"Finance", color:"#50c450", bg:"#081508" },
  fiction:   { label:"Fiction", color:"#a0a0a0", bg:"#101010" },
  poetry:    { label:"Poetry", color:"#d080b0", bg:"#180510" },
  creativity:{ label:"Creativity", color:"#e0a030", bg:"#1a0e00" },
  productivity:{ label:"Productivity", color:"#30b0b0", bg:"#061414" },
  writing:   { label:"Writing", color:"#80a0d0", bg:"#08101a" },
  society:   { label:"Society", color:"#c0a060", bg:"#181000" },
  governance:{ label:"Governance", color:"#60a0a0", bg:"#081010" },
  identity:  { label:"Identity", color:"#c08060", bg:"#180c06" },
  "islamic-economy":{ label:"Islamic Econ", color:"#40d0a0", bg:"#041410" },
  "islamic-psychology":{ label:"Islamic Psych", color:"#80d080", bg:"#081008" },
};

const PRIORITY_CONFIG = {
  top:    { label:"🔥 Top",    color:"#c9913a", bg:"#1e1200" },
  high:   { label:"⚡ High",   color:"#5a8fd0", bg:"#08101e" },
  medium: { label:"Medium",    color:"#666", bg:"#141414" },
  low:    { label:"Low",       color:"#3a8a3a", bg:"#081408" },
  future: { label:"Future",    color:"#555", bg:"#0e0e0e" },
};

const STATUS_CONFIG = {
  reading: { label:"📖 Reading", color:"#2ab86a", bg:"#061610" },
  want:    { label:"To Read",    color:"#6e6a64", bg:"#121212" },
  done:    { label:"✅ Done",    color:"#5a8fd0", bg:"#08101e" },
};

const Tag = ({ label, color, bg }) => (
  <span style={{
    display:"inline-flex", alignItems:"center",
    padding:"2px 7px", borderRadius:3,
    background:bg, color:color,
    border:`1px solid ${color}22`,
    fontSize:10, fontFamily:"var(--font-mono)",
    letterSpacing:"0.03em", whiteSpace:"nowrap",
  }}>{label}</span>
);

const PriorityBadge = ({p}) => {
  const c = PRIORITY_CONFIG[p] || PRIORITY_CONFIG.medium;
  return <Tag label={c.label} color={c.color} bg={c.bg} />;
};

const StatusBadge = ({s}) => {
  const c = STATUS_CONFIG[s] || STATUS_CONFIG.want;
  return <Tag label={c.label} color={c.color} bg={c.bg} />;
};

const MainTagBadge = ({tags}) => {
  const priority = ["deen","brand","marketing","business","mindset","soul","psychology","biography","finance","fiction","history","philosophy","creativity","productivity","sales"];
  for (const t of priority) {
    if (tags.includes(t) && TAG_CONFIG[t]) {
      const c = TAG_CONFIG[t];
      return <Tag label={c.label} color={c.color} bg={c.bg} />;
    }
  }
  return null;
};

const BookCard = ({ book, view }) => {
  const [expanded, setExpanded] = useState(false);

  if (view !== "grid") {
    return (
      <div className="fade-in" style={{
        display:"flex", alignItems:"flex-start", gap:14,
        padding:"12px 18px", borderBottom:"1px solid var(--border)",
        background:expanded?"var(--bg3)":"transparent",
        cursor:"pointer", transition:"background 0.15s",
      }} onClick={() => setExpanded(e=>!e)}>
        <div style={{minWidth:26, color:"var(--muted)", fontFamily:"var(--font-mono)", fontSize:10, marginTop:3, flexShrink:0}}>{String(book.id).padStart(3,"0")}</div>
        <div style={{flex:1, minWidth:0}}>
          <div style={{display:"flex", alignItems:"flex-start", gap:8, flexWrap:"wrap", marginBottom:3}}>
            <span style={{fontFamily:"var(--font-display)", fontWeight:600, fontSize:13, color:"var(--text)", lineHeight:1.4}}>{book.name}</span>
            {book.note && <span style={{fontFamily:"var(--font-mono)", fontSize:10, color:"var(--gold)", background:"var(--gold-bg)", padding:"1px 6px", borderRadius:3, border:"1px solid #3a2800", whiteSpace:"nowrap"}}>{book.note}</span>}
          </div>
          {book.author && <div style={{fontSize:11, color:"var(--muted)", fontStyle:"italic", marginBottom:4}}>{book.author}</div>}
          {expanded && book.desc && <div style={{fontSize:12, color:"#888", lineHeight:1.55, marginBottom:8}}>{book.desc}</div>}
          <div style={{display:"flex", flexWrap:"wrap", gap:4}}>
            <StatusBadge s={book.status} />
            <PriorityBadge p={book.priority} />
            <MainTagBadge tags={book.tags} />
          </div>
        </div>
        <span style={{color:"var(--muted)", fontSize:11, marginTop:3, flexShrink:0}}>{expanded?"▲":"▼"}</span>
      </div>
    );
  }

  return (
    <div className="fade-in" style={{
      background:"var(--bg2)", border:"1px solid var(--border)",
      borderRadius:6, padding:"16px",
      display:"flex", flexDirection:"column", gap:8,
      cursor:"pointer", transition:"border-color 0.15s, background 0.15s",
    }}
    onMouseEnter={e=>{e.currentTarget.style.borderColor="#3a3838"; e.currentTarget.style.background="var(--bg3)";}}
    onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.background="var(--bg2)";}}
    onClick={() => setExpanded(e=>!e)}
    >
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:8}}>
        <div style={{fontFamily:"var(--font-display)", fontWeight:600, fontSize:13, color:"var(--text)", lineHeight:1.4, flex:1}}>{book.name}</div>
        {book.note && <span style={{fontFamily:"var(--font-mono)", fontSize:10, color:"var(--gold)", background:"var(--gold-bg)", padding:"1px 5px", borderRadius:3, border:"1px solid #3a2800", whiteSpace:"nowrap", flexShrink:0}}>{book.note}</span>}
      </div>
      {book.author && <div style={{fontSize:11, color:"var(--muted)", fontStyle:"italic"}}>{book.author}</div>}
      {expanded && book.desc && <div style={{fontSize:12, color:"#888", lineHeight:1.55}}>{book.desc}</div>}
      <div style={{display:"flex", flexWrap:"wrap", gap:4, marginTop:"auto", paddingTop:4}}>
        <StatusBadge s={book.status} />
        <PriorityBadge p={book.priority} />
        <MainTagBadge tags={book.tags} />
      </div>
    </div>
  );
};

const SIDEBAR_ITEMS = [
  { id:"all", label:"All Books", icon:"📚" },
  { id:"divider1", divider:true, label:"Status" },
  { id:"reading", label:"Reading Now", icon:"📖" },
  { id:"top", label:"Top Priority", icon:"🔥" },
  { id:"high", label:"High Priority", icon:"⚡" },
  { id:"divider2", divider:true, label:"Deen" },
  { id:"deen", label:"Deen & Islamic", icon:"☪️" },
  { id:"classical", label:"Classical Scholars", icon:"📜" },
  { id:"bangla", label:"বাংলা বই", icon:"🇧🇩" },
  { id:"seerah", label:"Seerah & History", icon:"🕌" },
  { id:"islamic-psychology", label:"Islamic Psychology", icon:"🧠" },
  { id:"islamic-economy", label:"Islamic Economy", icon:"💱" },
  { id:"divider3", divider:true, label:"Knowledge" },
  { id:"mindset", label:"Mindset", icon:"🎯" },
  { id:"business", label:"Business", icon:"💼" },
  { id:"brand", label:"Brand & Marketing", icon:"✦" },
  { id:"sales", label:"Sales", icon:"🤝" },
  { id:"psychology", label:"Psychology", icon:"🧩" },
  { id:"philosophy", label:"Philosophy", icon:"⚖️" },
  { id:"biography", label:"Biography", icon:"🧭" },
  { id:"finance", label:"Finance", icon:"💰" },
  { id:"creativity", label:"Creativity", icon:"🎨" },
  { id:"productivity", label:"Productivity", icon:"⏱️" },
  { id:"divider4", divider:true, label:"Soul & Art" },
  { id:"soul", label:"Soul & Reflection", icon:"🌙" },
  { id:"fiction", label:"Fiction & Lit", icon:"📖" },
  { id:"divider5", divider:true, label:"Later" },
  { id:"future", label:"Future Queue", icon:"🔮" },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("all");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");
  const [sortBy, setSortBy] = useState("priority");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const filtered = useMemo(() => {
    let list = [...BOOKS];
    if (activeSection === "reading") list = list.filter(b => b.status === "reading");
    else if (activeSection === "top") list = list.filter(b => b.priority === "top");
    else if (activeSection === "high") list = list.filter(b => b.priority === "high");
    else if (activeSection === "future") list = list.filter(b => b.priority === "future" || b.tags.includes("future"));
    else if (activeSection !== "all") list = list.filter(b => b.tags.includes(activeSection));
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(b =>
        b.name.toLowerCase().includes(q) ||
        (b.author||"").toLowerCase().includes(q) ||
        (b.desc||"").toLowerCase().includes(q) ||
        b.tags.some(t => t.includes(q))
      );
    }
    const ORDER = { top:0, high:1, medium:2, low:3, future:4 };
    const SORDER = { reading:0, want:1, done:2 };
    if (sortBy === "priority") list.sort((a,b) => (ORDER[a.priority]??5) - (ORDER[b.priority]??5));
    else if (sortBy === "status") list.sort((a,b) => (SORDER[a.status]??9) - (SORDER[b.status]??9));
    else if (sortBy === "az") list.sort((a,b) => a.name.localeCompare(b.name));
    return list;
  }, [activeSection, search, sortBy]);

  const sectionLabel = SIDEBAR_ITEMS.find(s=>s.id===activeSection)?.label || "All Books";
  const stats = [
    { label:"Total", val: BOOKS.length },
    { label:"Reading", val: BOOKS.filter(b=>b.status==="reading").length },
    { label:"Top Priority", val: BOOKS.filter(b=>b.priority==="top").length },
    { label:"Deen", val: BOOKS.filter(b=>b.tags.includes("deen")).length },
    { label:"Showing", val: filtered.length },
  ];

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100vh",overflow:"hidden"}}>
      <FontLink />
      <GlobalStyle />

      {/* TOPBAR */}
      <div style={{
        display:"flex", alignItems:"center", gap:12, padding:"0 14px",
        height:46, background:"var(--bg2)", borderBottom:"1px solid var(--border)",
        flexShrink:0, zIndex:10,
      }}>
        <button onClick={()=>setSidebarOpen(s=>!s)} style={{
          background:"none", border:"none", color:"var(--muted)", fontSize:17, padding:"4px 6px",
          borderRadius:4, transition:"color 0.15s",
        }}
        onMouseEnter={e=>e.currentTarget.style.color="var(--text)"}
        onMouseLeave={e=>e.currentTarget.style.color="var(--muted)"}
        >☰</button>
        <span style={{fontFamily:"var(--font-display)", fontWeight:700, fontSize:14, color:"var(--gold2)", letterSpacing:"0.02em"}}>
          📚 Sifat's Reading Hub
        </span>
        <div style={{flex:1}}/>
        <span style={{fontSize:11, color:"var(--muted)", fontFamily:"var(--font-mono)"}}>{BOOKS.length} books</span>
      </div>

      <div style={{display:"flex", flex:1, overflow:"hidden"}}>
        {/* SIDEBAR */}
        {sidebarOpen && (
          <div style={{width:210, background:"var(--bg2)", borderRight:"1px solid var(--border)", overflowY:"auto", flexShrink:0}}>
            <div style={{padding:"10px 8px"}}>
              {SIDEBAR_ITEMS.map(item => {
                if (item.divider) return (
                  <div key={item.id}>
                    <div style={{height:1, background:"var(--border)", margin:"6px 8px"}} />
                    {item.label && <div style={{padding:"4px 10px 2px", fontSize:10, color:"var(--muted)", fontFamily:"var(--font-mono)", letterSpacing:"0.08em", textTransform:"uppercase"}}>{item.label}</div>}
                  </div>
                );
                const active = activeSection === item.id;
                const count = item.id === "all" ? BOOKS.length
                  : item.id === "reading" ? BOOKS.filter(b=>b.status==="reading").length
                  : item.id === "top" ? BOOKS.filter(b=>b.priority==="top").length
                  : item.id === "high" ? BOOKS.filter(b=>b.priority==="high").length
                  : item.id === "future" ? BOOKS.filter(b=>b.priority==="future"||b.tags.includes("future")).length
                  : BOOKS.filter(b=>b.tags.includes(item.id)).length;
                return (
                  <button key={item.id} onClick={()=>setActiveSection(item.id)} style={{
                    display:"flex", alignItems:"center", gap:8, width:"100%",
                    padding:"6px 10px", borderRadius:5,
                    background: active ? "var(--bg4)" : "transparent",
                    border:"none", color: active ? "var(--text)" : "var(--muted)",
                    fontSize:13, fontFamily:"var(--font-display)",
                    fontWeight: active ? 500 : 400, textAlign:"left", cursor:"pointer",
                    transition:"all 0.12s",
                  }}
                  onMouseEnter={e=>{if(!active){e.currentTarget.style.background="var(--bg3)";e.currentTarget.style.color="var(--text)";}}}
                  onMouseLeave={e=>{if(!active){e.currentTarget.style.background="transparent";e.currentTarget.style.color="var(--muted)";}}}
                  >
                    <span style={{fontSize:13}}>{item.icon}</span>
                    <span style={{flex:1}}>{item.label}</span>
                    <span style={{fontFamily:"var(--font-mono)", fontSize:10, color: active ? "var(--gold)" : "var(--muted)", background: active ? "var(--gold-bg)" : "transparent", padding: active ? "1px 5px" : "0", borderRadius:3}}>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* MAIN */}
        <div style={{flex:1, display:"flex", flexDirection:"column", overflow:"hidden", minWidth:0}}>
          {/* STATS */}
          <div style={{display:"flex", borderBottom:"1px solid var(--border)", background:"var(--bg)", flexShrink:0}}>
            {stats.map(s => (
              <div key={s.label} style={{flex:1, padding:"8px 14px", borderRight:"1px solid var(--border)", textAlign:"center"}}>
                <div style={{fontFamily:"var(--font-display)", fontWeight:900, fontSize:19, color:"var(--gold2)", lineHeight:1}}>{s.val}</div>
                <div style={{fontSize:10, color:"var(--muted)", fontFamily:"var(--font-mono)", marginTop:2}}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* TOOLBAR */}
          <div style={{
            display:"flex", alignItems:"center", gap:10, padding:"10px 16px",
            borderBottom:"1px solid var(--border)", background:"var(--bg)", flexShrink:0, flexWrap:"wrap",
          }}>
            <div style={{fontFamily:"var(--font-display)", fontWeight:700, fontSize:15, color:"var(--text)"}}>{sectionLabel}</div>
            <span style={{fontFamily:"var(--font-mono)", fontSize:10, color:"var(--muted)", background:"var(--bg3)", padding:"2px 7px", borderRadius:3}}>{filtered.length}</span>
            <div style={{flex:1}}/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…"
              style={{background:"var(--bg3)", border:"1px solid var(--border)", borderRadius:5, padding:"6px 12px", color:"var(--text)", fontSize:13, outline:"none", width:180}}
              onFocus={e=>e.target.style.borderColor="var(--gold)"}
              onBlur={e=>e.target.style.borderColor="var(--border)"}
            />
            <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{background:"var(--bg3)", border:"1px solid var(--border)", borderRadius:5, padding:"6px 10px", color:"var(--text)", fontSize:12, outline:"none", cursor:"pointer"}}>
              <option value="priority">Priority</option>
              <option value="status">Status</option>
              <option value="az">A → Z</option>
            </select>
            <div style={{display:"flex", border:"1px solid var(--border)", borderRadius:5, overflow:"hidden"}}>
              {[["grid","⊞"],["list","☰"]].map(([v,icon])=>(
                <button key={v} onClick={()=>setView(v)} style={{background:view===v?"var(--bg4)":"var(--bg3)", border:"none", padding:"6px 10px", fontSize:14, color:view===v?"var(--text)":"var(--muted)", cursor:"pointer", transition:"all 0.12s"}}>{icon}</button>
              ))}
            </div>
          </div>

          {/* BOOK CONTENT */}
          <div style={{flex:1, overflowY:"auto", padding: view==="grid" ? 14 : 0}}>
            {filtered.length === 0 ? (
              <div style={{textAlign:"center", padding:80, color:"var(--muted)"}}>
                <div style={{fontSize:36, marginBottom:10}}>📭</div>
                <div>No books found</div>
              </div>
            ) : view === "grid" ? (
              <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(250px, 1fr))", gap:10}}>
                {filtered.map(b => <BookCard key={b.id} book={b} view="grid" />)}
              </div>
            ) : (
              <div>{filtered.map(b => <BookCard key={b.id} book={b} view="list" />)}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

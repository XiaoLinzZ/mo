import { useState, useEffect, useRef } from 'react'
import type { LucideIcon } from 'lucide-react'
import { useLocalStorage } from './useLocalStorage'
import { FAN_BUBBLE_POOL } from './bubbleFanMessages'
import { FAN_NAMES, LIVE_FAN_NAMES } from './fanNames'
import { Profile, Agency, Gender, CareerType, AGENCIES, MBTI_OPTIONS, WeiboPost, WeiboFanTag, InsPost, InsPostType, Comment, BubbleMessage, InboxThread, InboxContactType, HotSearch, ScheduleType, VideoSignFan, VideoSignGift, VideoSignStats, SecretPartner, SecretRomanceMessage, SecretRomanceState, ConcertVenue, ConcertStats, BodyConditionState, BodyStatKey, LivePlatform, LiveStats, LiveDanmaku } from './index'
import { 
  User, 
  MessageCircle, 
  Instagram, 
  Share2, 
  TrendingUp, 
  Settings as SettingsIcon,
  Plus,
  PlusCircle,
  Heart,
  MessageSquare,
  Repeat2,
  Calendar,
  Zap,
  Star,
  MapPin,
  Home,
  ChevronLeft,
  Briefcase,
  AlertTriangle,
  Phone,
  Video,
  Hand,
  PenLine,
  SkipForward,
  Users,
  ChevronRight,
  HeartHandshake,
  Lock,
  Sparkles,
  Moon,
  Coffee,
  Eye,
  Mic2,
  Music2,
  Radio,
  HeartPulse,
  MonitorPlay,
  ImagePlus,
  X,
  Gift,
} from 'lucide-react'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'

const COMMENT_POOL = [
  "啊啊啊今天也好帅！",
  "营业啦！开心！",
  "照顾好自己呀，多休息。",
  "新歌什么时候出？期待！",
  "永远支持你！",
  "今天是心动的感觉。",
  "老婆/老公真好看！",
  "又是被美貌击中的一天。",
  "舞台超棒的！",
  "想你了，多发点自拍吧。",
  "宝宝想你想你！",
  "宝宝好久不见",
  "今天的穿搭绝了！求同款！",
  "这张图我能舔屏一整天",
  "每天都比昨天更爱你了",
  "现场看你的演出直接哭了",
  "新专每一首都单曲循环中",
  "你的笑容就是我的治愈系",
  "什么时候来我的城市开演唱会？",
  "为你打Call到天亮！",
  "要好好吃饭好好睡觉哦",
  "不管发生什么我们都在！",
  "第一眼就沦陷了💕",
  "你的努力我们都看在眼里❤️",
  "这本杂志我买了十本！",
  "今天也是元气满满的爱豆呢",
  "期待和你的下一次见面！",
  "你就是我的理想型",
  "看了你的综艺笑到肚子疼",
  "宝贝值得全世界最好的！",
  "这个侧颜杀我直接去世",
  "从出道就在追了！初心不变",
  "你是我追星路上最美的风景",
  "怎么有人能这么完美啊",
  "今天也在坑底躺平了",
  "天哪这是什么神仙舞台！",
  "每次看到你我都心跳加速",
  "你温柔的样子让我心空",
  "为你熬了多少个打榜的夜",
  "只要你开心我们就开心",
  "你是我的骄傲呀！",
  "今天的自拍发了吗？在线等！"
];

function getRandomComment() {
  return COMMENT_POOL[Math.floor(Math.random() * COMMENT_POOL.length)];
}

function getRandomFan() {
  return FAN_NAMES[Math.floor(Math.random() * FAN_NAMES.length)];
}

const INS_FAN_EXCITED_REPLIES = [
  '啊啊啊啊啊啊回我了！！！😭😭😭',
  '卧槽卧槽！！！翻牌了！！！',
  '天哪天哪天哪！！手都在抖！！',
  '救命啊偶像回复我了我要哭了',
  '截图存档！！这辈子值了！！',
  '妈妈我出息了！！！被翻牌了！！',
  '啊啊啊我要告诉全世界！！！',
  '心脏受不了了太激动了！！💕',
  '谢谢回复！！我会永远支持你的！！',
  '已疯！！！别管我了！！！',
  '这条我要裱起来挂在床头！！',
  '呜呜呜终于等到回复了！！',
  '今天是什么好日子啊啊啊！！',
  '粉了这么多年第一次被回！！',
  '语无伦次中……太幸福了！！',
]

function pickExcitedInsReplies(count: number): string[] {
  const pool = [...INS_FAN_EXCITED_REPLIES]
  const picked: string[] = []
  for (let i = 0; i < count && pool.length > 0; i++) {
    const idx = Math.floor(Math.random() * pool.length)
    picked.push(pool.splice(idx, 1)[0])
  }
  return picked
}

function scheduleInsFanExcitedReplies(
  setPosts: React.Dispatch<React.SetStateAction<InsPost[]>>,
  postId: string,
  idolReplyId: string,
  originalFanUser?: string,
) {
  const count = 3 + Math.floor(Math.random() * 3)
  const messages = pickExcitedInsReplies(count)
  messages.forEach((content, index) => {
    setTimeout(() => {
      const reply: Comment = {
        id: `fan-exc-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`,
        user: index === 0 && originalFanUser ? originalFanUser : getRandomFan(),
        content,
        timestamp: Date.now(),
      }
      setPosts(prev => prev.map(p => {
        if (p.id !== postId) return p
        const normalized = normalizeInsPost(p)
        return {
          ...normalized,
          comments: addInsReply(normalized.comments, idolReplyId, reply),
          likes: normalized.likes + Math.floor(Math.random() * 80) + 20,
        }
      }))
    }, 500 + index * 650)
  })
}
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

function normalizeProfile(raw: Partial<Profile> & Pick<Profile, 'name' | 'fanName'>): Profile {
  return {
    name: raw.name,
    fanName: raw.fanName,
    avatar: raw.avatar ?? '',
    level: raw.level ?? 1,
    exp: raw.exp ?? 0,
    followers: raw.followers ?? 1000,
    age: raw.age ?? 20,
    country: raw.country ?? '韩国',
    company: (raw.company as Agency) ?? 'SM',
    mbti: raw.mbti?.trim() || undefined,
    gender: raw.gender ?? 'female',
    debutYears: raw.debutYears ?? 1,
    careerType: raw.careerType ?? 'group',
  }
}

function formatFollowersCount(n: number) {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`
  return n.toLocaleString('zh-CN')
}

export default function App() {
  const [storedProfile, setStoredProfile] = useLocalStorage<Profile | null>('idol_profile', null)
  const profile = storedProfile ? normalizeProfile(storedProfile) : null
  const setProfile = (value: Profile | null | ((prev: Profile | null) => Profile | null)) => {
    setStoredProfile(prev => {
      const normalizedPrev = prev ? normalizeProfile(prev) : null
      const next = typeof value === 'function' ? value(normalizedPrev) : value
      return next ? normalizeProfile(next) : null
    })
  }
  const [activeTab, setActiveTab] = useState('home')
  const [currentTime, setCurrentTime] = useState(new Date())
  const [inboxTick, setInboxTick] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // KakaoTalk 不定时粉丝私信 & 经纪人行程提醒
  useEffect(() => {
    if (!profile) return
    let fanTimeoutId: ReturnType<typeof setTimeout>
    let agentTimeoutId: ReturnType<typeof setTimeout>

    const scheduleFan = () => {
      const delay = 50000 + Math.random() * 100000
      fanTimeoutId = setTimeout(() => {
        pushRandomFanInboxMessage(profile)
        setInboxTick(t => t + 1)
        scheduleFan()
      }, delay)
    }

    const scheduleAgent = () => {
      const delay = 70000 + Math.random() * 110000
      agentTimeoutId = setTimeout(() => {
        pushRandomAgentInboxMessage(profile)
        setInboxTick(t => t + 1)
        scheduleAgent()
      }, delay)
    }

    fanTimeoutId = setTimeout(() => {
      pushRandomFanInboxMessage(profile)
      setInboxTick(t => t + 1)
      scheduleFan()
    }, 25000 + Math.random() * 35000)

    agentTimeoutId = setTimeout(() => {
      pushRandomAgentInboxMessage(profile)
      setInboxTick(t => t + 1)
      scheduleAgent()
    }, 35000 + Math.random() * 45000)

    let stalkerTimeoutId: ReturnType<typeof setTimeout>

    const scheduleStalker = () => {
      const delay = 90000 + Math.random() * 120000
      stalkerTimeoutId = setTimeout(() => {
        pushRandomStalkerInboxMessage(profile)
        setInboxTick(t => t + 1)
        scheduleStalker()
      }, delay)
    }

    stalkerTimeoutId = setTimeout(() => {
      pushRandomStalkerInboxMessage(profile)
      setInboxTick(t => t + 1)
      scheduleStalker()
    }, 55000 + Math.random() * 50000)

    return () => {
      clearTimeout(fanTimeoutId)
      clearTimeout(agentTimeoutId)
      clearTimeout(stalkerTimeoutId)
    }
  }, [profile?.name, profile?.fanName])

  const kakaoUnread = profile ? getKakaoUnreadCount() : 0

  // 粉丝数量不定时自动增长
  useEffect(() => {
    if (!profile) return;
    const growFollowers = () => {
      const delay = 5000 + Math.random() * 15000; // 5~20秒随机间隔
      const growTimer = setTimeout(() => {
        setProfile(prev => {
          if (!prev) return null;
          const growth = Math.floor(Math.random() * 50) + 5; // 每次增长5~55个粉丝
          return { ...prev, followers: prev.followers + growth };
        });
        growFollowers(); // 继续安排下一次增长
      }, delay);
      return growTimer;
    };
    const cleanup = growFollowers();
    return () => clearTimeout(cleanup);
  }, [profile, setProfile])

  const addExp = (amount: number) => {
    setProfile(prev => {
      if (!prev) return null;
      let newExp = prev.exp + amount;
      let newLevel = prev.level;
      let newFollowers = prev.followers + Math.floor(amount * 10 * (1 + prev.level * 0.1));
      
      const expToLevel = prev.level * 100;
      if (newExp >= expToLevel) {
        newExp -= expToLevel;
        newLevel += 1;
      }
      
      return { ...prev, exp: newExp, level: newLevel, followers: newFollowers };
    });
  }

  return (
    <div className="flex flex-col h-[100dvh] w-full max-w-[100vw] text-neutral-900 relative overflow-hidden font-sans bg-ins-bg ins-page touch-manipulation">
      <div className="flex-1 overflow-hidden flex flex-col relative min-h-0 app-screen-offset">
        {!profile ? (
          <ProfileSetup onComplete={setProfile} />
        ) : activeTab === 'home' ? (
          <HomeScreen profile={profile} onOpenApp={setActiveTab} currentTime={currentTime} kakaoUnread={kakaoUnread} />
        ) : (
          <div className="flex flex-col h-full ins-page">
            <header className="px-3 sm:px-4 py-2.5 sm:py-3 ios-header-glass flex justify-between items-center sticky top-0 z-10 shrink-0">
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('home')}
                    title="返回桌面"
                    className="text-neutral-800 active:opacity-50 transition-opacity"
                  >
                    <Home size={20} strokeWidth={1.75} />
                  </button>
                  <h1 className="text-[17px] font-semibold tracking-tight text-neutral-900">
                    {activeTab === 'weibo' && '微博'}
                    {activeTab === 'ins' && 'Instagram'}
                    {activeTab === 'bubble' && '泡泡 Bubble'}
                    {activeTab === 'hot' && '微博热搜'}
                    {activeTab === 'letters' && 'KakaoTalk'}
                    {activeTab === 'profile' && '个人主页'}
                    {activeTab === 'schedule' && '行程表'}
                    {activeTab === 'videosign' && '视频签售'}
                    {activeTab === 'secret' && '秘密恋爱'}
                    {activeTab === 'concert' && '演唱会'}
                    {activeTab === 'body' && '身体状况'}
                    {activeTab === 'live' && '直播'}
                  </h1>
                </div>
                <div className="flex items-center gap-1.5 mt-1 ml-7">
                  <span className="text-[10px] font-medium bg-gradient-to-r from-pink-400 to-rose-400 text-white px-1.5 py-0.5 rounded-md leading-none shadow-sm">LV.{profile.level}</span>
                  <div className="w-16 h-1 bg-pink-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-pink-400 to-rose-400 transition-all duration-700 ease-out" 
                      style={{ width: `${(profile.exp / (profile.level * 100)) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <div className="text-[12px] font-semibold text-neutral-800 leading-none">{profile.name}</div>
                  <div className="text-[10px] text-neutral-500 font-medium mt-1 tracking-tight">{formatFollowersCount(profile.followers)} 粉丝</div>
                </div>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto overflow-x-hidden pb-4 safe-bottom scrollbar-hide ins-page overscroll-contain">
              {activeTab === 'weibo' && <WeiboView profile={profile} onActivity={() => addExp(20)} />}
              {activeTab === 'ins' && <InsView profile={profile} onActivity={() => addExp(25)} />}
              {activeTab === 'bubble' && <BubbleView profile={profile} onActivity={() => addExp(15)} />}
              {activeTab === 'hot' && <HotSearchView profile={profile} />}
              {activeTab === 'letters' && <LettersView profile={profile} inboxRefresh={inboxTick} />}
              {activeTab === 'profile' && <ProfileView profile={profile} onUpdate={setProfile} />}
              {activeTab === 'schedule' && <ScheduleView profile={profile} onActivity={() => addExp(10)} />}
              {activeTab === 'videosign' && <VideoSignView profile={profile} onActivity={() => addExp(40)} />}
              {activeTab === 'secret' && <SecretRomanceView profile={profile} onActivity={() => addExp(12)} />}
              {activeTab === 'concert' && <ConcertView profile={profile} onActivity={() => addExp(35)} />}
              {activeTab === 'body' && <BodyConditionView profile={profile} onActivity={() => addExp(8)} />}
              {activeTab === 'live' && <LiveStreamView profile={profile} onActivity={() => addExp(30)} />}
            </main>
          </div>
        )}
      </div>
    </div>
  )
}

function HomeScreen({ profile, onOpenApp, currentTime, kakaoUnread = 0 }: { profile: Profile, onOpenApp: (app: string) => void, currentTime: Date, kakaoUnread?: number }) {
  return (
    <div className="h-full ins-page flex flex-col items-center px-4 sm:px-6 pt-11 sm:pt-[3.25rem] pb-4 safe-bottom relative overflow-hidden">
      <div className="text-center mb-8 sm:mb-10 flex-shrink-0">
        <div className="text-[clamp(3.25rem,17vw,4.5rem)] font-extralight text-pink-950/90 leading-none tracking-tighter tabular-nums">
          {format(currentTime, 'HH:mm')}
        </div>
        <div className="text-sm sm:text-[15px] font-normal text-pink-400/90 mt-1.5 sm:mt-2">
          {format(currentTime, 'M月d日 EEEE', { locale: zhCN })}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-x-2 gap-y-4 sm:gap-x-4 sm:gap-y-5 w-full max-w-full px-1 sm:px-2 flex-1 content-start pt-5">
        <AppIcon icon={<HomeAppIcon icon={Share2} />} label="微博" onClick={() => onOpenApp('weibo')} />
        <AppIcon icon={<HomeAppIcon icon={Instagram} />} label="Ins" onClick={() => onOpenApp('ins')} />
        <AppIcon icon={<HomeAppIcon icon={MessageCircle} />} label="泡泡" onClick={() => onOpenApp('bubble')} />
        <AppIcon icon={<HomeAppIcon icon={MessageSquare} />} label="KakaoTalk" badge={kakaoUnread} onClick={() => onOpenApp('letters')} />
        <AppIcon icon={<HomeAppIcon icon={TrendingUp} />} label="热搜" onClick={() => onOpenApp('hot')} />
        <AppIcon icon={<HomeAppIcon icon={Calendar} />} label="行程" onClick={() => onOpenApp('schedule')} />
        <AppIcon icon={<HomeAppIcon icon={User} />} label="我的" onClick={() => onOpenApp('profile')} />
        <AppIcon icon={<HomeAppIcon icon={Video} />} label="签售" onClick={() => onOpenApp('videosign')} />
        <AppIcon icon={<HomeAppIcon icon={HeartHandshake} />} label="秘密恋爱" onClick={() => onOpenApp('secret')} />
        <AppIcon icon={<HomeAppIcon icon={Mic2} />} label="演唱会" onClick={() => onOpenApp('concert')} />
        <AppIcon icon={<HomeAppIcon icon={HeartPulse} />} label="身体" onClick={() => onOpenApp('body')} />
        <AppIcon icon={<HomeAppIcon icon={MonitorPlay} />} label="直播" onClick={() => onOpenApp('live')} />
      </div>
    </div>
  )
}

function HomeAppIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="w-[min(13vw,52px)] h-[min(13vw,52px)] min-w-[44px] min-h-[44px] mx-auto rounded-2xl bg-gradient-to-br from-white to-pink-50 border border-pink-100/90 shadow-sm shadow-pink-100/40 flex items-center justify-center">
      <Icon className="text-pink-600/90 w-[55%] h-[55%]" strokeWidth={1.75} />
    </div>
  )
}

function AppIcon({ icon, label, onClick, badge }: { icon: React.ReactNode, label: string, onClick: () => void, badge?: number }) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center gap-1 group active:scale-95 transition-transform"
    >
      <div className="relative">
        {icon}
        {badge != null && badge > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 bg-pink-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow-sm">
            {badge > 99 ? '99+' : badge}
          </span>
        )}
      </div>
      <span className="text-[9px] font-medium text-pink-400/90">{label}</span>
    </button>
  )
}

// --- Components ---

function ProfileSetup({ onComplete }: { onComplete: (p: Profile) => void }) {
  const [step, setStep] = useState<1 | 2>(1)
  const [name, setName] = useState('')
  const [fanName, setFanName] = useState('')
  const [age, setAge] = useState('20')
  const [country, setCountry] = useState('韩国')
  const [company, setCompany] = useState<Agency>('SM')
  const [mbti, setMbti] = useState('')
  const [gender, setGender] = useState<Gender>('female')
  const [followers, setFollowers] = useState('10000')
  const [debutYears, setDebutYears] = useState('1')
  const [careerType, setCareerType] = useState<CareerType>('group')

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim() && fanName.trim()) setStep(2)
  }

  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault()
    const ageNum = parseInt(age, 10)
    const followersNum = parseInt(followers, 10)
    const debutNum = parseInt(debutYears, 10)
    if (
      !country.trim()
      || Number.isNaN(ageNum) || ageNum < 14 || ageNum > 45
      || Number.isNaN(followersNum) || followersNum < 0
      || Number.isNaN(debutNum) || debutNum < 0 || debutNum > 30
    ) return
    onComplete(normalizeProfile({
      name: name.trim(),
      fanName: fanName.trim(),
      avatar: '',
      level: 1,
      exp: 0,
      followers: followersNum,
      age: ageNum,
      country: country.trim(),
      company,
      mbti: mbti || undefined,
      gender,
      debutYears: debutNum,
      careerType,
    }))
  }

  return (
    <div className="h-full min-h-0 ins-page flex flex-col p-4 safe-x safe-bottom font-sans overflow-y-auto">
      <div className="w-full max-w-full flex-1 flex flex-col py-5 pt-4">
        <div className="flex flex-col items-center mb-6">
          <h2 className="text-[26px] font-black text-slate-900 tracking-tight">爱豆模拟器</h2>
          <p className="text-pink-400/90 text-sm font-medium mt-1">
            {step === 1 ? '第一步 · 艺名与粉丝名' : '第二步 · 基本信息'}
          </p>
          <div className="flex gap-2 mt-4">
            <span className={cn('h-1 w-10 rounded-full', step >= 1 ? 'bg-pink-400' : 'bg-pink-100')} />
            <span className={cn('h-1 w-10 rounded-full', step >= 2 ? 'bg-pink-400' : 'bg-pink-100')} />
          </div>
        </div>

        {step === 1 ? (
          <form onSubmit={handleStep1} className="space-y-4 flex-1 flex flex-col">
            <div className="ins-card overflow-hidden divide-y divide-pink-50">
              <div className="px-4 py-3.5 flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-800 w-16 shrink-0">艺名</span>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-sm text-slate-700 placeholder:text-slate-300"
                  placeholder="舞台艺名"
                  required
                />
              </div>
              <div className="px-4 py-3.5 flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-800 w-16 shrink-0">粉丝名</span>
                <input
                  type="text"
                  value={fanName}
                  onChange={e => setFanName(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-sm text-slate-700 placeholder:text-slate-300"
                  placeholder="粉丝专属称呼"
                  required
                />
              </div>
            </div>
            <button type="submit" className="w-full ins-btn-primary py-3.5 text-base active:scale-[0.98] mt-auto">
              下一步
            </button>
          </form>
        ) : (
          <form onSubmit={handleStep2} className="space-y-4 flex-1 flex flex-col">
            <div className="ins-card p-4 space-y-4">
              <div>
                <label className="text-xs font-semibold text-pink-500 mb-2 block">性别</label>
                <div className="grid grid-cols-2 gap-2">
                  {([['female', '女'], ['male', '男']] as const).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setGender(value)}
                      className={cn(
                        'py-2.5 rounded-xl text-sm font-semibold border transition-all',
                        gender === value
                          ? 'bg-pink-50 border-pink-300 text-pink-600'
                          : 'bg-white border-pink-100 text-slate-500'
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-slate-800 w-14 shrink-0">年龄</label>
                <input
                  type="number"
                  min={14}
                  max={45}
                  value={age}
                  onChange={e => setAge(e.target.value)}
                  className="flex-1 ins-input px-4 py-2.5"
                  required
                />
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-slate-800 w-14 shrink-0">国家</label>
                <input
                  type="text"
                  value={country}
                  onChange={e => setCountry(e.target.value)}
                  className="flex-1 ins-input px-4 py-2.5"
                  placeholder="如：韩国、中国、日本"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-pink-500 mb-2 block">活动形式</label>
                <div className="grid grid-cols-2 gap-2">
                  {([['solo', 'SOLO'], ['group', '团体']] as const).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setCareerType(value)}
                      className={cn(
                        'py-2.5 rounded-xl text-sm font-semibold border transition-all',
                        careerType === value
                          ? 'bg-pink-50 border-pink-300 text-pink-600'
                          : 'bg-white border-pink-100 text-slate-500'
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-slate-800 w-14 shrink-0">出道</label>
                <div className="flex-1 flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    max={30}
                    value={debutYears}
                    onChange={e => setDebutYears(e.target.value)}
                    className="flex-1 ins-input px-4 py-2.5"
                    required
                  />
                  <span className="text-sm text-slate-500 shrink-0">年</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-slate-800 w-14 shrink-0">粉丝</label>
                <div className="flex-1">
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={followers}
                    onChange={e => setFollowers(e.target.value)}
                    className="w-full ins-input px-4 py-2.5"
                    placeholder="10000"
                    required
                  />
                  <p className="text-[10px] text-pink-400/80 mt-1">
                    当前约 {formatFollowersCount(parseInt(followers, 10) || 0)} 粉丝
                  </p>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-pink-500 mb-2 block">所属公司</label>
                <div className="grid grid-cols-4 gap-2">
                  {AGENCIES.map(a => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setCompany(a)}
                      className={cn(
                        'py-2 rounded-xl text-xs font-bold border transition-all',
                        company === a
                          ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white border-transparent shadow-sm'
                          : 'bg-white border-pink-100 text-slate-600'
                      )}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-pink-500 mb-2 block">
                  MBTI <span className="text-slate-400 font-normal">（选填）</span>
                </label>
                <select
                  value={mbti}
                  onChange={e => setMbti(e.target.value)}
                  className="w-full ins-input px-4 py-2.5 text-sm appearance-none"
                >
                  <option value="">暂不填写</option>
                  {MBTI_OPTIONS.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-2 mt-auto">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 py-3.5 rounded-full border border-pink-200 text-pink-500 font-semibold text-sm active:scale-[0.98]"
              >
                上一步
              </button>
              <button type="submit" className="flex-[2] ins-btn-primary py-3.5 text-base active:scale-[0.98]">
                进入系统
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

const WEIBO_FAN_TAG_META: Record<WeiboFanTag, { label: string; className: string }> = {
  momo: { label: '嬷嬷', className: 'bg-pink-500/90 text-white' },
  duwei: { label: '毒唯', className: 'bg-rose-500/90 text-white' },
  fuwei: { label: '抚慰', className: 'bg-violet-500/90 text-white' },
  yitiji: { label: '一体机', className: 'bg-sky-500/90 text-white' },
}

const WEIBO_FAN_TAG_POOL: WeiboFanTag[] = ['momo', 'duwei', 'fuwei', 'yitiji']

const WEIBO_COMMENT_LINES = [
  '今天的你也很棒！我们永远爱你！',
  '这套穿搭太绝了，已存图当壁纸',
  '恩系女孩今天也要开心呀～',
  '路人转粉，气质真的绝',
  '姐姐多发点，爱看！',
  '永远支持你，走花路！',
]

function formatWeiboTime(ts: number) {
  const diff = Date.now() - ts
  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`
  return format(new Date(ts), 'M月d日', { locale: zhCN })
}

function pickWeiboFanTag(): WeiboFanTag {
  return WEIBO_FAN_TAG_POOL[Math.floor(Math.random() * WEIBO_FAN_TAG_POOL.length)]
}

function stableWeiboFanTag(id: string): WeiboFanTag {
  const n = id.split('').reduce((a, ch) => a + ch.charCodeAt(0), 0)
  return WEIBO_FAN_TAG_POOL[n % WEIBO_FAN_TAG_POOL.length]
}

function generateWeiboComments(): Comment[] {
  const count = 18 + Math.floor(Math.random() * 8)
  return Array.from({ length: count }).map((_, i) => {
    const tag = pickWeiboFanTag()
    const meta = WEIBO_FAN_TAG_META[tag]
    return {
      id: `wc-${Date.now()}-${i}-${Math.floor(Math.random() * 10000)}`,
      user: `${getRandomFan()}的${meta.label}`,
      content: WEIBO_COMMENT_LINES[Math.floor(Math.random() * WEIBO_COMMENT_LINES.length)],
      timestamp: Date.now() - i * 45000,
      fanTag: tag,
    }
  })
}

function compressImageToDataUrl(file: File, maxSize = 640, quality = 0.7): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('not an image'))
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        let { width, height } = img
        const scale = Math.min(1, maxSize / Math.max(width, height))
        width = Math.round(width * scale)
        height = Math.round(height * scale)
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('canvas'))
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.onerror = () => reject(new Error('load failed'))
      img.src = reader.result as string
    }
    reader.onerror = () => reject(new Error('read failed'))
    reader.readAsDataURL(file)
  })
}

function normalizeWeiboPost(post: WeiboPost): WeiboPost {
  return {
    ...post,
    images: post.images ?? [],
    likes: post.likes ?? 0,
    reposts: post.reposts ?? 0,
    comments: (post.comments ?? []).map(c => ({
      ...c,
      fanTag: c.fanTag ?? stableWeiboFanTag(c.id),
    })),
  }
}

function WeiboFanAvatar({ name, size = 'sm' }: { name: string; size?: 'sm' | 'xs' }) {
  const hue = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % 360
  return (
    <div
      className={cn(
        'rounded-full shrink-0 flex items-center justify-center font-bold text-white',
        size === 'xs' ? 'w-5 h-5 text-[8px]' : 'w-6 h-6 text-[9px]',
      )}
      style={{ background: `hsl(${hue} 55% 65%)` }}
    >
      {name.slice(0, 1)}
    </div>
  )
}

function WeiboCommentRow({ comment }: { comment: Comment }) {
  const tagMeta = comment.fanTag ? WEIBO_FAN_TAG_META[comment.fanTag] : null
  return (
    <div className="flex gap-1.5 py-1.5 border-b border-neutral-100/80 last:border-0">
      <WeiboFanAvatar name={comment.user} size="xs" />
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[11px] font-semibold text-neutral-800 truncate max-w-[50%]">{comment.user}</span>
          {tagMeta && (
            <span className={cn('text-[8px] font-bold px-1 py-px rounded', tagMeta.className)}>
              {tagMeta.label}
            </span>
          )}
        </div>
        <p className="text-[10px] text-slate-500 leading-snug mt-0.5">{comment.content}</p>
      </div>
    </div>
  )
}

function WeiboPostMedia({ post }: { post: WeiboPost }) {
  const p = normalizeWeiboPost(post)
  if (p.images[0]) {
    return (
      <img src={p.images[0]} alt="" className="w-full max-h-44 object-cover rounded-lg" />
    )
  }
  if (p.stickerEmoji) {
    return (
      <div className="w-full max-h-36 rounded-lg bg-gradient-to-br from-pink-50 via-white to-rose-50 border border-pink-100/60 flex items-center justify-center py-6">
        <span className="text-5xl leading-none" role="img" aria-hidden>{p.stickerEmoji}</span>
      </div>
    )
  }
  return null
}

function WeiboPostCard({ post, profile }: { post: WeiboPost; profile: Profile }) {
  const p = normalizeWeiboPost(post)
  const hasMedia = Boolean(p.stickerEmoji) || (p.images?.length ?? 0) > 0
  const showCaption = Boolean(p.content.trim()) && p.content !== '分享图片'

  return (
    <article className="ins-card mx-2 mb-2 overflow-hidden">
      <div className="px-2.5 pt-2 flex items-center gap-2">
        <div className="p-px bg-pink-100 rounded-full shrink-0">
          {profile.avatar ? (
            <img src={profile.avatar} alt="" className="w-7 h-7 rounded-full border border-white object-cover" />
          ) : (
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center text-[10px] font-bold text-white">
              {profile.name.slice(0, 1)}
            </div>
          )}
        </div>
        <div className="min-w-0">
          <div className="text-xs font-semibold text-neutral-900 leading-tight">{profile.name}</div>
          <div className="text-[10px] text-neutral-400">{formatWeiboTime(p.timestamp)}</div>
        </div>
      </div>

      {showCaption && (
        <p className="px-2.5 pt-1.5 text-xs text-slate-600 leading-snug whitespace-pre-wrap">{p.content}</p>
      )}

      {hasMedia && (
        <div className="px-2.5 pt-1.5">
          <WeiboPostMedia post={p} />
        </div>
      )}

      <div className="mx-2.5 mt-1.5 flex items-center gap-4 px-0.5 py-1 text-[10px] text-slate-400">
        <span className="flex items-center gap-1">
          <Heart size={14} className="text-pink-500 fill-pink-500 shrink-0" />
          <span className="tabular-nums text-pink-500 font-semibold">{formatFollowersCount(p.likes)}</span>
        </span>
        <span className="flex items-center gap-1">
          <MessageCircle size={13} className="text-neutral-400 shrink-0" />
          <span className="tabular-nums text-slate-500">{p.comments.length}</span>
        </span>
        <span className="flex items-center gap-1">
          <Repeat2 size={13} className="text-sky-400 shrink-0" />
          <span className="tabular-nums text-slate-500">{p.reposts >= 10000 ? formatFollowersCount(p.reposts) : p.reposts.toLocaleString('zh-CN')}</span>
        </span>
      </div>

      {p.comments.length > 0 && (
        <div className="mx-2.5 mb-2 mt-0.5 px-2 rounded-lg bg-neutral-50 border border-neutral-100/80">
          {p.comments.slice(0, 5).map(c => (
            <WeiboCommentRow key={c.id} comment={c} />
          ))}
          {p.comments.length > 5 && (
            <p className="text-center text-[10px] text-neutral-400 py-1">查看全部 {p.comments.length} 条评论</p>
          )}
        </div>
      )}
    </article>
  )
}

function WeiboView({ profile, onActivity }: { profile: Profile, onActivity: () => void }) {
  const [posts, setPosts] = useLocalStorage<WeiboPost[]>('weibo_posts', [])
  const [showCompose, setShowCompose] = useState(false)
  const [caption, setCaption] = useState('')
  const [selectedSticker, setSelectedSticker] = useState<string | null>(null)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [imageLoading, setImageLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const resetCompose = () => {
    setCaption('')
    setSelectedSticker(null)
    setUploadedImage(null)
    setImageLoading(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const closeCompose = () => {
    setShowCompose(false)
    resetCompose()
  }

  const handleImagePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageLoading(true)
    try {
      const dataUrl = await compressImageToDataUrl(file)
      setUploadedImage(dataUrl)
      setSelectedSticker(null)
    } catch {
      alert('图片加载失败，请换一张较小的图片重试')
    } finally {
      setImageLoading(false)
    }
  }

  const canPost = Boolean(caption.trim() || selectedSticker || uploadedImage)

  const handlePost = () => {
    if (!canPost) return
    const post: WeiboPost = {
      id: Date.now().toString(),
      content: caption.trim() || (uploadedImage ? '分享图片' : `${selectedSticker} 的日常分享`),
      images: uploadedImage ? [uploadedImage] : [],
      stickerEmoji: !uploadedImage && selectedSticker ? selectedSticker : undefined,
      timestamp: Date.now(),
      likes: 0,
      comments: [],
      reposts: 0,
    }
    setPosts(prev => [post, ...prev])
    closeCompose()
    onActivity()

    setTimeout(() => {
      setPosts(current => current.map(p => {
        if (p.id !== post.id) return p
        return {
          ...p,
          likes: Math.floor(Math.random() * 200000) + 80000,
          comments: generateWeiboComments(),
          reposts: Math.floor(Math.random() * 20000) + 5000,
        }
      }))
    }, 2000)
  }

  return (
    <div className="relative min-h-full pb-20 pt-0.5">
      {posts.length === 0 ? (
        <div className="px-4 py-10 text-center">
          <p className="text-neutral-400 text-xs">还没有微博</p>
          <p className="text-neutral-300 text-[10px] mt-1">点右下角发布</p>
        </div>
      ) : (
        <div>
          {posts.map(post => (
            <WeiboPostCard key={post.id} post={post} profile={profile} />
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setShowCompose(true)}
        className="ins-btn-primary fixed bottom-6 right-4 z-20 w-11 h-11 rounded-full flex items-center justify-center active:scale-95 transition-transform shadow-md shadow-pink-200/50"
        aria-label="发微博"
      >
        <Plus size={22} strokeWidth={2.5} />
      </button>

      {showCompose && (
        <div className="fixed inset-0 z-30 flex flex-col justify-end bg-black/30" onClick={closeCompose}>
          <div
            className="bg-white rounded-t-2xl border-t border-pink-100 p-3 pb-6 safe-bottom max-h-[80vh] overflow-y-auto shadow-xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-2">
              <button type="button" onClick={closeCompose} className="text-neutral-400 text-xs">取消</button>
              <span className="text-neutral-900 font-semibold text-xs">发微博</span>
              <button
                type="button"
                onClick={handlePost}
                disabled={!canPost}
                className="text-xs font-bold text-pink-500 disabled:text-neutral-300"
              >
                发送
              </button>
            </div>
            <textarea
              value={caption}
              onChange={e => setCaption(e.target.value)}
              placeholder="分享新鲜事…"
              className="w-full bg-neutral-50 rounded-lg p-2 text-neutral-800 text-xs resize-none h-16 outline-none focus:ring-1 focus:ring-pink-200 placeholder:text-neutral-400"
            />

            <div className="mt-2 flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImagePick}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={imageLoading}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-pink-50 text-pink-600 text-[10px] font-semibold border border-pink-100 active:bg-pink-100 disabled:opacity-50"
              >
                <ImagePlus size={12} />
                {imageLoading ? '处理中…' : '本地图片'}
              </button>
              {uploadedImage && (
                <button
                  type="button"
                  onClick={() => {
                    setUploadedImage(null)
                    if (fileInputRef.current) fileInputRef.current.value = ''
                  }}
                  className="text-[10px] text-neutral-400 flex items-center gap-0.5"
                >
                  <X size={10} /> 移除图片
                </button>
              )}
            </div>

            {uploadedImage && (
              <div className="mt-2 relative rounded-lg overflow-hidden border border-pink-100 max-h-28">
                <img src={uploadedImage} alt="" className="w-full h-28 object-cover" />
              </div>
            )}

            <p className="text-[9px] text-neutral-400 mt-2 mb-1">或选表情配图</p>
            <div className="grid grid-cols-10 gap-1 mb-2">
              {INS_STICKERS.map(emoji => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => {
                    setSelectedSticker(emoji)
                    setUploadedImage(null)
                    if (fileInputRef.current) fileInputRef.current.value = ''
                  }}
                  className={cn(
                    'aspect-square rounded-lg text-base flex items-center justify-center transition-all',
                    selectedSticker === emoji && !uploadedImage ? 'bg-pink-100 ring-1 ring-pink-400' : 'bg-pink-50/80 active:bg-pink-100',
                  )}
                >
                  {emoji}
                </button>
              ))}
            </div>
            <p className="text-[9px] text-pink-500 font-medium flex items-center gap-1">
              <Zap size={10} className="fill-pink-400" /> 发布 +20 EXP
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

const INS_STICKERS = [
  '✨', '💕', '🌸', '🎤', '💃', '😊', '🥰', '😎',
  '🔥', '⭐', '🌙', '☀️', '🎀', '💖', '🦋', '🌈',
  '🎵', '📸', '💫', '🍀', '🐰', '🐱', '👑', '💜',
] as const

function getInsPostType(post: InsPost): InsPostType {
  if (post.type) return post.type
  return post.imageUrl || post.stickerEmoji ? 'photo' : 'text'
}

function InsPhotoDisplay({ post, size = 'grid' }: { post: InsPost; size?: 'grid' | 'detail' }) {
  const emojiClass = size === 'detail' ? 'text-[120px] leading-none' : 'text-4xl sm:text-5xl leading-none'
  if (post.stickerEmoji) {
    return (
      <div className={cn(
        'w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-rose-50',
        size === 'detail' && 'aspect-square border-b border-neutral-100'
      )}>
        <span className={emojiClass} role="img" aria-label="sticker">{post.stickerEmoji}</span>
      </div>
    )
  }
  if (post.imageUrl) {
    return (
      <img
        src={post.imageUrl}
        alt=""
        className={cn('w-full object-cover', size === 'detail' ? 'aspect-square' : 'h-full')}
      />
    )
  }
  return (
    <div className="w-full h-full bg-neutral-50 p-2 flex items-center justify-center border border-neutral-100">
      <p className="text-[10px] text-slate-600 line-clamp-5 leading-relaxed text-center font-medium">
        {post.caption}
      </p>
    </div>
  )
}

function normalizeInsPost(post: InsPost): InsPost {
  const normalizeComment = (c: Comment): Comment => ({
    ...c,
    replies: (c.replies ?? []).map(normalizeComment),
  })
  return {
    ...post,
    type: getInsPostType(post),
    likes: post.likes ?? 0,
    reposts: post.reposts ?? 0,
    comments: (post.comments ?? []).map(normalizeComment),
  }
}

function countInsComments(comments: Comment[]): number {
  return comments.reduce((sum, c) => sum + 1 + countInsComments(c.replies ?? []), 0)
}

function findInsComment(comments: Comment[], id: string): Comment | null {
  for (const c of comments) {
    if (c.id === id) return c
    if (c.replies?.length) {
      const found = findInsComment(c.replies, id)
      if (found) return found
    }
  }
  return null
}

function addInsReply(comments: Comment[], parentId: string, reply: Comment): Comment[] {
  return comments.map(c => {
    if (c.id === parentId) {
      return { ...c, replies: [...(c.replies ?? []), reply] }
    }
    if (c.replies?.length) {
      return { ...c, replies: addInsReply(c.replies, parentId, reply) }
    }
    return c
  })
}

function generateInsComments(): Comment[] {
  const count = 32 + Math.floor(Math.random() * 28)
  return Array.from({ length: count }).map((_, i) => {
    const id = `ic-${Date.now()}-${i}-${Math.floor(Math.random() * 10000)}`
    const replyCount = Math.random() > 0.45 ? Math.floor(Math.random() * 6) + 1 : 0
    const replies = replyCount > 0
      ? Array.from({ length: replyCount }).map((_, j) => ({
          id: `${id}-r-${j}`,
          user: getRandomFan(),
          content: getRandomComment(),
          timestamp: Date.now() - i * 60000 - j * 15000,
        }))
      : undefined
    return {
      id,
      user: getRandomFan(),
      content: getRandomComment(),
      timestamp: Date.now() - i * 60000,
      replies,
    }
  })
}

function InsView({ profile, onActivity }: { profile: Profile, onActivity: () => void }) {
  const [posts, setPosts] = useLocalStorage<InsPost[]>('ins_posts', [])
  const [showCompose, setShowCompose] = useState(false)
  const [postType, setPostType] = useState<InsPostType>('photo')
  const [selectedSticker, setSelectedSticker] = useState<string | null>(null)
  const [caption, setCaption] = useState('')
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null)
  const [commentInput, setCommentInput] = useState('')
  const [replyToId, setReplyToId] = useState<string | null>(null)

  const rawSelected = selectedPostId ? posts.find(p => p.id === selectedPostId) : null
  const selectedPost = rawSelected ? normalizeInsPost(rawSelected) : null

  const simulateEngagement = (postId: string) => {
    setTimeout(() => {
      setPosts(current => current.map(p => {
        if (p.id !== postId) return p
        return {
          ...p,
          likes: Math.floor(Math.random() * 8000) + 500,
          reposts: Math.floor(Math.random() * 500) + 50,
          comments: generateInsComments(),
        }
      }))
    }, 1500)
  }

  const handlePublish = () => {
    const base = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      likes: 0,
      reposts: 0,
      comments: [] as InsPost['comments'],
    }

    if (postType === 'photo') {
      if (!selectedSticker) return
      const post: InsPost = {
        ...base,
        type: 'photo',
        stickerEmoji: selectedSticker,
        caption: caption.trim() || `${selectedSticker} 的日常`,
      }
      setPosts(prev => [post, ...prev])
      simulateEngagement(post.id)
    } else {
      const text = caption.trim()
      if (!text) return
      const post: InsPost = {
        ...base,
        type: 'text',
        caption: text,
      }
      setPosts(prev => [post, ...prev])
      simulateEngagement(post.id)
    }

    setSelectedSticker(null)
    setCaption('')
    setShowCompose(false)
    onActivity()
  }

  const handleAddComment = () => {
    if (!selectedPostId || !commentInput.trim()) return
    const replyingToFanId = replyToId
    const fanComment = replyingToFanId && selectedPost
      ? findInsComment(selectedPost.comments, replyingToFanId)
      : null
    const newComment: Comment = {
      id: `ic-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      user: profile.name,
      content: commentInput.trim(),
      timestamp: Date.now(),
    }
    setPosts(prev => prev.map(p => {
      if (p.id !== selectedPostId) return p
      const normalized = normalizeInsPost(p)
      return {
        ...normalized,
        comments: replyingToFanId
          ? addInsReply(normalized.comments, replyingToFanId, newComment)
          : [...normalized.comments, newComment],
      }
    }))
    setCommentInput('')
    setReplyToId(null)

    if (replyingToFanId && fanComment && fanComment.user !== profile.name) {
      scheduleInsFanExcitedReplies(
        setPosts,
        selectedPostId,
        newComment.id,
        fanComment.user,
      )
    }
  }

  const renderInsComment = (c: Comment, depth = 0) => (
    <div key={c.id} className={cn(depth > 0 && 'ml-4 pl-3 border-l-2 border-neutral-200')}>
      <div className="py-1.5">
        <span className="font-semibold text-neutral-900 text-xs">{c.user}</span>
        <span className="text-slate-600 text-xs ml-1">{c.content}</span>
        <div className="flex items-center gap-3 mt-0.5">
          <span className="text-[9px] text-slate-300">
            {new Date(c.timestamp).toLocaleString('zh-CN')}
          </span>
          <button
            type="button"
            onClick={() => setReplyToId(c.id)}
            className="text-[9px] font-semibold text-neutral-500 active:opacity-60"
          >
            回复
          </button>
        </div>
      </div>
      {(c.replies ?? []).map(r => renderInsComment(r, depth + 1))}
    </div>
  )

  const totalComments = selectedPost ? countInsComments(selectedPost.comments) : 0
  const replyTarget = selectedPost && replyToId
    ? findInsComment(selectedPost.comments, replyToId)
    : null

  if (selectedPost) {
    const type = getInsPostType(selectedPost)
    return (
      <div className="flex flex-col min-h-full bg-white">
        <div className="px-3 py-2.5 border-b border-neutral-200 flex items-center gap-2 sticky top-0 bg-white z-10">
          <button
            type="button"
            onClick={() => { setSelectedPostId(null); setCommentInput(''); setReplyToId(null) }}
            className="p-1 text-neutral-800 active:opacity-50"
          >
            <ChevronLeft size={22} />
          </button>
          <span className="text-sm font-bold text-slate-800">帖子</span>
        </div>

        {type === 'photo' && (selectedPost.stickerEmoji || selectedPost.imageUrl) ? (
          <InsPhotoDisplay post={selectedPost} size="detail" />
        ) : (
          <div className="w-full aspect-square bg-neutral-50 p-6 flex items-center justify-center border-b border-neutral-100">
            <p className="text-sm text-slate-700 leading-relaxed text-center font-medium whitespace-pre-wrap">
              {selectedPost.caption}
            </p>
          </div>
        )}

        <div className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center">
              <div className="text-[10px] font-semibold text-pink-600">
                {profile.name.slice(0, 1)}
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold text-neutral-900">{profile.name}</div>
              <div className="text-[10px] text-neutral-400">
                {new Date(selectedPost.timestamp).toLocaleString('zh-CN')}
              </div>
            </div>
          </div>

          {type === 'photo' && (
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{selectedPost.caption}</p>
          )}

          <div className="flex justify-around py-3 border-y border-neutral-100 text-slate-500">
            <div className="flex flex-col items-center gap-0.5">
              <Heart size={20} className="text-pink-500" fill="currentColor" />
              <span className="text-xs font-semibold text-pink-500 tabular-nums">{selectedPost.likes.toLocaleString('zh-CN')}</span>
              <span className="text-[9px] text-slate-400">点赞</span>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <MessageSquare size={20} className="text-slate-600" />
              <span className="text-xs font-bold text-slate-700 tabular-nums">{totalComments.toLocaleString('zh-CN')}</span>
              <span className="text-[9px] text-slate-400">评论</span>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <Repeat2 size={20} className="text-slate-600" />
              <span className="text-xs font-bold text-slate-700 tabular-nums">{selectedPost.reposts.toLocaleString('zh-CN')}</span>
              <span className="text-[9px] text-slate-400">转发</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-bold text-slate-500 sticky top-0 bg-white py-1">
              全部评论 {totalComments}
            </div>
            {selectedPost.comments.length > 0 ? (
              <div className="max-h-[42vh] overflow-y-auto scrollbar-hide pr-1">
                {selectedPost.comments.map(c => renderInsComment(c))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 py-4 text-center">还没有评论，来做第一个吧～</p>
            )}
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-neutral-200 safe-bottom">
          {replyTarget && (
            <div className="px-3 pt-2 flex items-center justify-between text-[10px]">
              <span className="text-neutral-600 truncate">回复 @{replyTarget.user}</span>
              <button type="button" onClick={() => setReplyToId(null)} className="text-slate-400 shrink-0 ml-2">取消</button>
            </div>
          )}
          <div className="px-3 py-2 flex gap-2">
            <input
              type="text"
              value={commentInput}
              onChange={e => setCommentInput(e.target.value)}
              placeholder={replyTarget ? `回复 @${replyTarget.user}…` : '写评论…'}
              className="flex-1 min-w-0 px-3 py-1.5 bg-neutral-100 rounded-full text-xs outline-none"
              onKeyDown={e => e.key === 'Enter' && handleAddComment()}
            />
            <button
              type="button"
              onClick={handleAddComment}
              className="px-3 py-1.5 ins-btn-primary text-xs active:scale-95"
            >
              发送
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-0">
      <div className="px-4 py-3 flex justify-between items-center bg-white border-b border-neutral-200 sticky top-0 z-10">
        <div>
          <span className="font-semibold text-neutral-900 block text-sm">{profile.name}</span>
          <span className="text-[10px] text-pink-400 font-medium">@{profile.fanName}</span>
        </div>
        <button
          type="button"
          onClick={() => setShowCompose(v => !v)}
          className="text-neutral-800 active:scale-90 transition-all"
        >
          <PlusCircle size={30} className={showCompose ? 'rotate-45 transition-transform' : ''} />
        </button>
      </div>

      {showCompose && (
        <div className="p-4 bg-white border-b border-neutral-200 space-y-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => { setPostType('photo'); setCaption('') }}
              className={cn(
                'flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all',
                postType === 'photo'
                  ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm'
                  : 'bg-pink-50 text-pink-400'
              )}
            >
              <Instagram size={14} /> 发照片
            </button>
            <button
              type="button"
              onClick={() => { setPostType('text'); setSelectedSticker(null) }}
              className={cn(
                'flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all',
                postType === 'text'
                  ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm'
                  : 'bg-pink-50 text-pink-400'
              )}
            >
              <MessageSquare size={14} /> 发文字
            </button>
          </div>

          {postType === 'photo' ? (
            <>
              <div>
                <p className="text-xs font-semibold text-pink-500 mb-2">选择小表情（必选）</p>
                <div className="grid grid-cols-8 gap-1.5 p-2 bg-pink-50/50 rounded-xl border border-pink-100 max-h-[140px] overflow-y-auto scrollbar-hide">
                  {INS_STICKERS.map(emoji => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setSelectedSticker(emoji)}
                      className={cn(
                        'aspect-square rounded-lg text-xl flex items-center justify-center transition-all active:scale-95',
                        selectedSticker === emoji
                          ? 'bg-white ring-2 ring-pink-400 shadow-sm scale-105'
                          : 'bg-white/80 hover:bg-white'
                      )}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
              {selectedSticker && (
                <div className="flex items-center justify-center py-4 rounded-xl bg-gradient-to-br from-pink-50 to-white border border-pink-100">
                  <span className="text-5xl">{selectedSticker}</span>
                </div>
              )}
              <input
                type="text"
                value={caption}
                onChange={e => setCaption(e.target.value)}
                placeholder="配文（选填）…"
                className="w-full px-3 py-2 ins-input text-xs"
              />
            </>
          ) : (
            <textarea
              value={caption}
              onChange={e => setCaption(e.target.value)}
              placeholder="写下你想分享的文字…"
              className="w-full px-3 py-2 bg-neutral-100 rounded-xl text-xs outline-none resize-none h-24"
            />
          )}

          <button
            type="button"
            onClick={handlePublish}
            disabled={(postType === 'text' && !caption.trim()) || (postType === 'photo' && !selectedSticker)}
            className="w-full py-2.5 ins-btn-primary text-sm active:scale-[0.98] disabled:opacity-40"
          >
            发布
          </button>
        </div>
      )}

      <div className="grid grid-cols-3 gap-0.5 bg-neutral-100 p-0.5">
        {posts.length === 0 ? (
          <div className="col-span-3 py-16 text-center text-xs text-slate-400">
            还没有动态，点右上角发布吧～
          </div>
        ) : posts.map(post => {
          const normalized = normalizeInsPost(post)
          const type = getInsPostType(normalized)
          return (
            <button
              key={post.id}
              type="button"
              onClick={() => setSelectedPostId(post.id)}
              className="aspect-square bg-white relative group overflow-hidden active:opacity-90"
            >
              {type === 'photo' && (normalized.stickerEmoji || normalized.imageUrl) ? (
                <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                  <InsPhotoDisplay post={normalized} size="grid" />
                </div>
              ) : (
                <div className="w-full h-full bg-neutral-50 p-2 flex items-center justify-center border border-neutral-100">
                  <p className="text-[10px] text-slate-600 line-clamp-5 leading-relaxed text-center font-medium">
                    {normalized.caption}
                  </p>
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-2">
                <div className="flex items-center gap-3 text-xs font-bold">
                  <span className="flex items-center gap-0.5"><Heart size={14} fill="white" /> {normalized.likes}</span>
                  <span className="flex items-center gap-0.5"><MessageSquare size={14} /> {countInsComments(normalized.comments)}</span>
                  <span className="flex items-center gap-0.5"><Repeat2 size={14} /> {normalized.reposts}</span>
                </div>
              </div>
              {type === 'text' && (
                <div className="absolute top-1 right-1 w-5 h-5 bg-white/90 rounded flex items-center justify-center pointer-events-none">
                  <MessageSquare size={10} className="text-neutral-600" />
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

const BUBBLE_MESSAGE_CAP = 150

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let fanBubbleQueue = shuffleArray(FAN_BUBBLE_POOL);
let fanBubbleQueueIndex = 0;

function getNextFanBubble(): string {
  if (fanBubbleQueueIndex >= fanBubbleQueue.length) {
    fanBubbleQueue = shuffleArray(FAN_BUBBLE_POOL);
    fanBubbleQueueIndex = 0;
  }
  return fanBubbleQueue[fanBubbleQueueIndex++];
}

function getRandomFanBubble() {
  return getNextFanBubble();
}

function getRandomFanName() {
  return FAN_NAMES[Math.floor(Math.random() * FAN_NAMES.length)];
}

function BubbleView({ profile, onActivity }: { profile: Profile, onActivity: () => void }) {
  const [messages, setMessages] = useLocalStorage<BubbleMessage[]>('bubble_messages', [])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [onlineFans, setOnlineFans] = useState(() =>
    Math.min(9999, Math.max(380, Math.floor(profile.followers / 400) + 420 + Math.floor(Math.random() * 180)))
  )
  const scrollRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const onlineTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // 粉丝在线人数实时波动
  useEffect(() => {
    const scheduleOnlineTick = () => {
      const delay = 1200 + Math.random() * 2800
      onlineTimerRef.current = setTimeout(() => {
        setOnlineFans(prev => {
          const change = Math.floor(Math.random() * 31) - 12
          return Math.max(256, Math.min(9999, prev + change))
        })
        scheduleOnlineTick()
      }, delay)
    }
    scheduleOnlineTick()
    return () => {
      if (onlineTimerRef.current) clearTimeout(onlineTimerRef.current)
    }
  }, [])

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current;
      scrollContainer.scrollTo({
        top: scrollContainer.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages])

  // Continuous fast scrolling fan messages
  useEffect(() => {
    const scheduleNext = () => {
      const delay = 800 + Math.random() * 1200; // 0.8~2s random interval
      timerRef.current = setTimeout(() => {
        // Show typing indicator first
        setIsTyping(true);
        
        // "Type" for a bit, then send message
        const typingDuration = 400 + Math.random() * 800;
        setTimeout(() => {
          setIsTyping(false);
          
          const content = getNextFanBubble();
          const msg: BubbleMessage = {
            id: `fan-auto-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
            sender: 'fan',
            content,
            timestamp: Date.now(),
            fanName: getRandomFanName()
          }
          setMessages(prev => [...prev, msg].slice(-BUBBLE_MESSAGE_CAP));
          setOnlineFans(prev => Math.min(9999, prev + Math.floor(Math.random() * 5) + 1));
          
          // Schedule next
          scheduleNext();
        }, typingDuration);
      }, delay);
    };

    scheduleNext();
    return () => { if (timerRef.current) clearTimeout(timerRef.current); }
  }, [setMessages])

  const handleSend = () => {
    if (!input.trim()) return
    const now = Date.now();
    const msg: BubbleMessage = {
      id: `idol-${now}`,
      sender: 'idol',
      content: input,
      timestamp: now
    }
    setMessages(prev => [...prev, msg].slice(-BUBBLE_MESSAGE_CAP))
    setInput('')
    onActivity()
    setOnlineFans(prev => Math.min(9999, prev + Math.floor(Math.random() * 40) + 15))

    // Immediate excitement from fans when idol speaks
    setTimeout(() => {
      const fanMsgs: BubbleMessage[] = [
        { id: `fan-reply-${Date.now()}-1`, sender: 'fan', content: `啊啊啊${profile.name}竟然回我了！！😭`, timestamp: Date.now() + 100, fanName: getRandomFanName() },
        { id: `fan-reply-${Date.now()}-2`, sender: 'fan', content: `${getRandomFanBubble()}`, timestamp: Date.now() + 500, fanName: getRandomFanName() },
        { id: `fan-reply-${Date.now()}-3`, sender: 'fan', content: `天哪偶像翻牌了！！我要截图！！`, timestamp: Date.now() + 900, fanName: getRandomFanName() },
      ]
      setMessages(prev => [...prev, ...fanMsgs].slice(-BUBBLE_MESSAGE_CAP))
      setOnlineFans(prev => Math.min(9999, prev + Math.floor(Math.random() * 25) + 8))
    }, 1200)
  }

  return (
    <div className="flex flex-col h-full ins-page relative">
      <div className="px-4 py-2.5 bg-white/95 backdrop-blur border-b border-pink-100 flex items-center gap-2 z-10">
        <div className="w-7 h-7 rounded-full bg-pink-100 flex items-center justify-center text-[10px] font-semibold text-pink-600">
          {profile.name.slice(0, 1)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-semibold text-neutral-900 truncate">{profile.name}</div>
          <div className="flex items-center gap-1 text-[9px] text-neutral-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            {onlineFans.toLocaleString('zh-CN')} online
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-3 space-y-3 scrollbar-hide"
      >
        {messages.map(msg => (
          <div
            key={msg.id}
            className={cn(
              'flex flex-col max-w-[78%] animate-message-in',
              msg.sender === 'idol' ? 'items-end ml-auto' : 'items-start'
            )}
          >
            {msg.sender === 'fan' && (
              <span className="text-[9px] text-neutral-500 font-medium mb-1 px-1">
                {msg.fanName || profile.fanName}
              </span>
            )}
            <div
              className={cn(
                'px-3 py-2 rounded-2xl text-[13px] leading-relaxed',
                msg.sender === 'idol'
                  ? 'bg-pink-100 text-pink-950 rounded-br-md'
                  : 'bg-white text-neutral-800 border border-pink-100/80 rounded-bl-md shadow-sm'
              )}
            >
              {msg.content}
            </div>
            <span
              className={cn(
                'text-[9px] text-neutral-400 mt-1 px-1',
                msg.sender === 'idol' ? 'text-right' : 'text-left'
              )}
            >
              {msg.sender === 'idol' ? 'Read · ' : ''}
              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-neutral-200 rounded-2xl rounded-bl-md px-4 py-2.5 shadow-sm">
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white border-t border-pink-100 px-3 py-2 safe-bottom shrink-0">
        <div className="flex items-center gap-2 mb-2 text-pink-300">
          <PlusCircle size={20} strokeWidth={1.5} />
          <MessageSquare size={18} strokeWidth={1.5} />
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="say something..."
            className="flex-1 min-w-0 ins-input px-4 py-2.5 text-[13px]"
            onKeyDown={e => e.key === 'Enter' && handleSend()}
          />
          <button
            type="button"
            onClick={handleSend}
            className="text-neutral-800 p-2 active:opacity-50 shrink-0"
          >
            <Share2 size={20} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  )
}

const VIDEO_SIGN_WISHES = [
  '可以帮我在专辑上签名吗？',
  '等了好久终于见到你了！',
  '我紧张得手都在抖…',
  '永远支持你！',
  '能对我说一句加油吗？',
  '这张专我买了十张！',
  '你是我的心动来源！',
  '下次演唱会见！',
  '今天造型太好看了！',
  '我会一直为你应援的！',
]

const VIDEO_SIGN_FAN_REACTIONS: Record<string, string[]> = {
  wave: ['啊啊啊偶像跟我挥手了！！', '手手手我看到了！！😭', '截图截图！！'],
  heart: ['收到爱心了呜呜呜', '心空…今天值了', '💕💕💕'],
  sign: ['签名拿到了！！', '专辑签好了我会好好珍藏', '字迹好温柔…'],
  talk: ['声音好好听…', '说话好温柔我哭了', '这句我会记一辈子'],
  bye: ['再见宝贝！', '下一位也要幸福！', '今天是最幸福的一天'],
  gift: ['啊啊啊还有礼物！！', '这辈子值了…', '礼物我要供起来！', '偶像太宠了呜呜呜'],
}

const VIDEO_SIGN_GIFTS: VideoSignGift[] = [
  { id: 'choco', emoji: '🍫', name: '签名巧克力' },
  { id: 'coffee', emoji: '☕', name: '暖手咖啡券' },
  { id: 'photocard', emoji: '🖼️', name: '限定小卡' },
  { id: 'bracelet', emoji: '📿', name: '手作友谊手链' },
  { id: 'snack', emoji: '🍪', name: '应援零食包' },
  { id: 'polaroid', emoji: '📸', name: '拍立得合影' },
  { id: 'sticker', emoji: '✨', name: '独家贴纸套装' },
  { id: 'flower', emoji: '🌸', name: '干花书签' },
  { id: 'keyring', emoji: '🔑', name: 'Q版钥匙扣' },
  { id: 'letter', emoji: '💌', name: '手写感谢信' },
]

function pickRandomVideoSignGift(): VideoSignGift {
  return VIDEO_SIGN_GIFTS[Math.floor(Math.random() * VIDEO_SIGN_GIFTS.length)]
}

function createVideoSignQueue(): VideoSignFan[] {
  const shuffled = shuffleArray([...FAN_NAMES])
  const count = 8 + Math.floor(Math.random() * 5)
  return shuffled.slice(0, count).map((fanName, i) => ({
    id: `vsf-${Date.now()}-${i}`,
    fanName,
    albumCount: 1 + Math.floor(Math.random() * 5),
    wish: VIDEO_SIGN_WISHES[Math.floor(Math.random() * VIDEO_SIGN_WISHES.length)],
  }))
}

function VideoSignView({ profile, onActivity }: { profile: Profile, onActivity: () => void }) {
  const [stats, setStats] = useLocalStorage<VideoSignStats>('video_sign_stats', {
    totalSigned: 0,
    sessionsCompleted: 0,
    giftsGiven: 0,
  })
  const [phase, setPhase] = useState<'lobby' | 'live' | 'done'>('lobby')
  const [queue, setQueue] = useState<VideoSignFan[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(45)
  const [reactions, setReactions] = useState<{ id: string; text: string }[]>([])
  const [lastAction, setLastAction] = useState('')
  const [sessionGifts, setSessionGifts] = useState<Record<string, VideoSignGift>>({})
  const [giftsRevealed, setGiftsRevealed] = useState(false)

  const currentFan = queue[currentIndex]
  const remaining = queue.length - currentIndex

  useEffect(() => {
    if (phase !== 'live' || !currentFan) return
    if (timeLeft <= 0) {
      handleNextFan(true)
      return
    }
    const t = setTimeout(() => setTimeLeft(prev => prev - 1), 1000)
    return () => clearTimeout(t)
  }, [phase, timeLeft, currentIndex])

  const addReaction = (action: keyof typeof VIDEO_SIGN_FAN_REACTIONS) => {
    const pool = VIDEO_SIGN_FAN_REACTIONS[action]
    const text = pool[Math.floor(Math.random() * pool.length)]
    setReactions(prev => [...prev.slice(-4), { id: `${Date.now()}`, text }])
  }

  const startSession = () => {
    setQueue(createVideoSignQueue())
    setCurrentIndex(0)
    setTimeLeft(45)
    setReactions([])
    setLastAction('')
    setSessionGifts({})
    setGiftsRevealed(false)
    setPhase('live')
  }

  const handleGiveGiftToCurrent = () => {
    if (!currentFan || sessionGifts[currentFan.id]) return
    const gift = pickRandomVideoSignGift()
    setSessionGifts(prev => ({ ...prev, [currentFan.id]: gift }))
    setQueue(prev => prev.map(f => (f.id === currentFan.id ? { ...f, gift } : f)))
    setLastAction(`🎁 送出 ${gift.emoji} ${gift.name}`)
    addReaction('gift')
    setStats(prev => ({ ...prev, giftsGiven: (prev.giftsGiven ?? 0) + 1 }))
  }

  const assignRandomGiftsToAll = () => {
    const map: Record<string, VideoSignGift> = {}
    let newGiftCount = 0
    const updatedQueue = queue.map(fan => {
      const gift = sessionGifts[fan.id] ?? pickRandomVideoSignGift()
      if (!sessionGifts[fan.id]) newGiftCount += 1
      map[fan.id] = gift
      return { ...fan, gift }
    })
    setSessionGifts(map)
    setQueue(updatedQueue)
    setGiftsRevealed(true)
    if (newGiftCount > 0) {
      setStats(prev => ({ ...prev, giftsGiven: (prev.giftsGiven ?? 0) + newGiftCount }))
    }
  }

  const handleAction = (action: keyof typeof VIDEO_SIGN_FAN_REACTIONS, label: string) => {
    setLastAction(label)
    addReaction(action)
  }

  const handleNextFan = (auto = false) => {
    const next = currentIndex + 1
    if (next >= queue.length) {
      setStats(prev => ({
        totalSigned: prev.totalSigned + queue.length,
        sessionsCompleted: prev.sessionsCompleted + 1,
      }))
      setPhase('done')
      onActivity()
      return
    }
    setCurrentIndex(next)
    setTimeLeft(45)
    setReactions([])
    setLastAction(auto ? '⏱ 时间到，换下一位' : '')
  }

  const finishAndReturn = () => {
    setPhase('lobby')
    setQueue([])
    setSessionGifts({})
    setGiftsRevealed(false)
  }

  if (phase === 'done') {
    const giftedCount = Object.keys(sessionGifts).length
    return (
      <div className="p-4 flex flex-col min-h-[60vh] space-y-4">
        <div className="text-center space-y-2">
          <div className="text-5xl">🎉</div>
          <h2 className="text-xl font-bold text-slate-800">本场签售结束！</h2>
          <p className="text-sm text-slate-500">本次共签售 <span className="text-neutral-900 font-semibold">{queue.length}</span> 位粉丝</p>
          <p className="text-xs text-neutral-500">+40 EXP · 粉丝好感度 UP</p>
        </div>

        <div className="ins-card p-4 w-full text-left space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-slate-400">累计签售粉丝</span><span className="font-semibold text-neutral-900">{stats.totalSigned}</span></div>
          <div className="flex justify-between"><span className="text-slate-400">完成场次</span><span className="font-semibold text-neutral-900">{stats.sessionsCompleted}</span></div>
          <div className="flex justify-between"><span className="text-slate-400">累计送礼</span><span className="font-semibold text-pink-600">{stats.giftsGiven ?? 0}</span></div>
        </div>

        <div className="ins-card p-4 w-full space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <Gift size={16} className="text-pink-500" />
            粉丝礼物
          </div>
          {!giftsRevealed ? (
            <>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                签售结束后可为本场粉丝随机抽取礼物，每人一份惊喜。
              </p>
              <button
                type="button"
                onClick={assignRandomGiftsToAll}
                className="w-full py-3 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-semibold rounded-xl active:scale-[0.98] flex items-center justify-center gap-2 shadow-md shadow-pink-200/50"
              >
                <Gift size={18} /> 随机送礼物
              </button>
            </>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-hide">
              {queue.map(fan => {
                const gift = sessionGifts[fan.id]
                return (
                  <div key={fan.id} className="flex items-center gap-2.5 py-2 border-b border-pink-50 last:border-0">
                    <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-xs font-bold shrink-0">
                      {fan.fanName.slice(0, 1)}
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <div className="text-xs font-semibold text-slate-800 truncate">{fan.fanName}</div>
                      {gift && (
                        <div className="text-[10px] text-pink-600 font-medium">{gift.emoji} {gift.name}</div>
                      )}
                    </div>
                  </div>
                )
              })}
              <p className="text-[10px] text-center text-pink-500 pt-1">已为 {giftedCount} 位粉丝送出礼物</p>
            </div>
          )}
        </div>

        <button type="button" onClick={finishAndReturn} className="w-full py-3 ins-btn-primary active:scale-[0.98] mt-auto">
          返回大厅
        </button>
      </div>
    )
  }

  if (phase === 'live' && currentFan) {
    return (
      <div className="flex flex-col h-full bg-slate-900 text-white">
        <div className="px-4 py-2 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-bold tracking-wider">LIVE 视频签售</span>
          </div>
          <span className="text-[10px] text-white/70">剩余 {remaining} 位 · {timeLeft}s</span>
        </div>

        <div className="flex-1 relative flex flex-col p-3 min-h-0">
          {/* 粉丝大屏（主画面） */}
          <div className="flex-1 rounded-2xl bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 flex flex-col items-center justify-center relative overflow-hidden shadow-inner min-h-[220px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(244,114,182,0.2),transparent_60%)]" />
            <div className="absolute top-3 left-3 bg-black/50 backdrop-blur px-2 py-1 rounded-lg text-[9px] font-bold text-white/70">
              粉丝画面
            </div>
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center text-5xl font-bold border-4 border-white/25 shadow-2xl relative z-10">
              {currentFan.fanName.slice(0, 1)}
            </div>
            <p className="mt-4 text-lg font-bold z-10">{currentFan.fanName}</p>
            <span className="mt-1 text-[11px] bg-white/20 px-3 py-0.5 rounded-full font-semibold z-10">
              专辑 ×{currentFan.albumCount}
            </span>
            {sessionGifts[currentFan.id] && (
              <span className="mt-1.5 text-[10px] bg-pink-500/80 px-2.5 py-0.5 rounded-full font-semibold z-10">
                已送 {sessionGifts[currentFan.id].emoji} {sessionGifts[currentFan.id].name}
              </span>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-4 pt-8 pb-3 z-10">
              <p className="text-[10px] text-white/60 font-medium mb-1">粉丝想说</p>
              <p className="text-sm text-white/95 leading-snug">{currentFan.wish}</p>
            </div>
            {lastAction && (
              <div className="absolute top-12 left-3 right-3 bg-black/50 backdrop-blur-sm rounded-xl px-3 py-2 text-[11px] text-center z-20 border border-white/10">
                {lastAction}
              </div>
            )}
            {/* 实时反应浮层 */}
            <div className="absolute bottom-20 left-3 right-3 space-y-1 z-20 pointer-events-none">
              {reactions.map(r => (
                <div key={r.id} className="text-[10px] bg-white/15 text-white px-2 py-1 rounded-lg animate-message-in backdrop-blur-sm">
                  💬 {r.text}
                </div>
              ))}
            </div>
          </div>

          {/* 偶像小窗（画中画） */}
          <div className="absolute top-16 right-5 w-[88px] h-[118px] rounded-xl bg-gradient-to-br from-pink-400 to-rose-500 border-2 border-white/25 overflow-hidden shadow-xl flex flex-col items-center justify-center z-30">
            <div className="absolute top-1 left-1 text-[7px] bg-black/40 px-1 rounded font-bold">我</div>
            <div className="w-11 h-11 rounded-full bg-white/30 flex items-center justify-center text-lg font-bold border border-white/50">
              {profile.name.slice(0, 1)}
            </div>
            <p className="text-[9px] font-bold mt-1.5 px-1 truncate max-w-full">{profile.name}</p>
            <p className="text-[7px] text-white/70">签售中</p>
          </div>
        </div>

        {/* 互动按钮 */}
        <div className="p-3 bg-black/50 border-t border-white/10 space-y-2">
          <div className="grid grid-cols-5 gap-1.5">
            <button type="button" onClick={() => handleAction('wave', '👋 向粉丝挥手')} className="flex flex-col items-center gap-1 py-2 bg-white/10 rounded-xl active:scale-95">
              <Hand size={16} /><span className="text-[8px]">挥手</span>
            </button>
            <button type="button" onClick={() => handleAction('heart', '💕 比爱心')} className="flex flex-col items-center gap-1 py-2 bg-white/10 rounded-xl active:scale-95">
              <Heart size={16} /><span className="text-[8px]">比心</span>
            </button>
            <button type="button" onClick={() => handleAction('sign', '✍️ 签名专辑')} className="flex flex-col items-center gap-1 py-2 bg-white/10 rounded-xl active:scale-95">
              <PenLine size={16} /><span className="text-[8px]">签名</span>
            </button>
            <button type="button" onClick={() => handleAction('talk', `💬 ${profile.name}：加油哦！`)} className="flex flex-col items-center gap-1 py-2 bg-white/10 rounded-xl active:scale-95">
              <MessageCircle size={16} /><span className="text-[8px]">说话</span>
            </button>
            <button
              type="button"
              onClick={handleGiveGiftToCurrent}
              disabled={Boolean(sessionGifts[currentFan.id])}
              className={cn(
                'flex flex-col items-center gap-1 py-2 rounded-xl active:scale-95',
                sessionGifts[currentFan.id] ? 'bg-pink-500/40 opacity-60' : 'bg-pink-500/30',
              )}
            >
              <Gift size={16} /><span className="text-[8px]">送礼</span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => { handleAction('bye', '👋 说再见'); setTimeout(() => handleNextFan(), 600) }}
            className="w-full py-2.5 flex items-center justify-center gap-2 bg-pink-500 text-white rounded-xl font-semibold text-sm active:scale-[0.98]"
          >
            <SkipForward size={16} /> 下一位粉丝
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-3 sm:p-4 space-y-3 sm:space-y-4 max-w-full">
      <div className="ins-card p-5 space-y-1">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-xs text-neutral-500 flex items-center gap-1"><Video size={14} strokeWidth={1.75} /> 视频签售大厅</div>
            <div className="text-lg font-semibold text-neutral-900 mt-1">与粉丝面对面</div>
          </div>
          <div className="w-12 h-12 bg-neutral-100 rounded-2xl flex items-center justify-center text-2xl">📹</div>
        </div>
        <p className="text-[11px] text-neutral-500 mt-3 leading-relaxed">
          开启线上签售，与排队粉丝视频连线、签名专辑、互动聊天。每场约 8–12 位粉丝，完成可获得经验值。
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-neutral-100 shadow-sm text-center">
          <Users size={20} className="text-neutral-500 mx-auto mb-1" />
          <div className="text-xl font-bold text-slate-800">{stats.totalSigned}</div>
          <div className="text-[10px] text-slate-400 font-bold">累计签售</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-neutral-100 shadow-sm text-center">
          <Star size={20} className="text-amber-400 mx-auto mb-1" />
          <div className="text-xl font-bold text-slate-800">{stats.sessionsCompleted}</div>
          <div className="text-[10px] text-slate-400 font-bold">完成场次</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-neutral-200/80 p-4 space-y-3">
        <div className="text-sm font-bold text-slate-800">本场流程</div>
        {['粉丝排队进入视频连线', '挥手 · 比心 · 签名 · 说话 · 送礼', '每位粉丝限时 45 秒', '结束后可随机送礼物', '完成后获得 +40 EXP'].map((step, i) => (
          <div key={step} className="flex items-center gap-3 text-xs text-slate-500">
            <span className="w-5 h-5 rounded-full bg-neutral-100 text-neutral-700 flex items-center justify-center text-[10px] font-semibold shrink-0">{i + 1}</span>
            {step}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={startSession}
        className="w-full py-4 ins-btn-primary active:scale-[0.98] flex items-center justify-center gap-2"
      >
        <Video size={20} /> 开始视频签售
      </button>
    </div>
  )
}

const CONCERT_VENUES: ConcertVenue[] = [
  { id: 'v1', name: '首尔蚕室主竞技场', city: '首尔', capacity: 65000, emoji: '🏟️' },
  { id: 'v2', name: '东京巨蛋', city: '东京', capacity: 55000, emoji: '🥚' },
  { id: 'v3', name: '香港红馆', city: '香港', capacity: 12000, emoji: '🔴' },
  { id: 'v4', name: '曼谷 Impact Arena', city: '曼谷', capacity: 12000, emoji: '🌴' },
]

const CONCERT_SETLIST = [
  { title: '梦中星轨', tag: 'Opening', emoji: '✨' },
  { title: '心跳连载', tag: 'Title Track', emoji: '💓' },
  { title: '月光信笺', tag: 'Ballad', emoji: '🌙' },
  { title: '永不散场', tag: 'Finale', emoji: '🎆' },
] as const

const CROWD_CHANTS = [
  '安可！安可！', '欧巴/欧尼！！', '应援棒海太美了', '全场大合唱', '今天封神了',
  '嗓子喊哑也值', '前排举横幅', '灯光海绝了', 'Encore!!!', '再唱一首！',
]

type ConcertPhase = 'lobby' | 'live' | 'encore' | 'done'

function ConcertView({ profile, onActivity }: { profile: Profile, onActivity: () => void }) {
  const [stats, setStats] = useLocalStorage<ConcertStats>('concert_stats', {
    totalShows: 0,
    totalAudience: 0,
    encores: 0,
  })
  const [phase, setPhase] = useState<ConcertPhase>('lobby')
  const [venue, setVenue] = useState<ConcertVenue | null>(null)
  const [songIndex, setSongIndex] = useState(0)
  const [hype, setHype] = useState(35)
  const [timeLeft, setTimeLeft] = useState(22)
  const [reactions, setReactions] = useState<{ id: string; text: string }[]>([])
  const [lastAction, setLastAction] = useState('')
  const [result, setResult] = useState({ audience: 0, gotEncore: false })

  const currentSong = CONCERT_SETLIST[songIndex]

  useEffect(() => {
    if (phase !== 'live' && phase !== 'encore') return
    if (timeLeft <= 0) {
      if (phase === 'encore') {
        finishConcert(true)
        return
      }
      if (songIndex >= CONCERT_SETLIST.length - 1) {
        if (hype >= 55) {
          setPhase('encore')
          setSongIndex(0)
          setTimeLeft(18)
          setLastAction('🎊 全场高喊安可！返场曲目开始')
        } else {
          finishConcert(false)
        }
        return
      }
      setSongIndex(i => i + 1)
      setTimeLeft(22)
      setLastAction(`🎵 下一首 · ${CONCERT_SETLIST[songIndex + 1]?.title ?? ''}`)
      return
    }
    const t = setTimeout(() => setTimeLeft(v => v - 1), 1000)
    return () => clearTimeout(t)
  }, [phase, timeLeft, songIndex, hype])

  useEffect(() => {
    if (phase !== 'live' && phase !== 'encore') return
    const interval = setInterval(() => {
      setReactions(prev => [
        ...prev.slice(-4),
        { id: `cr-${Date.now()}`, text: CROWD_CHANTS[Math.floor(Math.random() * CROWD_CHANTS.length)] },
      ])
    }, 2200)
    return () => clearInterval(interval)
  }, [phase])

  const startConcert = (v: ConcertVenue) => {
    setVenue(v)
    setPhase('live')
    setSongIndex(0)
    setHype(40)
    setTimeLeft(22)
    setReactions([])
    setLastAction('🎤 舞台灯光亮起，演唱会开始！')
  }

  const finishConcert = (withEncore: boolean) => {
    if (!venue) return
    const rate = Math.min(1, (hype + 15) / 100)
    const audience = Math.floor(venue.capacity * rate * (0.85 + Math.random() * 0.15))
    setResult({ audience, gotEncore: withEncore })
    setStats(prev => ({
      totalShows: prev.totalShows + 1,
      totalAudience: prev.totalAudience + audience,
      encores: prev.encores + (withEncore ? 1 : 0),
    }))
    setPhase('done')
    onActivity()
  }

  const handleAction = (label: string, boost: number) => {
    setHype(h => Math.min(100, h + boost))
    setLastAction(label)
    setReactions(prev => [
      ...prev.slice(-3),
      { id: `act-${Date.now()}`, text: CROWD_CHANTS[Math.floor(Math.random() * CROWD_CHANTS.length)] },
    ])
  }

  const backToLobby = () => {
    setPhase('lobby')
    setVenue(null)
    setSongIndex(0)
    setHype(35)
    setReactions([])
    setLastAction('')
  }

  if (phase === 'done' && venue) {
    return (
      <div className="p-4 flex flex-col items-center text-center space-y-4 min-h-[50vh] justify-center">
        <div className="text-5xl">{result.gotEncore ? '🎊' : '🎉'}</div>
        <h2 className="text-xl font-bold text-slate-800">{venue.name} 圆满落幕</h2>
        <p className="text-sm text-pink-600 font-semibold">
          本场观众约 {formatFollowersCount(result.audience)}
          {result.gotEncore && ' · 安可返场成功'}
        </p>
        <p className="text-xs text-neutral-500">+35 EXP · 全场热度 {hype}%</p>
        <div className="ins-card p-4 w-full text-left space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-slate-400">累计场次</span><span className="font-semibold">{stats.totalShows}</span></div>
          <div className="flex justify-between"><span className="text-slate-400">累计观众</span><span className="font-semibold">{formatFollowersCount(stats.totalAudience)}</span></div>
          <div className="flex justify-between"><span className="text-slate-400">安可次数</span><span className="font-semibold">{stats.encores}</span></div>
        </div>
        <button type="button" onClick={backToLobby} className="w-full py-3 ins-btn-primary active:scale-[0.98]">
          返回演唱会大厅
        </button>
      </div>
    )
  }

  if ((phase === 'live' || phase === 'encore') && venue && currentSong) {
    return (
      <div className="flex flex-col h-full min-h-[420px] bg-gradient-to-b from-violet-950 via-purple-900 to-pink-950 text-white">
        <div className="px-4 py-2.5 flex justify-between items-center bg-black/30 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Radio size={14} className="text-pink-300 shrink-0 animate-pulse" />
            <span className="text-[10px] font-bold truncate">
              {phase === 'encore' ? 'ENCORE 返场' : 'LIVE'} · {venue.city}
            </span>
          </div>
          <span className="text-[10px] text-pink-200 shrink-0 tabular-nums">{timeLeft}s</span>
        </div>

        <div className="px-4 pb-2 shrink-0">
          <p className="text-[10px] text-pink-200/80">{venue.emoji} {venue.name}</p>
          <p className="text-sm font-bold mt-0.5">
            {currentSong.emoji} {currentSong.tag} · {currentSong.title}
          </p>
          <p className="text-[9px] text-white/50 mt-1">
            {phase === 'encore' ? '安可曲' : `第 ${songIndex + 1} / ${CONCERT_SETLIST.length} 首`}
          </p>
          <div className="mt-2">
            <div className="flex justify-between text-[9px] mb-1">
              <span className="text-pink-200">全场热度</span>
              <span className="tabular-nums">{hype}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-pink-400 via-rose-400 to-amber-300 transition-all duration-300"
                style={{ width: `${hype}%` }}
              />
            </div>
            <p className="text-[8px] text-white/40 mt-1">热度 ≥55% 可触发安可返场</p>
          </div>
        </div>

        <div className="flex-1 relative flex items-center justify-center min-h-[160px] mx-3 rounded-2xl bg-black/25 border border-white/10 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(244,114,182,0.35),transparent_55%)]" />
          <div className="text-center z-10 px-4">
            <div className="text-6xl mb-2 animate-pulse">{currentSong.emoji}</div>
            <p className="text-lg font-bold">{profile.name}</p>
            <p className="text-[10px] text-pink-200 mt-1">{profile.fanName} 应援中</p>
          </div>
          {lastAction && (
            <div className="absolute top-3 left-3 right-3 bg-black/50 backdrop-blur rounded-lg px-2 py-1.5 text-[10px] text-center border border-white/10 z-20">
              {lastAction}
            </div>
          )}
          <div className="absolute bottom-3 left-2 right-2 space-y-1 z-20 pointer-events-none">
            {reactions.map(r => (
              <div key={r.id} className="text-[9px] bg-white/15 px-2 py-0.5 rounded-md text-center animate-message-in">
                📣 {r.text}
              </div>
            ))}
          </div>
        </div>

        <div className="shrink-0 p-3 bg-black/40 border-t border-white/10 safe-bottom space-y-2">
          <div className="grid grid-cols-4 gap-2">
            <button type="button" onClick={() => handleAction('🎤 高音燃炸', 8)} className="py-2.5 bg-white/10 rounded-xl text-[9px] font-medium active:scale-95">
              🎤 高音
            </button>
            <button type="button" onClick={() => handleAction('💃 舞蹈爆发', 10)} className="py-2.5 bg-white/10 rounded-xl text-[9px] font-medium active:scale-95">
              💃 舞蹈
            </button>
            <button type="button" onClick={() => handleAction('💕 饭撒互动', 12)} className="py-2.5 bg-white/10 rounded-xl text-[9px] font-medium active:scale-95">
              💕 饭撒
            </button>
            <button type="button" onClick={() => handleAction('🌊 万人合唱', 9)} className="py-2.5 bg-white/10 rounded-xl text-[9px] font-medium active:scale-95">
              🌊 合唱
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              if (phase === 'encore') finishConcert(true)
              else if (songIndex < CONCERT_SETLIST.length - 1) {
                setSongIndex(i => i + 1)
                setTimeLeft(22)
                setLastAction(`⏭ 切歌 · ${CONCERT_SETLIST[songIndex + 1].title}`)
              } else if (hype >= 55) {
                setPhase('encore')
                setTimeLeft(18)
                setLastAction('🎊 安可！返场开始')
              } else finishConcert(false)
            }}
            className="w-full py-2 text-[11px] text-white/70 underline"
          >
            {phase === 'encore' ? '结束演出' : '下一首 →'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-3 sm:p-4 space-y-3 pb-6 max-w-full">
      <div className="ins-card p-4 bg-gradient-to-br from-violet-50 to-pink-50 border-pink-200">
        <div className="flex items-center gap-2 text-violet-600 mb-2">
          <Mic2 size={18} strokeWidth={1.75} />
          <span className="text-xs font-bold">世界巡演 · 演唱会大厅</span>
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          选择场馆开唱，完成 4 首曲目。互动拉升全场热度，热度够高可触发<strong className="text-pink-600">安可返场</strong>！
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="ins-card py-3 px-2">
          <div className="text-lg font-bold text-pink-600">{stats.totalShows}</div>
          <div className="text-[9px] text-slate-400">场次</div>
        </div>
        <div className="ins-card py-3 px-2">
          <div className="text-lg font-bold text-pink-600">{stats.totalShows > 0 ? formatFollowersCount(stats.totalAudience) : '0'}</div>
          <div className="text-[9px] text-slate-400">累计观众</div>
        </div>
        <div className="ins-card py-3 px-2">
          <div className="text-lg font-bold text-pink-600">{stats.encores}</div>
          <div className="text-[9px] text-slate-400">安可</div>
        </div>
      </div>

      <p className="text-[11px] font-semibold text-pink-500 px-1">选择演出场馆</p>
      <div className="space-y-2">
        {CONCERT_VENUES.map(v => (
          <button
            key={v.id}
            type="button"
            onClick={() => startConcert(v)}
            className="w-full ins-card p-3.5 text-left active:scale-[0.98] hover:border-pink-200 transition-transform"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl w-10 text-center shrink-0">{v.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm text-slate-800">{v.name}</div>
                <p className="text-[10px] text-slate-400">{v.city} · 容纳约 {formatFollowersCount(v.capacity)} 人</p>
              </div>
              <Music2 size={18} className="text-pink-400 shrink-0" />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

const LIVE_PLATFORMS: LivePlatform[] = [
  { id: 'bubble', name: 'Bubble Live', emoji: '💬', baseViewers: 12000, desc: '付费粉丝专属，氛围亲密' },
  { id: 'ins', name: 'Instagram Live', emoji: '📸', baseViewers: 28000, desc: '海外粉多，弹幕刷很快' },
  { id: 'weibo', name: '微博直播', emoji: '🔴', baseViewers: 45000, desc: '热搜体质，容易出圈' },
  { id: 'weverse', name: 'Weverse Live', emoji: '💜', baseViewers: 35000, desc: '官方粉丝平台，礼物很多' },
]

const LIVE_DANMAKU_POOL = [
  '来了来了！！', '啊啊啊好帅', '今天妆造绝了', '能听到我吗', '唱那首新歌！',
  '守护全世界最好', '刚下课就赶来', '屏幕前的我哭了', '礼物走你！！', '别下播求求了',
  '嗓子还好吗', '应援色刷起来', '截图了别删', '今天状态好好', '爱你爱你爱你',
]

type LivePhase = 'lobby' | 'streaming' | 'done'

function LiveStreamView({ profile, onActivity }: { profile: Profile, onActivity: () => void }) {
  const [stats, setStats] = useLocalStorage<LiveStats>('live_stats', {
    totalStreams: 0,
    peakViewers: 0,
    totalLikes: 0,
  })
  const [, setBody] = useLocalStorage<BodyConditionState>('body_condition', DEFAULT_BODY_CONDITION)
  const [phase, setPhase] = useState<LivePhase>('lobby')
  const [platform, setPlatform] = useState<LivePlatform | null>(null)
  const [viewers, setViewers] = useState(0)
  const [likes, setLikes] = useState(0)
  const [gifts, setGifts] = useState(0)
  const [timeLeft, setTimeLeft] = useState(75)
  const [danmaku, setDanmaku] = useState<LiveDanmaku[]>([])
  const [lastAction, setLastAction] = useState('')
  const [result, setResult] = useState({ peak: 0, likeTotal: 0, giftTotal: 0 })

  useEffect(() => {
    if (phase !== 'streaming') return
    if (timeLeft <= 0) {
      finishLive()
      return
    }
    const t = setTimeout(() => setTimeLeft(v => v - 1), 1000)
    return () => clearTimeout(t)
  }, [phase, timeLeft])

  useEffect(() => {
    if (phase !== 'streaming' || !platform) return
    const viewerTick = setInterval(() => {
      setViewers(v => v + Math.floor(Math.random() * 800) + 200)
    }, 2500)
    return () => clearInterval(viewerTick)
  }, [phase, platform])

  useEffect(() => {
    if (phase !== 'streaming') return
    const dm = setInterval(() => {
      const content = LIVE_DANMAKU_POOL[Math.floor(Math.random() * LIVE_DANMAKU_POOL.length)]
      const user = LIVE_FAN_NAMES[Math.floor(Math.random() * LIVE_FAN_NAMES.length)]
      setDanmaku(prev => [...prev.slice(-12), { id: `dm-${Date.now()}`, user, content }])
      if (Math.random() > 0.6) {
        setLikes(l => l + Math.floor(Math.random() * 200) + 50)
      }
    }, 1400)
    return () => clearInterval(dm)
  }, [phase])

  const startLive = (p: LivePlatform) => {
    setPlatform(p)
    setPhase('streaming')
    setViewers(p.baseViewers + Math.floor(Math.random() * 3000))
    setLikes(0)
    setGifts(0)
    setTimeLeft(75)
    setDanmaku([{ id: 'dm0', user: '系统', content: `${profile.name} 的直播开始了！` }])
    setLastAction('🔴 直播已开启，向粉丝问好～')
  }

  const finishLive = () => {
    if (!platform) return
    const peak = viewers
    setResult({ peak, likeTotal: likes, giftTotal: gifts })
    setStats(prev => ({
      totalStreams: prev.totalStreams + 1,
      peakViewers: Math.max(prev.peakViewers, peak),
      totalLikes: prev.totalLikes + likes,
    }))
    setBody(prev => {
      const n = normalizeBodyCondition(prev)
      return {
        ...n,
        lastUpdated: Date.now(),
        stamina: clampBodyStat(n.stamina - 8),
        vocal: clampBodyStat(n.vocal - 10),
        mental: clampBodyStat(n.mental - 4),
      }
    })
    setPhase('done')
    onActivity()
  }

  const interact = (label: string, viewerBoost: number, likeBoost: number, giftBoost: number) => {
    setViewers(v => v + viewerBoost)
    setLikes(l => l + likeBoost)
    if (giftBoost) setGifts(g => g + giftBoost)
    setLastAction(label)
    setDanmaku(prev => [
      ...prev.slice(-10),
      { id: `dm-a-${Date.now()}`, user: profile.fanName, content: label },
    ])
  }

  const backToLobby = () => {
    setPhase('lobby')
    setPlatform(null)
    setViewers(0)
    setDanmaku([])
    setLastAction('')
  }

  if (phase === 'done' && platform) {
    return (
      <div className="p-4 flex flex-col items-center text-center space-y-4 min-h-[50vh] justify-center">
        <div className="text-5xl">📺</div>
        <h2 className="text-xl font-bold text-slate-800">直播下播！</h2>
        <p className="text-sm text-pink-600 font-semibold">{platform.name} · 辛苦了</p>
        <p className="text-xs text-neutral-500">+30 EXP</p>
        <div className="ins-card p-4 w-full text-left space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-slate-400">本场峰值在线</span><span className="font-semibold">{formatFollowersCount(result.peak)}</span></div>
          <div className="flex justify-between"><span className="text-slate-400">本场点赞</span><span className="font-semibold">{formatFollowersCount(result.likeTotal)}</span></div>
          <div className="flex justify-between"><span className="text-slate-400">收到礼物</span><span className="font-semibold">{result.giftTotal}</span></div>
          <div className="flex justify-between"><span className="text-slate-400">累计开播</span><span className="font-semibold">{stats.totalStreams} 场</span></div>
        </div>
        <button type="button" onClick={backToLobby} className="w-full py-3 ins-btn-primary active:scale-[0.98]">
          返回直播中心
        </button>
      </div>
    )
  }

  if (phase === 'streaming' && platform) {
    return (
      <div className="flex flex-col h-full min-h-[420px] bg-gradient-to-b from-slate-900 via-purple-950 to-pink-950 text-white">
        <div className="px-4 py-2 flex items-center justify-between bg-red-600/90 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="text-[11px] font-bold">LIVE · {platform.name}</span>
          </div>
          <span className="text-[10px] tabular-nums">{timeLeft}s</span>
        </div>

        <div className="px-4 py-2 grid grid-cols-3 gap-2 text-center shrink-0 bg-black/30">
          <div>
            <div className="text-[9px] text-white/60">在线</div>
            <div className="text-sm font-bold text-pink-200 tabular-nums">{formatFollowersCount(viewers)}</div>
          </div>
          <div>
            <div className="text-[9px] text-white/60">点赞</div>
            <div className="text-sm font-bold tabular-nums">{formatFollowersCount(likes)}</div>
          </div>
          <div>
            <div className="text-[9px] text-white/60">礼物</div>
            <div className="text-sm font-bold text-amber-200 tabular-nums">{gifts}</div>
          </div>
        </div>

        <div className="flex-1 relative mx-3 my-2 rounded-2xl bg-black/40 border border-white/10 overflow-hidden min-h-[180px]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,114,182,0.25),transparent_50%)]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center z-10">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-3xl font-bold border-4 border-white/20 mx-auto">
                {profile.name.slice(0, 1)}
              </div>
              <p className="mt-3 font-bold">{profile.name}</p>
              <p className="text-[10px] text-pink-200 mt-1">{platform.emoji} 直播中</p>
            </div>
          </div>
          {lastAction && (
            <div className="absolute top-2 left-2 right-2 bg-black/60 backdrop-blur rounded-lg px-2 py-1 text-[10px] text-center z-20">
              {lastAction}
            </div>
          )}
          <div className="absolute bottom-2 left-2 right-2 space-y-1 z-20 pointer-events-none max-h-[45%] overflow-hidden">
            {danmaku.slice(-5).map(d => (
              <div key={d.id} className="text-[9px] bg-black/50 px-2 py-0.5 rounded-md animate-message-in truncate">
                <span className="text-pink-300 font-semibold">{d.user}: </span>
                {d.content}
              </div>
            ))}
          </div>
        </div>

        <div className="shrink-0 p-3 bg-black/50 border-t border-white/10 safe-bottom space-y-2">
          <div className="grid grid-cols-4 gap-1.5">
            <button type="button" onClick={() => interact('👋 大家好呀～', 1200, 300, 0)} className="py-2 bg-white/10 rounded-lg text-[9px] font-medium active:scale-95">
              👋 问好
            </button>
            <button type="button" onClick={() => interact('🎤 清唱一段', 800, 800, 2)} className="py-2 bg-white/10 rounded-lg text-[9px] font-medium active:scale-95">
              🎤 唱歌
            </button>
            <button type="button" onClick={() => interact('💕 饭撒比心', 1500, 500, 5)} className="py-2 bg-white/10 rounded-lg text-[9px] font-medium active:scale-95">
              💕 饭撒
            </button>
            <button type="button" onClick={() => interact('📖 读弹幕', 600, 400, 8)} className="py-2 bg-white/10 rounded-lg text-[9px] font-medium active:scale-95">
              📖 读评
            </button>
          </div>
          <button
            type="button"
            onClick={finishLive}
            className="w-full py-2 text-[11px] text-white/70 border border-white/20 rounded-lg active:scale-[0.98]"
          >
            结束直播
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-3 sm:p-4 space-y-3 pb-6 max-w-full">
      <div className="ins-card p-4 bg-gradient-to-br from-violet-50 to-pink-50 border-pink-200">
        <div className="flex items-center gap-2 text-violet-600 mb-2">
          <MonitorPlay size={18} strokeWidth={1.75} />
          <span className="text-xs font-bold">直播中心</span>
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          选择平台开播，与粉丝实时互动。在线人数、点赞、礼物会随直播推进上涨，结束后结算数据。
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="ins-card py-3 px-1">
          <div className="text-lg font-bold text-pink-600">{stats.totalStreams}</div>
          <div className="text-[9px] text-slate-400">场次</div>
        </div>
        <div className="ins-card py-3 px-1">
          <div className="text-lg font-bold text-pink-600">{stats.peakViewers > 0 ? formatFollowersCount(stats.peakViewers) : '0'}</div>
          <div className="text-[9px] text-slate-400">峰值在线</div>
        </div>
        <div className="ins-card py-3 px-1">
          <div className="text-lg font-bold text-pink-600">{stats.totalLikes > 0 ? formatFollowersCount(stats.totalLikes) : '0'}</div>
          <div className="text-[9px] text-slate-400">累计点赞</div>
        </div>
      </div>

      <p className="text-[11px] font-semibold text-pink-500 px-1">选择直播平台</p>
      <div className="space-y-2">
        {LIVE_PLATFORMS.map(p => (
          <button
            key={p.id}
            type="button"
            onClick={() => startLive(p)}
            className="w-full ins-card p-3.5 text-left active:scale-[0.98] hover:border-pink-200"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl w-10 text-center shrink-0">{p.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm text-slate-800">{p.name}</div>
                <p className="text-[10px] text-slate-400">约 {formatFollowersCount(p.baseViewers)} 人常在线 · {p.desc}</p>
              </div>
              <span className="text-[10px] font-bold text-red-500 shrink-0">GO LIVE</span>
            </div>
          </button>
        ))}
      </div>
      <p className="text-[10px] text-center text-slate-400">直播约 75 秒 · 消耗体力与嗓子 · 完成 +30 EXP</p>
    </div>
  )
}

const DEFAULT_BODY_CONDITION: BodyConditionState = {
  stamina: 82,
  mental: 85,
  vocal: 78,
  sleep: 74,
  lastUpdated: Date.now(),
}

function clampBodyStat(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)))
}

function normalizeBodyCondition(raw: Partial<BodyConditionState>): BodyConditionState {
  return {
    stamina: clampBodyStat(raw.stamina ?? 80),
    mental: clampBodyStat(raw.mental ?? 80),
    vocal: clampBodyStat(raw.vocal ?? 80),
    sleep: clampBodyStat(raw.sleep ?? 80),
    lastUpdated: raw.lastUpdated ?? Date.now(),
  }
}

function getBodyOverallScore(body: BodyConditionState) {
  return Math.round((body.stamina + body.mental + body.vocal + body.sleep) / 4)
}

function getBodyStatusLabel(score: number) {
  if (score >= 85) return { label: '状态极佳', color: 'text-emerald-600', bg: 'bg-emerald-50' }
  if (score >= 70) return { label: '良好', color: 'text-pink-600', bg: 'bg-pink-50' }
  if (score >= 55) return { label: '略有疲劳', color: 'text-amber-600', bg: 'bg-amber-50' }
  if (score >= 40) return { label: '过度疲劳', color: 'text-orange-600', bg: 'bg-orange-50' }
  return { label: '需要休息', color: 'text-red-600', bg: 'bg-red-50' }
}

const SCHEDULE_BODY_IMPACT: Record<ScheduleType, Partial<Record<BodyStatKey, number>>> = {
  dance: { stamina: -14, vocal: -6, mental: -4 },
  vocal: { vocal: -16, stamina: -8, sleep: -4 },
  endorsement: { stamina: -10, mental: -8 },
  event: { stamina: -12, mental: -10, sleep: -6 },
  drama: { mental: -9, stamina: -8 },
  rest: { stamina: 18, mental: 14, vocal: 10, sleep: 20 },
}

function applyScheduleBodyImpact(
  setBody: React.Dispatch<React.SetStateAction<BodyConditionState>>,
  type: ScheduleType,
) {
  const delta = SCHEDULE_BODY_IMPACT[type]
  setBody(prev => {
    const n = normalizeBodyCondition(prev)
    const next = { ...n, lastUpdated: Date.now() }
    ;(Object.keys(delta) as BodyStatKey[]).forEach(key => {
      next[key] = clampBodyStat(n[key] + (delta[key] ?? 0))
    })
    return next
  })
}

const BODY_STATS_META: { key: BodyStatKey; label: string; emoji: string; hint: string }[] = [
  { key: 'stamina', label: '体力', emoji: '💪', hint: '练舞、行程会消耗' },
  { key: 'mental', label: '精神', emoji: '🧠', hint: '压力过大会下降' },
  { key: 'vocal', label: '嗓子', emoji: '🎤', hint: '练歌、演唱需注意' },
  { key: 'sleep', label: '睡眠', emoji: '😴', hint: '充足睡眠可恢复' },
]

type CareAction = {
  id: string
  label: string
  emoji: string
  desc: string
  effects: Partial<Record<BodyStatKey, number>>
}

const BODY_CARE_ACTIONS: CareAction[] = [
  { id: 'sleep8h', label: '补眠 8 小时', emoji: '🛏️', desc: '推掉早间通告', effects: { sleep: 22, stamina: 16, mental: 10 } },
  { id: 'vocalcare', label: '嗓音护理', emoji: '🍯', desc: '雾化 + 禁声', effects: { vocal: 28, stamina: -2 } },
  { id: 'therapy', label: '心理咨询', emoji: '💬', desc: '公司安排 EAP', effects: { mental: 24, sleep: 6 } },
  { id: 'stretch', label: '拉伸放松', emoji: '🧘', desc: '30 分钟体态训练', effects: { stamina: 10, mental: 12, vocal: 4 } },
  { id: 'checkup', label: '全面体检', emoji: '🩺', desc: '季度健康检查', effects: { stamina: 8, mental: 8, vocal: 8, sleep: 8 } },
  { id: 'dayoff', label: '放空休息日', emoji: '🌿', desc: '全天无行程', effects: { stamina: 20, mental: 20, vocal: 15, sleep: 18 } },
]

function BodyConditionView({ profile, onActivity }: { profile: Profile, onActivity: () => void }) {
  const [body, setBody] = useLocalStorage<BodyConditionState>('body_condition', DEFAULT_BODY_CONDITION)
  const [toast, setToast] = useState<string | null>(null)
  const [tip, setTip] = useState('')

  const state = normalizeBodyCondition(body)
  const overall = getBodyOverallScore(state)
  const status = getBodyStatusLabel(overall)

  useEffect(() => {
    const low = BODY_STATS_META.filter(s => state[s.key] < 45)
    if (low.length > 0) {
      setTip(`经纪人提醒：${low.map(s => s.label).join('、')}偏低，建议尽快调理。`)
    } else if (overall >= 85) {
      setTip('经纪人：状态很好，但也要注意劳逸结合。')
    } else {
      setTip('保持训练与休息平衡，才能撑住接下来的行程。')
    }
  }, [overall, state.stamina, state.mental, state.vocal, state.sleep])

  const applyCare = (action: CareAction) => {
    setBody(prev => {
      const n = normalizeBodyCondition(prev)
      const next = { ...n, lastUpdated: Date.now() }
      ;(Object.keys(action.effects) as BodyStatKey[]).forEach(key => {
        next[key] = clampBodyStat(n[key] + (action.effects[key] ?? 0))
      })
      return next
    })
    onActivity()
    setToast(`${action.emoji} ${action.label} 完成`)
    setTimeout(() => setToast(null), 1800)
  }

  const statBarColor = (v: number) => {
    if (v >= 70) return 'from-pink-400 to-rose-400'
    if (v >= 45) return 'from-amber-400 to-orange-400'
    return 'from-red-400 to-rose-500'
  }

  return (
    <div className="p-3 sm:p-4 space-y-3 pb-6 max-w-full">
      <div className="ins-card p-4 bg-gradient-to-br from-teal-50/80 to-pink-50 border-pink-100">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <HeartPulse size={20} className="text-pink-500" strokeWidth={1.75} />
            <div>
              <div className="text-sm font-bold text-slate-800">{profile.name} · 健康档案</div>
              <div className="text-[10px] text-slate-400">上次更新 {format(new Date(state.lastUpdated), 'M月d日 HH:mm')}</div>
            </div>
          </div>
          <div className={cn('px-2.5 py-1 rounded-full text-[10px] font-bold', status.bg, status.color)}>
            {status.label}
          </div>
        </div>
        <div className="mt-3 flex items-end gap-2">
          <span className="text-3xl font-light text-pink-600 tabular-nums">{overall}</span>
          <span className="text-xs text-slate-400 mb-1">/ 100 综合指数</span>
        </div>
      </div>

      {toast && (
        <div className="text-center text-xs font-semibold text-pink-600 bg-pink-50 py-2 rounded-xl border border-pink-100 animate-message-in">
          {toast}
        </div>
      )}

      <div className="ins-card p-4 space-y-3">
        <div className="text-xs font-semibold text-pink-500">四项指标</div>
        {BODY_STATS_META.map(meta => (
          <div key={meta.key}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-medium text-slate-700">
                {meta.emoji} {meta.label}
              </span>
              <span className="text-xs tabular-nums text-slate-500">{state[meta.key]}%</span>
            </div>
            <div className="h-2 bg-pink-50 rounded-full overflow-hidden">
              <div
                className={cn('h-full rounded-full transition-all duration-500 bg-gradient-to-r', statBarColor(state[meta.key]))}
                style={{ width: `${state[meta.key]}%` }}
              />
            </div>
            <p className="text-[9px] text-slate-400 mt-0.5">{meta.hint}</p>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-slate-500 leading-relaxed px-1 bg-white/60 rounded-lg py-2 border border-pink-50">
        💼 {tip}
      </p>

      <div className="text-xs font-semibold text-pink-500 px-1">调理方式</div>
      <div className="grid grid-cols-2 gap-2">
        {BODY_CARE_ACTIONS.map(action => (
          <button
            key={action.id}
            type="button"
            onClick={() => applyCare(action)}
            className="ins-card p-3 text-left active:scale-[0.98] hover:border-pink-200 transition-transform"
          >
            <div className="text-xl mb-1">{action.emoji}</div>
            <div className="text-xs font-bold text-slate-800">{action.label}</div>
            <p className="text-[9px] text-slate-400 mt-0.5 leading-snug">{action.desc}</p>
          </button>
        ))}
      </div>

      <p className="text-[10px] text-center text-slate-400">完成行程会消耗体力 · 「休息」类行程可恢复 · 每次调理 +8 EXP</p>
    </div>
  )
}

const SCHEDULE_TYPES: Record<ScheduleType, { emoji: string; label: string; bar: string; bg: string }> = {
  dance: { emoji: '💃', label: '练舞', bar: 'bg-pink-400', bg: 'bg-pink-50' },
  vocal: { emoji: '🎤', label: '练歌', bar: 'bg-pink-400', bg: 'bg-pink-50' },
  endorsement: { emoji: '✨', label: '代言', bar: 'bg-pink-400', bg: 'bg-pink-50' },
  event: { emoji: '🎉', label: '活动', bar: 'bg-pink-400', bg: 'bg-pink-50' },
  drama: { emoji: '🎬', label: '官宣剧集', bar: 'bg-pink-400', bg: 'bg-pink-50' },
  rest: { emoji: '😴', label: '休息', bar: 'bg-pink-400', bg: 'bg-pink-50' },
}

function ScheduleView({ profile, onActivity }: { profile: Profile, onActivity: () => void }) {
  const [flashType, setFlashType] = useState<ScheduleType | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [, setBody] = useLocalStorage<BodyConditionState>('body_condition', DEFAULT_BODY_CONDITION)

  const handleActivity = (type: ScheduleType) => {
    onActivity()
    applyScheduleBodyImpact(setBody, type)
    setFlashType(type)
    setToast(`${SCHEDULE_TYPES[type].emoji} ${SCHEDULE_TYPES[type].label} +10 EXP`)
    setTimeout(() => setFlashType(null), 500)
    setTimeout(() => setToast(null), 1500)
  }

  const expToLevel = profile.level * 100
  const expPercent = Math.min(100, (profile.exp / expToLevel) * 100)

  return (
    <div className="p-3 sm:p-4 space-y-3 sm:space-y-4 max-w-full">
      <div className="ins-card p-4 space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-xs text-neutral-500">今日行程</div>
            <div className="text-lg font-semibold text-neutral-900">{format(new Date(), 'yyyy年M月d日', { locale: zhCN })}</div>
          </div>
          <Calendar size={24} className="text-pink-400" strokeWidth={1.5} />
        </div>
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="bg-pink-50/80 rounded-xl py-2 border border-pink-100">
            <div className="text-[10px] text-pink-400">经验值</div>
            <div className="text-sm font-semibold tabular-nums text-neutral-900">{profile.exp} / {expToLevel}</div>
          </div>
          <div className="bg-pink-50/80 rounded-xl py-2 border border-pink-100">
            <div className="text-[10px] text-pink-400">粉丝</div>
            <div className="text-sm font-semibold tabular-nums text-neutral-900">{(profile.followers / 10000).toFixed(1)}W</div>
          </div>
        </div>
        <div className="h-1 bg-pink-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-pink-400 to-rose-400 transition-all duration-500 ease-out" style={{ width: `${expPercent}%` }} />
        </div>
      </div>

      {toast && (
        <div className="text-center text-xs font-medium text-pink-600 bg-pink-50 py-2 rounded-xl border border-pink-100 animate-message-in">
          {toast}
        </div>
      )}

      <p className="text-[11px] text-slate-400 text-center">点击行程 +10 EXP · 练舞/活动消耗体力 · 「休息」可恢复身体指标</p>

      <div className="flex flex-col gap-2">
        {(Object.keys(SCHEDULE_TYPES) as ScheduleType[]).map(type => {
          const meta = SCHEDULE_TYPES[type]
          return (
            <button
              key={type}
              type="button"
              onClick={() => handleActivity(type)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl border bg-white shadow-sm transition-all active:scale-[0.98]',
                flashType === type
                  ? 'border-pink-300 bg-pink-50 ring-2 ring-pink-100'
                  : 'border-pink-50 hover:border-pink-200'
              )}
            >
              <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0', meta.bg)}>
                {meta.emoji}
              </div>
              <span className="font-bold text-slate-800 text-sm">{meta.label}</span>
              <span className="ml-auto flex items-center gap-1 text-xs font-medium text-pink-500">
                <Zap size={14} className="fill-pink-400 text-pink-500" /> +10 EXP
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

type HotTag = '沸' | '热' | '新'

type HotTrendItem = HotSearch & { tag?: HotTag; emoji?: string }

type HotCommentTag = '粉丝' | '黑粉' | '路人' | '热议'

type DiscussFilter = '全部' | HotCommentTag

type HotReply = {
  id: string
  user: string
  content: string
  time: string
  likes: number
}

type HotComment = {
  id: string
  user: string
  tag: HotCommentTag
  content: string
  time: string
  likes: number
  replies?: HotReply[]
}

function formatHeatWan(heat: number) {
  return `${(heat / 10000).toFixed(1)}万`
}

function createHotTrends(profile: Profile): HotTrendItem[] {
  const name = profile.name
  return [
    { id: '1', rank: 1, topic: `${name}演唱会舞台美炸了`, heat: 12876000, tag: '沸', emoji: '🎤' },
    { id: '2', rank: 2, topic: `${name}疑似恋爱`, heat: 9876000, tag: '热', emoji: '💕' },
    { id: '3', rank: 3, topic: `${name}新歌首发`, heat: 7654000, tag: '新', emoji: '🎵' },
    { id: '4', rank: 4, topic: `${name}机场私服`, heat: 5432000, emoji: '✈️' },
    { id: '5', rank: 5, topic: `${profile.fanName}应援太拼了`, heat: 4321000, emoji: '💖' },
    { id: '6', rank: 6, topic: `${name}综艺名场面`, heat: 3210000, emoji: '😂' },
    { id: '7', rank: 7, topic: `${name}直播状态`, heat: 2987000, emoji: '📺' },
    { id: '8', rank: 8, topic: `${name}杂志封面`, heat: 2654000, emoji: '📸' },
    { id: '9', rank: 9, topic: `${name}下班路透`, heat: 1987000, emoji: '🌙' },
    { id: '10', rank: 10, topic: '爱豆模拟器全面公测', heat: 1543000, tag: '新', emoji: '✨' },
  ]
}

const HOT_ANTI_FAN_NAMES = [
  '路人甲看不惯', '匿名吃瓜群众', '娱乐圈纪检委', '纯路人别喷', '理性吃瓜人',
  '热搜绝缘体', '别买榜了行吗', '今天也要黑', '互联网嘴替',
]

const HOT_TIME_LABELS = ['刚刚', '1分钟前', '2分钟前', '5分钟前', '8分钟前', '12分钟前', '18分钟前', '25分钟前']

function generateFanRebuttals(profile: Profile, antiUser: string, count: number): HotReply[] {
  const { name, fanName } = profile
  const pool = [
    `回复 @${antiUser}：不爱看就划走，别在这找存在感`,
    `@${antiUser} 又是你？${name}招你惹你了？`,
    `护着呢！${fanName}来了，黑粉请退散`,
    `@${antiUser} 有证据再说话，别只会键盘侠`,
    `笑死，黑子比粉丝还努力，${name}实火`,
    `@${antiUser} 你行你上啊，只会喷有什么本事`,
    `${name}好不好我们粉丝心里有数，不劳您操心`,
    `@${antiUser} 已截图，再造谣试试？`,
    `别@${antiUser} 了，直接举报走你`,
    `黑子话术我都背下来了，换点新鲜的行吗`,
  ]
  const n = Math.min(count, pool.length)
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, n).map((content, i) => ({
    id: `reb-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 5)}`,
    user: i === 0 ? fanName : getRandomFan(),
    content,
    time: HOT_TIME_LABELS[Math.min(i + 1, HOT_TIME_LABELS.length - 1)],
    likes: Math.floor(Math.random() * 12000) + 4000,
  }))
}

function attachFanRebuttalsToAnti(comments: HotComment[], profile: Profile): HotComment[] {
  return comments.map(c => {
    if (c.tag !== '黑粉') return c
    if (Math.random() > 0.7) return c
    const replyCount = 1 + Math.floor(Math.random() * 2)
    return { ...c, replies: generateFanRebuttals(profile, c.user, replyCount) }
  })
}

function generateTopicComments(item: HotTrendItem, profile: Profile): HotComment[] {
  const name = profile.name
  const fan = profile.fanName
  const topicTitle = item.topic

  const fanPool: string[] = [
    `${name}今天也太绝了吧！！这个话题必须冲第一`,
    `作为${fan}我骄傲死了，广场全是彩虹屁`,
    `守护最好的${name}！黑子退散`,
    `啊啊啊#${topicTitle}# 我已经刷了一晚上了`,
    `${name}值得！！请全世界都来夸`,
    `新歌舞台音准太稳了，粉丝狂欢中`,
    `别管黑粉，我们专注做数据`,
    `${fan}集合！把好评顶上去`,
    `今天也是被${name}美到失语的一天`,
    `路人别装，这词条就是实火`,
  ]

  const antiPool: string[] = [
    `又是买热搜吧，醉了`,
    `${name}实力一般，粉丝吹过头了`,
    `黑红也是红，资本游戏罢了`,
    `广场控评好明显，懂的都懂`,
    `就这？也能上沸，内娱完了`,
    `粉丝滤镜太厚，清醒点吧`,
    `疑似恋爱那条更离谱，先辟谣啊`,
    `每次都说绝美，审美疲劳了`,
    `热搜位花了不少钱吧呵呵`,
    `纯路人，get不到哪里好看`,
  ]

  const neutralPool: string[] = [
    '吃瓜路过，这次造型确实还行',
    '热搜涨得好快，已经刷屏了',
    '感觉今晚还会再上一个词条',
    '工作室该发声明了吧',
    '内娱热搜日常，习惯就好',
  ]

  const buzzPool: string[] = [
    '词条爆了！营销号全来了',
    '这热度，今晚文娱榜要变天',
    '讨论量破纪录，数据太夸张',
    '狗仔是不是也要跟一条',
  ]

  const pick = (pool: string[], tag: HotCommentTag, count: number, baseId: string): HotComment[] =>
    Array.from({ length: count }).map((_, i) => ({
      id: `${baseId}-${i}`,
      user: tag === '黑粉'
        ? HOT_ANTI_FAN_NAMES[(i + item.rank) % HOT_ANTI_FAN_NAMES.length]
        : tag === '粉丝'
          ? (i === 0 ? fan : getRandomFan())
          : tag === '热议'
            ? '话题观察员'
            : '吃瓜路人',
      tag,
      content: pool[(i + item.rank * 3) % pool.length],
      time: HOT_TIME_LABELS[(i + item.rank) % HOT_TIME_LABELS.length],
      likes: Math.floor(Math.random() * 15000) + (tag === '粉丝' ? 8000 : tag === '黑粉' ? 1200 : 3000),
    }))

  const merged = [
    ...pick(fanPool, '粉丝', 6, `fan-${item.id}`),
    ...pick(antiPool, '黑粉', 5, `anti-${item.id}`),
    ...pick(neutralPool, '路人', 3, `neu-${item.id}`),
    ...pick(buzzPool, '热议', 3, `buzz-${item.id}`),
  ]
  return attachFanRebuttalsToAnti(merged, profile).sort(() => Math.random() - 0.5)
}

function HotTopicDetail({
  topic,
  profile,
  onBack,
}: {
  topic: HotTrendItem
  profile: Profile
  onBack: () => void
}) {
  const [discussFilter, setDiscussFilter] = useState<DiscussFilter>('全部')
  const [comments, setComments] = useState(() => generateTopicComments(topic, profile))
  const [pendingReplyIds, setPendingReplyIds] = useState<string[]>([])

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    comments.forEach(c => {
      if (c.tag !== '黑粉' || (c.replies && c.replies.length > 0)) return
      if (Math.random() > 0.6) return

      setPendingReplyIds(prev => (prev.includes(c.id) ? prev : [...prev, c.id]))
      timers.push(
        window.setTimeout(() => {
          setComments(prev => prev.map(comment => {
            if (comment.id !== c.id || (comment.replies && comment.replies.length > 0)) return comment
            return {
              ...comment,
              replies: generateFanRebuttals(profile, comment.user, 1 + Math.floor(Math.random() * 2)),
            }
          }))
          setPendingReplyIds(prev => prev.filter(id => id !== c.id))
        }, 1500 + Math.random() * 2800),
      )
    })
    return () => timers.forEach(clearTimeout)
  }, [topic.id, profile.name, profile.fanName])

  const filtered = discussFilter === '全部'
    ? comments
    : discussFilter === '粉丝'
      ? comments.filter(c => c.tag === '粉丝' || (c.tag === '黑粉' && ((c.replies?.length ?? 0) > 0 || pendingReplyIds.includes(c.id))))
      : comments.filter(c => c.tag === discussFilter)

  const totalDiscussCount = comments.length + comments.reduce((n, c) => n + (c.replies?.length ?? 0), 0)

  const commentTagStyle = (tag: HotCommentTag) => {
    if (tag === '粉丝') return 'bg-pink-100 text-pink-600'
    if (tag === '黑粉') return 'bg-red-100 text-red-600'
    if (tag === '热议') return 'bg-orange-100 text-orange-600'
    return 'bg-slate-100 text-slate-500'
  }

  const tagStyle = (tag: HotTag) => {
    if (tag === '沸') return 'text-rose-600 border-rose-200 bg-rose-50'
    if (tag === '热') return 'text-orange-600 border-orange-200 bg-orange-50'
    return 'text-sky-600 border-sky-200 bg-sky-50'
  }

  return (
    <div className="min-h-full bg-gradient-to-b from-orange-50/40 via-white to-neutral-50 pb-6">
      <div className="bg-gradient-to-r from-[#ff8200] to-[#ff9a3c] px-3 py-3 text-white sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={onBack} className="p-1 active:opacity-60">
            <ChevronLeft size={22} />
          </button>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] opacity-90">热搜详情 · 第 {topic.rank} 名</div>
            <div className="text-sm font-black leading-snug truncate">
              #{topic.topic}# {topic.emoji}
            </div>
          </div>
          {topic.tag && (
            <span className={cn('text-[8px] px-1.5 py-0.5 border rounded font-bold shrink-0', tagStyle(topic.tag))}>
              {topic.tag}
            </span>
          )}
        </div>
        <div className="mt-2 flex items-center gap-3 text-[10px] opacity-90 pl-8">
          <span>热度 {formatHeatWan(topic.heat)}</span>
          <span>·</span>
          <span>{totalDiscussCount} 条讨论</span>
        </div>
      </div>

      <div className="px-3 py-2 flex gap-1.5 flex-wrap">
        {(['全部', '粉丝', '黑粉', '路人', '热议'] as DiscussFilter[]).map(f => (
          <button
            key={f}
            type="button"
            onClick={() => setDiscussFilter(f)}
            className={cn(
              'px-2.5 py-0.5 rounded-md text-[10px] font-bold transition-colors',
              discussFilter === f
                ? f === '黑粉' ? 'bg-red-500 text-white' : f === '粉丝' ? 'bg-pink-500 text-white' : 'bg-[#ff8200] text-white'
                : 'bg-white text-slate-500 border border-orange-100',
            )}
          >
            {f}
            {f !== '全部' && (
              <span className="ml-0.5 opacity-80">
                ({comments.filter(c => c.tag === f).length})
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mx-3 bg-white rounded-2xl border border-orange-50 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <p className="text-center text-xs text-slate-400 py-10">暂无该类型评论</p>
        ) : (
          filtered.map(c => (
            <div
              key={c.id}
              className={cn(
                'px-3 py-2.5 border-b border-neutral-100/80 last:border-0',
                c.tag === '黑粉' && 'bg-red-50/30',
              )}
            >
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={cn(
                  'text-xs font-bold',
                  c.tag === '黑粉' ? 'text-red-600' : 'text-[#ff8200]',
                )}>
                  {c.user}
                </span>
                <span className={cn('text-[9px] px-1 rounded font-bold', commentTagStyle(c.tag))}>
                  {c.tag}
                </span>
                {c.tag === '黑粉' && (c.replies?.length ?? 0) > 0 && (
                  <span className="text-[8px] text-pink-500 font-medium">· 粉丝已回击</span>
                )}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mt-1">{c.content}</p>
              <div className="flex items-center gap-2 mt-1 text-[9px] text-slate-300">
                <span>{c.time}</span>
                <span className="flex items-center gap-0.5">
                  <Heart size={10} className={c.tag === '黑粉' ? 'text-red-300' : 'text-neutral-400'} />
                  {c.likes >= 10000 ? `${(c.likes / 10000).toFixed(1)}万` : c.likes.toLocaleString('zh-CN')}
                </span>
              </div>

              {pendingReplyIds.includes(c.id) && !(c.replies?.length) && (
                <p className="text-[10px] text-pink-500 mt-2 animate-pulse flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-pink-400" />
                  粉丝正在赶来回击…
                </p>
              )}

              {c.replies && c.replies.length > 0 && (
                <div className="mt-2.5 ml-1 pl-2.5 border-l-2 border-pink-200 space-y-2">
                  {c.replies.map(r => (
                    <div key={r.id} className="bg-pink-50/60 rounded-lg px-2 py-1.5">
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="text-[10px] font-bold text-pink-600">{r.user}</span>
                        <span className="text-[8px] px-1 rounded font-bold bg-pink-100 text-pink-600">粉丝</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed mt-0.5">{r.content}</p>
                      <div className="flex items-center gap-2 mt-0.5 text-[9px] text-slate-300">
                        <span>{r.time}</span>
                        <span className="flex items-center gap-0.5">
                          <Heart size={10} className="text-pink-300 fill-pink-200" />
                          {r.likes >= 10000 ? `${(r.likes / 10000).toFixed(1)}万` : r.likes.toLocaleString('zh-CN')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <p className="mx-4 mt-3 text-[10px] text-slate-400 text-center">
        黑粉发言可能触发粉丝回击 · 请理性吃瓜
      </p>
    </div>
  )
}

function HotSearchView({ profile }: { profile: Profile }) {
  const [mainTab, setMainTab] = useState<'榜' | '相关' | '同城'>('榜')
  const [showAllTrends, setShowAllTrends] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState<HotTrendItem | null>(null)
  const [trends] = useState(() => createHotTrends(profile))

  const spotlight = trends[0]
  const visibleTrends = showAllTrends ? trends : trends.slice(0, 6)

  if (selectedTopic) {
    return (
      <HotTopicDetail
        topic={selectedTopic}
        profile={profile}
        onBack={() => setSelectedTopic(null)}
      />
    )
  }

  const tagStyle = (tag: HotTag) => {
    if (tag === '沸') return 'text-rose-600 border-rose-200 bg-rose-50'
    if (tag === '热') return 'text-orange-600 border-orange-200 bg-orange-50'
    return 'text-sky-600 border-sky-200 bg-sky-50'
  }

  const rankColor = (rank: number) => {
    if (rank === 1) return 'text-rose-600'
    if (rank === 2) return 'text-orange-500'
    if (rank === 3) return 'text-amber-500'
    return 'text-slate-300'
  }

  return (
    <div className="pb-6 min-h-full bg-gradient-to-b from-orange-50/30 via-white to-neutral-50">
      {/* 微博风顶栏 */}
      <div className="bg-gradient-to-r from-[#ff8200] to-[#ff9a3c] px-4 py-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp size={22} strokeWidth={2.5} />
            <div>
              <div className="text-base font-black tracking-wide">微博热搜</div>
              <div className="flex items-center gap-1.5 text-[10px] opacity-90 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                实时更新中
              </div>
            </div>
          </div>
          <div className="text-right text-[10px] opacity-90">
            <div>{format(new Date(), 'M月d日')}</div>
            <div className="font-bold tabular-nums">{profile.followers.toLocaleString()} 阅读</div>
          </div>
        </div>
      </div>

      {/* 胶囊 Tab */}
      <div className="px-4 py-3 flex gap-2 overflow-x-auto scrollbar-hide">
        {([
          { key: '榜' as const, label: '热搜榜' },
          { key: '相关' as const, label: `与${profile.name}相关` },
          { key: '同城' as const, label: '同城热议' },
        ]).map(tab => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setMainTab(tab.key)}
            className={cn(
              'shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition-all',
              mainTab === tab.key
                ? 'bg-[#ff8200] text-white shadow-md shadow-orange-200'
                : 'bg-white text-slate-500 border border-orange-100'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mainTab === '榜' && (
        <div className="px-4 space-y-3">
          {/* 今日爆款 - 横向强调卡 */}
          <button
            type="button"
            onClick={() => setSelectedTopic(spotlight)}
            className="w-full rounded-2xl overflow-hidden shadow-md shadow-orange-100 border border-orange-100 text-left active:scale-[0.99] transition-transform"
          >
            <div className="bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400 px-4 py-3 text-white">
              <div className="text-[10px] font-bold opacity-90 mb-1">🔥 今日爆款词条 · 点击查看讨论</div>
              <div className="text-sm font-black leading-snug">
                #{spotlight.topic}# {spotlight.emoji}
              </div>
              <div className="flex items-center gap-3 mt-2 text-[10px] opacity-90">
                <span>热度 {formatHeatWan(spotlight.heat)}</span>
                <span>·</span>
                <span>粉丝 / 黑粉热评</span>
                <ChevronRight size={14} className="ml-auto opacity-80" />
              </div>
            </div>
          </button>

          {/* 热搜列表 */}
          <div className="bg-white rounded-2xl border border-orange-50/80 shadow-sm overflow-hidden">
            <div className="px-4 py-2.5 flex items-center justify-between border-b border-orange-50">
              <span className="text-xs font-black text-slate-700">热搜排行榜</span>
              <span className="text-[10px] text-orange-500 font-medium">Top {trends.length}</span>
            </div>
            <div>
              {visibleTrends.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedTopic(item)}
                  className={cn(
                    'w-full px-4 py-2.5 flex items-start gap-3 text-left active:bg-orange-50/50 transition-colors',
                    idx % 2 === 0 ? 'bg-white' : 'bg-orange-50/20',
                  )}
                >
                  <span className={cn('text-lg font-black italic w-5 tabular-nums leading-none pt-0.5', rankColor(item.rank))}>
                    {item.rank}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-bold text-slate-800">{item.topic}</span>
                      {item.emoji && <span className="text-sm">{item.emoji}</span>}
                      {item.tag && (
                        <span className={cn('text-[8px] px-1 border rounded font-bold', tagStyle(item.tag))}>
                          {item.tag}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 pt-0.5">
                    <span className="text-[10px] text-slate-400 tabular-nums">
                      {formatHeatWan(item.heat)}
                    </span>
                    <ChevronRight size={14} className="text-slate-300" />
                  </div>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowAllTrends(v => !v)}
              className="w-full py-2 text-[11px] font-bold text-[#ff8200] border-t border-orange-50"
            >
              {showAllTrends ? '收起榜单 ↑' : `展开完整榜单（${trends.length}条）↓`}
            </button>
          </div>

          <p className="text-[10px] text-center text-slate-400 px-2">
            点击任意词条查看粉丝评论与黑粉评论
          </p>
        </div>
      )}

      {mainTab === '相关' && (
        <div className="px-4 space-y-2">
          {trends.filter(t => t.topic.includes(profile.name)).map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedTopic(item)}
              className="w-full bg-white rounded-xl border border-orange-100 px-4 py-3 flex items-center gap-3 shadow-sm text-left active:scale-[0.98] transition-transform"
            >
              <span className={cn('text-lg font-black', rankColor(item.rank))}>{item.rank}</span>
              <span className="text-xs font-bold text-slate-800 flex-1">#{item.topic}#</span>
              <span className="text-[10px] text-orange-500 font-bold">{formatHeatWan(item.heat)}</span>
              <ChevronRight size={16} className="text-slate-300 shrink-0" />
            </button>
          ))}
          {trends.filter(t => t.topic.includes(profile.name)).length === 0 && (
            <p className="text-center text-xs text-slate-400 py-8">暂无相关词条</p>
          )}
        </div>
      )}

      {mainTab === '同城' && (
        <div className="px-4 space-y-2">
          {['线下应援集结', '商场大屏打卡', '地铁灯箱偶遇', '咖啡店应援'].map((t, i) => (
            <div key={t} className="bg-white rounded-xl border border-neutral-100 px-4 py-3 flex items-center gap-3">
              <MapPin size={16} className="text-neutral-500 shrink-0" />
              <div className="flex-1">
                <div className="text-xs font-bold text-slate-800">{t}</div>
                <div className="text-[10px] text-slate-400">同城热度 {(i + 1) * 2.3}万</div>
              </div>
              <ChevronRight size={16} className="text-slate-300" />
            </div>
          ))}
        </div>
      )}

      {/* 底部提示条 */}
      <div className="mx-4 mt-3 px-3 py-2.5 bg-white/80 backdrop-blur rounded-xl border border-orange-100 flex items-center gap-2 text-[10px] text-slate-500">
        <Zap size={14} className="text-orange-500 shrink-0" />
        <span>热搜数据每分钟刷新 · 话题热度仅供参考</span>
      </div>
    </div>
  )
}

const KAKAO_INBOX_KEY = 'kakao_inbox_threads'
const KAKAO_BLOCKED_KEY = 'kakao_blocked_ids'

function readKakaoBlockedIds(): string[] {
  try {
    const raw = localStorage.getItem(KAKAO_BLOCKED_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function readKakaoInbox(): InboxThread[] {
  try {
    const raw = localStorage.getItem(KAKAO_INBOX_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeKakaoInbox(threads: InboxThread[]) {
  const trimmed = threads.map(t => ({
    ...t,
    messages: t.messages.slice(-80),
  }))
  localStorage.setItem(KAKAO_INBOX_KEY, JSON.stringify(trimmed))
}

function getKakaoUnreadCount(): number {
  const blocked = readKakaoBlockedIds()
  return readKakaoInbox()
    .filter(t => !blocked.includes(t.id))
    .reduce((sum, t) => sum + t.unread, 0)
}

function pickKakaoFanDm(profile: Profile): string {
  const { name, fanName } = profile
  const pool = [
    `${name}在吗？刚看完你的物料好激动！！`,
    `偶像今天辛苦了，${fanName}会一直陪着你`,
    `呜呜呜${name}能不能翻我一次私信`,
    `刚入坑就被你圈粉了，可以回复我吗`,
    `今天造型太绝了，已存图当壁纸`,
    `姐姐/哥哥要早点休息，别太累了`,
    `我们${fanName}都在等你发泡泡`,
    `看到路透了！真人比镜头还好看`,
    getRandomComment(),
    getRandomFanBubble(),
  ]
  return pool[Math.floor(Math.random() * pool.length)]
}

function pushRandomFanInboxMessage(profile: Profile) {
  const blocked = readKakaoBlockedIds()
  let threads = readKakaoInbox()
  if (threads.length === 0) {
    threads = createInboxThreads(profile)
  }

  const fanThreads = threads.filter(t => t.contactType === 'fan' && !blocked.includes(t.id))
  const content = pickKakaoFanDm(profile)
  const now = Date.now()

  if (Math.random() < 0.32 && fanThreads.length < 12) {
    const newThread: InboxThread = {
      id: `fan-${now}-${Math.random().toString(36).slice(2, 6)}`,
      contactName: getRandomFan(),
      contactType: 'fan',
      lastMessage: content,
      timestamp: now,
      unread: 1,
      messages: [{ id: `m-${now}`, sender: 'them', content, timestamp: now }],
    }
    writeKakaoInbox([newThread, ...threads])
    return
  }

  if (fanThreads.length === 0) return

  const target = fanThreads[Math.floor(Math.random() * fanThreads.length)]
  const msg = { id: `m-${now}`, sender: 'them' as const, content, timestamp: now }
  const updated: InboxThread = {
    ...target,
    messages: [...target.messages, msg].slice(-80),
    lastMessage: content,
    timestamp: now,
    unread: target.unread + 1,
  }
  writeKakaoInbox([updated, ...threads.filter(t => t.id !== target.id)])
}

function pickAgentInboxMessage(profile: Profile): string {
  const { name } = profile
  const hour = new Date().getHours()
  const pool = [
    `${name}，明天行程有调整，最新版我发你了，注意查收。`,
    `【行程提醒】后天综艺录制提前 30 分钟到场，妆发会更早开始。`,
    `【注意事项】出席活动勿私下合影；遇粉丝围堵立刻联系我或安保。`,
    `品牌方直播合同对方发过来了，你有空看一下条款。`,
    `今天别排太满，晚上留体力，明早日程比较紧。`,
    `节目组通知：入场走侧门，车牌和动线我私发你。`,
    `热搜舆论公关在跟，这两天少刷微博，有情况我会说。`,
    `【注意】下周打歌禁止戴未报备饰品，造型师会和你对表。`,
    `公司例会纪要发群了，重点条款你有空扫一眼。`,
    `体检报告记得本周内交经纪部，别拖。`,
    `采访问题清单更新了，回答按我们昨晚对的来。`,
    `代言拍摄现场禁止外传花絮，保密协议再强调一次。`,
    hour >= 22
      ? `${name} 早点休息，明早 7 点车会到公寓楼下。`
      : `下午彩排别迟到，导演组对时间卡得很严。`,
  ]
  return pool[Math.floor(Math.random() * pool.length)]
}

function pushRandomAgentInboxMessage(profile: Profile) {
  const blocked = readKakaoBlockedIds()
  if (blocked.includes('agent')) return

  let threads = readKakaoInbox()
  if (threads.length === 0) {
    threads = createInboxThreads(profile)
  }

  const agent = threads.find(t => t.id === 'agent' && t.contactType === 'agent')
  if (!agent) return

  const content = pickAgentInboxMessage(profile)
  const now = Date.now()
  const msg = { id: `m-${now}`, sender: 'them' as const, content, timestamp: now }
  const updated: InboxThread = {
    ...agent,
    messages: [...agent.messages, msg].slice(-80),
    lastMessage: content,
    timestamp: now,
    unread: agent.unread + 1,
  }
  writeKakaoInbox([updated, ...threads.filter(t => t.id !== 'agent')])
}

const STALKER_HARASSMENT_DMS = [
  '我看到你进小区了…',
  '别拉黑我，我只是想离你近一点',
  '你今天穿的那件外套好好看，是我送的那家店的款吗',
  '我知道你昨天去了哪家咖啡店',
  '你刚才是不是把手机放下了？我都看到了',
  '公司后门那边等你很久了，下来见一面好吗',
  '粉丝群都在传你的行程，我都知道',
  '别告诉经纪人，我不会说出去的',
  '你回复我一下就行，就一个字',
  '我已经在你常去的练习室附近了',
]

function pickStalkerHarassment(profile: Profile): string {
  const { name } = profile
  const pool = [
    ...STALKER_HARASSMENT_DMS,
    `${name}，我能感觉到你在线`,
    `刚才镜头里那个是你吧？${name}`,
    `别装没看到，我等你一晚上了`,
  ]
  return pool[Math.floor(Math.random() * pool.length)]
}

function pushRandomStalkerInboxMessage(profile: Profile) {
  const blocked = readKakaoBlockedIds()
  if (blocked.includes('stalker')) return

  let threads = readKakaoInbox()
  if (threads.length === 0) {
    threads = createInboxThreads(profile)
  }

  const stalker = threads.find(t => t.id === 'stalker' && t.contactType === 'stalker')
  if (!stalker) return

  const content = pickStalkerHarassment(profile)
  const now = Date.now()
  const msg = { id: `m-${now}`, sender: 'them' as const, content, timestamp: now }
  const updated: InboxThread = {
    ...stalker,
    messages: [...stalker.messages, msg].slice(-80),
    lastMessage: content,
    timestamp: now,
    unread: stalker.unread + 1,
  }
  writeKakaoInbox([updated, ...threads.filter(t => t.id !== 'stalker')])
}

function createInboxThreads(profile: Profile): InboxThread[] {
  const now = Date.now()
  return [
    {
      id: 'agent',
      contactName: 'Lisa · 经纪人',
      contactType: 'agent',
      lastMessage: '明天的行程表发你了，记得准时到场。',
      timestamp: now - 300000,
      unread: 2,
      messages: [
        { id: 'a1', sender: 'them', content: `${profile.name}，明天上午 9 点综艺录制，别迟到。`, timestamp: now - 7200000 },
        { id: 'a2', sender: 'them', content: '节目组说可能会延时，你中午先吃点东西。', timestamp: now - 3600000 },
        { id: 'a3', sender: 'them', content: '品牌方那边想加一场直播，我晚点把合同发你。', timestamp: now - 1800000 },
        { id: 'a4', sender: 'me', content: '好的姐，收到了。', timestamp: now - 1500000 },
        { id: 'a5', sender: 'them', content: '明天的行程表发你了，记得准时到场。', timestamp: now - 300000 },
      ],
    },
    {
      id: 'stalker',
      contactName: '未知号码',
      contactType: 'stalker',
      lastMessage: '我看到你进小区了…',
      timestamp: now - 600000,
      unread: 3,
      messages: [
        { id: 's1', sender: 'them', content: '你今天穿的那件外套好好看', timestamp: now - 172800000 },
        { id: 's2', sender: 'them', content: '我知道你昨天去了哪家咖啡店', timestamp: now - 86400000 },
        { id: 's3', sender: 'them', content: '别拉黑我，我只是想离你近一点', timestamp: now - 3600000 },
        { id: 's4', sender: 'them', content: '我看到你进小区了…', timestamp: now - 600000 },
      ],
    },
    {
      id: 'stranger',
      contactName: '+86 138****6621',
      contactType: 'stranger',
      lastMessage: '你是某某偶像吧？我拍到你了',
      timestamp: now - 5400000,
      unread: 1,
      messages: [
        { id: 'st1', sender: 'them', content: `你好，你是 ${profile.name} 吗？`, timestamp: now - 10800000 },
        { id: 'st2', sender: 'them', content: '我在商场看到你，能加个微信吗', timestamp: now - 7200000 },
        { id: 'st3', sender: 'them', content: '你是某某偶像吧？我拍到你了', timestamp: now - 5400000 },
      ],
    },
    {
      id: 'fan1',
      contactName: '心动收割机',
      contactType: 'fan',
      lastMessage: `亲爱的${profile.name}，你要好好照顾自己！`,
      timestamp: now - 3600000,
      unread: 1,
      messages: [
        { id: 'f1', sender: 'them', content: `亲爱的${profile.name}，你要好好照顾自己，多休息，我们会一直支持你的！`, timestamp: now - 3600000 },
        { id: 'f2', sender: 'me', content: '谢谢你们一直以来的支持 💕', timestamp: now - 3000000 },
      ],
    },
    {
      id: 'fan2',
      contactName: '粉色泡泡糖',
      contactType: 'fan',
      lastMessage: '今天的舞台太棒了！永远为你心动！',
      timestamp: now - 7200000,
      unread: 0,
      messages: [
        { id: 'f3', sender: 'them', content: '今天的舞台太棒了！永远为你心动！', timestamp: now - 7200000 },
      ],
    },
    {
      id: 'fan3',
      contactName: `唯爱${profile.name}`,
      contactType: 'fan',
      lastMessage: `无论发生什么，${profile.fanName}永远是你最坚实的后盾。`,
      timestamp: now - 86400000,
      unread: 0,
      messages: [
        { id: 'f4', sender: 'them', content: `无论发生什么，${profile.fanName}永远是你最坚实的后盾。`, timestamp: now - 86400000 },
      ],
    },
  ]
}

function getContactTypeLabel(type: InboxContactType): string {
  switch (type) {
    case 'agent': return '经纪人'
    case 'stalker': return '私生'
    case 'stranger': return '陌生人'
    default: return '粉丝'
  }
}

function ContactAvatar({ type }: { type: InboxContactType }) {
  const base = 'w-11 h-11 rounded-full flex items-center justify-center shrink-0'
  if (type === 'agent') {
    return <div className={cn(base, 'bg-blue-100 text-blue-600')}><Briefcase size={18} /></div>
  }
  if (type === 'stalker' || type === 'stranger') {
    return <div className={cn(base, 'bg-red-100 text-red-500')}><AlertTriangle size={18} /></div>
  }
  return <div className={cn(base, 'bg-pink-100 text-pink-500')}><User size={18} /></div>
}

function formatMessageTime(ts: number) {
  const d = new Date(ts)
  const now = new Date()
  if (d.toDateString() === now.toDateString()) {
    return format(d, 'HH:mm')
  }
  return format(d, 'M/d HH:mm')
}

const STALKER_AUTO_REPLIES = [
  '你居然回我了…我就知道你会看消息',
  '能告诉我你现在在哪吗？我不会打扰你的',
  '别告诉经纪人哦，这是我们的秘密对吧',
  '我刚在你公司附近，你要不要下来聊聊',
  '你刚才是不是把手机放下了？我都看到了',
]

const STRANGER_AUTO_REPLIES = [
  '太好了！能加个微信吗？我保证不乱发',
  '我发你照片你看看，是不是今天商场那身',
  '别装不认识嘛，粉丝群都传开了',
  '你回复就说明默认同意了，我明天还去等你',
]

function scheduleFanExcitedKakaoReplies(
  setThreads: React.Dispatch<React.SetStateAction<InboxThread[]>>,
  threadId: string,
  isActiveThread: () => boolean,
) {
  const count = 3 + Math.floor(Math.random() * 3)
  const messages = pickExcitedInsReplies(count)
  messages.forEach((content, index) => {
    window.setTimeout(() => {
      setThreads(prev => prev.map(t => {
        if (t.id !== threadId) return t
        const ts = Date.now()
        const theirMsg = { id: `fan-exc-${ts}-${index}`, sender: 'them' as const, content, timestamp: ts }
        const nextMessages = [...t.messages, theirMsg].slice(-80)
        return {
          ...t,
          messages: nextMessages,
          lastMessage: content,
          timestamp: ts,
          unread: isActiveThread() ? 0 : t.unread + 1,
        }
      }))
    }, 500 + index * 700)
  })
}

function LettersView({ profile, inboxRefresh = 0 }: { profile: Profile, inboxRefresh?: number }) {
  const [threads, setThreads] = useLocalStorage<InboxThread[]>(KAKAO_INBOX_KEY, createInboxThreads(profile))
  const [blockedIds, setBlockedIds] = useLocalStorage<string[]>(KAKAO_BLOCKED_KEY, [])
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null)
  const [replyText, setReplyText] = useState('')
  const [riskyReplyMode, setRiskyReplyMode] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const activeThreadIdRef = useRef<string | null>(null)
  activeThreadIdRef.current = activeThreadId

  const visibleThreads = threads.filter(t => !blockedIds.includes(t.id))
  const activeThread = visibleThreads.find(t => t.id === activeThreadId)
  const totalUnread = visibleThreads.reduce((sum, t) => sum + t.unread, 0)

  useEffect(() => {
    const stored = readKakaoInbox()
    if (stored.length === 0) return
    const activeId = activeThreadIdRef.current
    const merged = stored.map(t => (activeId === t.id ? { ...t, unread: 0 } : t))
    setThreads(merged)
    if (activeId) writeKakaoInbox(merged)
  }, [inboxRefresh, setThreads])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [activeThread?.messages.length, activeThreadId])

  const openThread = (id: string) => {
    setActiveThreadId(id)
    setReplyText('')
    setRiskyReplyMode(false)
    setThreads(prev => prev.map(t => t.id === id ? { ...t, unread: 0 } : t))
  }

  const scheduleRiskyFollowUp = (threadId: string, contactType: InboxContactType) => {
    const pool = contactType === 'stalker' ? STALKER_AUTO_REPLIES : STRANGER_AUTO_REPLIES
    const burst = contactType === 'stalker' ? 1 + Math.floor(Math.random() * 2) : 1
    const picked = [...pool].sort(() => Math.random() - 0.5).slice(0, burst)
    picked.forEach((content, index) => {
      window.setTimeout(() => {
        setThreads(prev => prev.map(t => {
          if (t.id !== threadId) return t
          const ts = Date.now()
          const theirMsg = { id: `auto-${ts}-${index}`, sender: 'them' as const, content, timestamp: ts }
          const messages = [...t.messages, theirMsg].slice(-80)
          return {
            ...t,
            messages,
            lastMessage: content,
            timestamp: ts,
            unread: t.id === activeThreadIdRef.current ? 0 : t.unread + 1,
          }
        }))
      }, 1200 + index * 1400 + Math.random() * 800)
    })
  }

  const handleBlock = () => {
    if (!activeThread) return
    setBlockedIds(prev => (prev.includes(activeThread.id) ? prev : [...prev, activeThread.id]))
    setActiveThreadId(null)
    setRiskyReplyMode(false)
    setReplyText('')
  }

  const handleSendReply = () => {
    if (!activeThread || !replyText.trim()) return
    const isRisky = activeThread.contactType === 'stalker' || activeThread.contactType === 'stranger'
    const newMsg = {
      id: `reply-${Date.now()}`,
      sender: 'me' as const,
      content: replyText.trim(),
      timestamp: Date.now(),
    }
    setThreads(prev => prev.map(t => {
      if (t.id !== activeThread.id) return t
      const messages = [...t.messages, newMsg]
      return { ...t, messages, lastMessage: newMsg.content, timestamp: newMsg.timestamp }
    }))
    setReplyText('')
    if (isRisky) {
      scheduleRiskyFollowUp(activeThread.id, activeThread.contactType)
    } else if (activeThread.contactType === 'fan') {
      scheduleFanExcitedKakaoReplies(
        setThreads,
        activeThread.id,
        () => activeThreadIdRef.current === activeThread.id,
      )
    }
  }

  if (activeThread) {
    const isRisky = activeThread.contactType === 'stalker' || activeThread.contactType === 'stranger'

    return (
      <div className="flex flex-col h-full bg-neutral-50">
        <div className="px-3 py-2 bg-white border-b border-neutral-200 flex items-center gap-2 sticky top-0 z-10">
          <button type="button" onClick={() => setActiveThreadId(null)} className="p-2 text-neutral-800 active:opacity-50">
            <ChevronLeft size={22} />
          </button>
          <ContactAvatar type={activeThread.contactType} />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold text-slate-800 truncate">{activeThread.contactName}</div>
            <div className={cn(
              'text-[10px] font-medium',
              isRisky ? 'text-red-400' : activeThread.contactType === 'agent' ? 'text-blue-500' : 'text-neutral-500'
            )}>
              {getContactTypeLabel(activeThread.contactType)}
            </div>
          </div>
        </div>

        {isRisky && (
          <div className="mx-3 mt-2 px-3 py-2 bg-red-50 border border-red-100 rounded-xl flex items-start gap-2">
            <AlertTriangle size={14} className="text-red-400 shrink-0 mt-0.5" />
            <p className="text-[10px] text-red-500 leading-relaxed">
              {riskyReplyMode
                ? '你已选择回复。切勿泄露住址、行程或私人联系方式；回复后对方可能变本加厉。'
                : '检测到私生/可疑私信。可选择拉黑，或谨慎回复（勿泄露个人信息），并建议截图告知经纪人。'}
            </p>
          </div>
        )}

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 scrollbar-hide">
          {activeThread.messages.map(msg => (
            <div
              key={msg.id}
              className={cn(
                'flex flex-col max-w-[85%] shrink-0',
                msg.sender === 'me' ? 'self-end items-end' : 'self-start items-start',
              )}
            >
              <div className={cn(
                'px-3 py-2 rounded-2xl text-sm shadow-sm w-full',
                msg.sender === 'me'
                  ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-tr-none'
                  : isRisky
                    ? 'bg-white text-slate-700 rounded-tl-none border border-red-100'
                    : activeThread.contactType === 'agent'
                      ? 'bg-white text-slate-700 rounded-tl-none border border-blue-100'
                      : 'bg-white text-slate-700 rounded-tl-none border border-neutral-200/80',
              )}>
                <p className="leading-relaxed">{msg.content}</p>
              </div>
              <span className="text-[9px] text-neutral-400 mt-0.5 px-0.5 tabular-nums">
                {formatMessageTime(msg.timestamp)}
              </span>
            </div>
          ))}
        </div>

        <div className="p-3 bg-white border-t border-neutral-200 flex gap-2 safe-bottom shrink-0">
          {isRisky && !riskyReplyMode ? (
            <>
              <button
                type="button"
                onClick={handleBlock}
                className="flex-1 py-2.5 text-sm font-bold text-red-600 bg-red-50 rounded-full border border-red-100 active:scale-[0.98] transition-transform"
              >
                拉黑
              </button>
              <button
                type="button"
                onClick={() => setRiskyReplyMode(true)}
                className="flex-1 py-2.5 text-sm font-bold text-neutral-700 bg-neutral-100 rounded-full active:scale-[0.98] transition-transform"
              >
                回复
              </button>
            </>
          ) : (
            <>
              {isRisky && (
                <button
                  type="button"
                  onClick={handleBlock}
                  className="shrink-0 px-3 py-2 text-xs font-bold text-red-500 bg-red-50 rounded-full"
                  title="拉黑"
                >
                  拉黑
                </button>
              )}
              <input
                type="text"
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                placeholder={isRisky ? '谨慎回复…' : '输入回复…'}
                className="flex-1 px-4 py-2 bg-neutral-100 border-none rounded-full text-sm outline-none"
                onKeyDown={e => e.key === 'Enter' && handleSendReply()}
              />
              <button
                type="button"
                onClick={handleSendReply}
                className="ins-btn-primary px-4 py-2 text-sm active:scale-95 transition-transform"
              >
                发送
              </button>
            </>
          )}
        </div>
      </div>
    )
  }

  const sortedThreads = [...visibleThreads].sort((a, b) => b.timestamp - a.timestamp)

  return (
    <div className="p-4 space-y-2">
      <div className="ins-card px-3 py-2.5 flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-neutral-800 flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-md bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center">
            <MessageSquare size={12} className="text-white" strokeWidth={2} />
          </span>
          KakaoTalk
          {totalUnread > 0 && (
            <span className="bg-pink-500 text-white text-[9px] px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
              {totalUnread}
            </span>
          )}
        </span>
        <span className="text-[10px] text-neutral-400 font-medium">Chats</span>
      </div>

      <p className="text-[10px] text-pink-400/80 px-1 flex items-center gap-1 leading-relaxed">
        <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse shrink-0" />
        经纪人推送行程 · 粉丝不定时私信（回复后可能连发）· 私生可能骚扰
      </p>

      {sortedThreads.map(thread => (
        <button
          key={thread.id}
          type="button"
          onClick={() => openThread(thread.id)}
          className="w-full ins-card p-4 flex items-center gap-3 text-left active:scale-[0.98] transition-transform hover:border-neutral-300"
        >
          <ContactAvatar type={thread.contactType} />
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center gap-2">
              <span className="text-sm font-bold text-slate-800 truncate">{thread.contactName}</span>
              <span className="text-[9px] text-slate-300 shrink-0">{formatMessageTime(thread.timestamp)}</span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={cn(
                'text-[9px] font-bold px-1.5 py-0.5 rounded',
                thread.contactType === 'agent' && 'bg-blue-50 text-blue-500',
                thread.contactType === 'stalker' && 'bg-red-50 text-red-500',
                thread.contactType === 'stranger' && 'bg-orange-50 text-orange-500',
                thread.contactType === 'fan' && 'bg-pink-50 text-pink-500',
              )}>
                {getContactTypeLabel(thread.contactType)}
              </span>
              {thread.contactType === 'stalker' && <Phone size={10} className="text-red-300" />}
            </div>
            <p className="text-xs text-slate-400 truncate mt-1">{thread.lastMessage}</p>
          </div>
          {thread.unread > 0 && (
            <span className="w-5 h-5 bg-pink-500 text-white text-[10px] font-semibold rounded-full flex items-center justify-center shrink-0">
              {thread.unread}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

const SECRET_PARTNER_CANDIDATES: SecretPartner[] = [
  { id: 'sp1', name: '陆星辞', emoji: '🌙', company: 'HYBE', role: '男团主舞', tagline: '排练室擦肩时的眼神，只有你们懂' },
  { id: 'sp2', name: '沈予安', emoji: '🎬', company: 'SM', role: '演员', tagline: '剧组吻戏之外，还有一句真话想对你说' },
  { id: 'sp3', name: '顾晚星', emoji: '✨', company: 'YG', role: '同公司后辈', tagline: '练习室关灯后的那句「前辈」' },
  { id: 'sp4', name: '韩知允', emoji: '🎹', company: 'JYP', role: '创作型 Solo', tagline: '新歌旋律里藏了你的名字缩写' },
  { id: 'sp5', name: '夏澄', emoji: '🌸', company: 'SM', role: '女团 Center', tagline: '颁奖礼后台，她递给你的矿泉水还是温的' },
  { id: 'sp6', name: '江屿', emoji: '🎧', company: 'HYBE', role: '制作人', tagline: '录音棚隔音门关上之后，世界只剩两个人' },
]

const SECRET_EMOJI_PICKER = ['💕', '🌙', '✨', '🎬', '🎹', '🌸', '🎧', '🔥', '💫', '🦋', '🌹', '😈'] as const

const SECRET_CHAT_REPLIES = [
  '嗯…我也一直想着你。',
  '看到你的消息，我忍不住笑了。',
  '今天排练差点走神，都怪你。',
  '晚安。梦里见，只能你我知道的那种。',
  '别给别人发这种表情…我会吃醋，虽然我没资格说。',
  '下次戴那条项链吧，我认得。',
]

function buildSecretPartnerReply(partner: SecretPartner, template: string) {
  return template.replace(/\{name\}/g, partner.name)
}

function normalizeSecretState(s: Partial<SecretRomanceState>): SecretRomanceState {
  return {
    partner: s.partner ?? null,
    affection: s.affection ?? 0,
    exposure: s.exposure ?? 0,
    messages: s.messages ?? [],
    togetherDays: s.togetherDays ?? 0,
    startedAt: s.startedAt ?? null,
  }
}

function SecretRomanceView({ profile, onActivity }: { profile: Profile, onActivity: () => void }) {
  const [state, setState] = useLocalStorage<SecretRomanceState>('secret_romance', {
    partner: null,
    affection: 0,
    exposure: 0,
    messages: [],
    togetherDays: 0,
    startedAt: null,
  })
  const [input, setInput] = useState('')
  const [toast, setToast] = useState<string | null>(null)
  const [pickerMode, setPickerMode] = useState<'preset' | 'custom'>('preset')
  const [customName, setCustomName] = useState('')
  const [customEmoji, setCustomEmoji] = useState<string>(SECRET_EMOJI_PICKER[0])
  const [customCompany, setCustomCompany] = useState('')
  const [customRole, setCustomRole] = useState('')
  const [customTagline, setCustomTagline] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  const romance = normalizeSecretState(state)

  const showToast = (msg: string, ms = 1600) => {
    setToast(msg)
    setTimeout(() => setToast(null), ms)
  }

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [romance.messages.length])

  useEffect(() => {
    if (!romance.startedAt) return
    const days = Math.max(1, Math.floor((Date.now() - romance.startedAt) / 86400000) + 1)
    if (days !== romance.togetherDays) {
      setState(s => ({ ...normalizeSecretState(s), togetherDays: days }))
    }
  }, [romance.startedAt, romance.togetherDays, setState])

  const appendMessage = (msg: Omit<SecretRomanceMessage, 'id'>) => {
    setState(s => {
      const n = normalizeSecretState(s)
      const full: SecretRomanceMessage = {
        ...msg,
        id: `sr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      }
      return { ...n, messages: [...n.messages, full].slice(-120) }
    })
  }

  const partnerReply = (content: string, delay = 800) => {
    setTimeout(() => {
      appendMessage({ sender: 'partner', content, timestamp: Date.now() })
    }, delay)
  }

  const schedulePartnerBurst = () => {
    if (Math.random() > 0.4) return
    const extras = [
      '对了…刚看到有人扒同款外套，我换了一件才出门。',
      '下次约会还是老地方吧，老板会帮我们挡镜头。',
      '你要是在泡泡里别提我，经纪人会看关键词…',
    ]
    setTimeout(() => partnerReply(extras[Math.floor(Math.random() * extras.length)], 0), 1500)
  }

  const startRomance = (partner: SecretPartner) => {
    const intro = partner.tagline
      ? `${partner.tagline} —— 想我的时候，就来这里。`
      : '答应我，别在公开场合提我的名字。想我的时候，就来这里。'
    setState({
      partner,
      affection: 18,
      exposure: 8,
      messages: [
        {
          id: 'sr-w1',
          sender: 'partner',
          content: `…${profile.name}？我是${partner.name}（${partner.role}）。我们之间的联系，只能留在这个对话框里。`,
          timestamp: Date.now(),
        },
        { id: 'sr-w2', sender: 'partner', content: intro, timestamp: Date.now() + 50 },
      ],
      togetherDays: 1,
      startedAt: Date.now(),
    })
    setPickerMode('preset')
    setCustomName('')
    setCustomCompany('')
    setCustomRole('')
    setCustomTagline('')
    onActivity()
  }

  const buildCustomPartner = (): SecretPartner | null => {
    const name = customName.trim()
    if (!name) return null
    return {
      id: `custom-${Date.now()}`,
      name,
      emoji: customEmoji,
      company: customCompany.trim() || '未公开',
      role: customRole.trim() || '神秘身份',
      tagline: customTagline.trim() || `和 ${profile.name} 之间，只有黑夜知道的故事`,
      custom: true,
    }
  }

  const startCustomRomance = () => {
    const partner = buildCustomPartner()
    if (!partner) {
      showToast('请先填写对方的名字')
      return
    }
    startRomance(partner)
  }

  const sendMessage = () => {
    if (!input.trim() || !romance.partner) return
    appendMessage({ sender: 'me', content: input.trim(), timestamp: Date.now() })
    setInput('')
    onActivity()
    setState(s => {
      const n = normalizeSecretState(s)
      return {
        ...n,
        affection: Math.min(100, n.affection + 2),
        exposure: Math.min(100, n.exposure + 1),
      }
    })
    const tpl = SECRET_CHAT_REPLIES[Math.floor(Math.random() * SECRET_CHAT_REPLIES.length)]
    partnerReply(buildSecretPartnerReply(romance.partner, tpl), 550)
    schedulePartnerBurst()
  }

  type SecretAction = 'date' | 'call' | 'letter' | 'stargaze'

  const runAction = (action: SecretAction) => {
    if (!romance.partner) return
    const config: Record<SecretAction, { label: string; aff: number; exp: number; myMsg: string; replies: string[] }> = {
      date: {
        label: '秘密约会',
        aff: 12,
        exp: 10,
        myMsg: '今晚后门见，我带了围巾。别走正门。',
        replies: ['我提前到了…躲在阴影里等你，心跳好快', '牵手只有三秒，但够我开心一整周'],
      },
      call: {
        label: '深夜语音',
        aff: 8,
        exp: 6,
        myMsg: '你睡了吗？就五分钟，用气声说话…',
        replies: ['你的声音好好听…我不想挂电话', '我戴着耳机躲在被窝里，怕室友听见'],
      },
      letter: {
        label: '手写情书',
        aff: 18,
        exp: 4,
        myMsg: '信夹在练习册里，别被经纪人翻到。',
        replies: ['我读了三遍…脸好烫，你是故意的吧', '会珍藏的。这是我们之间唯一的证据'],
      },
      stargaze: {
        label: '天台看星',
        aff: 15,
        exp: 12,
        myMsg: '十一点半楼顶，走楼梯，别坐电梯。',
        replies: ['城里居然也能看见这么多星星', '要是能光明正大站在一起就好了…'],
      },
    }
    const c = config[action]
    appendMessage({ sender: 'me', content: `【${c.label}】${c.myMsg}`, timestamp: Date.now() })
    setState(s => {
      const n = normalizeSecretState(s)
      return {
        ...n,
        affection: Math.min(100, n.affection + c.aff),
        exposure: Math.min(100, n.exposure + c.exp),
      }
    })
    onActivity()
    setToast(`${c.label} · 好感 +${c.aff}`)
    setTimeout(() => setToast(null), 1600)
    c.replies.forEach((r, i) => partnerReply(r, 850 + i * 1000))
    if (romance.exposure + c.exp >= 70) {
      setTimeout(() => partnerReply('刚才走廊好像有镜头闪了一下…我们最近是不是太大胆了？', 0), 3000)
    }
  }

  const endRomance = () => {
    if (!confirm('确定结束这段秘密恋爱？所有聊天记录将清除。')) return
    setState({ partner: null, affection: 0, exposure: 0, messages: [], togetherDays: 0, startedAt: null })
  }

  if (!romance.partner) {
    return (
      <div className="p-3 sm:p-4 space-y-3 pb-8">
        {toast && (
          <div className="text-center text-xs font-semibold text-pink-600 bg-pink-50 py-1.5 rounded-lg border border-pink-100">
            {toast}
          </div>
        )}
        <div className="ins-card p-4 bg-gradient-to-br from-rose-50/90 to-pink-50 border-pink-200">
          <div className="flex items-center gap-2 text-pink-600 mb-2">
            <Lock size={16} strokeWidth={2} />
            <span className="text-[10px] font-bold tracking-wide">端到端加密 · 仅你们可见</span>
          </div>
          <h2 className="text-base font-bold text-slate-800">秘密恋爱</h2>
          <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
            在聚光灯之外，选择一位不能公开的人。可挑选推荐角色，也可自定义 TA 的名字与身份。
          </p>
        </div>

        <div className="flex gap-2 p-1 bg-pink-50/80 rounded-xl border border-pink-100">
          <button
            type="button"
            onClick={() => setPickerMode('preset')}
            className={cn(
              'flex-1 py-2 text-[11px] font-bold rounded-lg transition-colors',
              pickerMode === 'preset' ? 'bg-white text-pink-600 shadow-sm' : 'text-pink-400',
            )}
          >
            推荐对象
          </button>
          <button
            type="button"
            onClick={() => setPickerMode('custom')}
            className={cn(
              'flex-1 py-2 text-[11px] font-bold rounded-lg transition-colors',
              pickerMode === 'custom' ? 'bg-white text-pink-600 shadow-sm' : 'text-pink-400',
            )}
          >
            自定义
          </button>
        </div>

        {pickerMode === 'custom' ? (
          <div className="ins-card p-3.5 space-y-3">
            <p className="text-[11px] font-semibold text-pink-500">设定你的秘密恋人</p>

            <div>
              <label className="text-[10px] font-semibold text-slate-500 mb-1 block">名字 *</label>
              <input
                type="text"
                value={customName}
                onChange={e => setCustomName(e.target.value)}
                placeholder="例如：林予深"
                maxLength={12}
                className="w-full ins-input px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="text-[10px] font-semibold text-slate-500 mb-1 block">头像表情</label>
              <div className="grid grid-cols-6 gap-1.5">
                {SECRET_EMOJI_PICKER.map(emoji => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => setCustomEmoji(emoji)}
                    className={cn(
                      'aspect-square rounded-lg text-lg flex items-center justify-center',
                      customEmoji === emoji ? 'bg-pink-100 ring-2 ring-pink-400' : 'bg-pink-50/80',
                    )}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] font-semibold text-slate-500 mb-1 block">所属公司 / 背景</label>
              <input
                type="text"
                value={customCompany}
                onChange={e => setCustomCompany(e.target.value)}
                placeholder="如 SM、HYBE、圈外、剧组…"
                maxLength={16}
                className="w-full ins-input px-3 py-2 text-sm"
                list="secret-company-list"
              />
              <datalist id="secret-company-list">
                {AGENCIES.map(a => (
                  <option key={a} value={a} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="text-[10px] font-semibold text-slate-500 mb-1 block">身份</label>
              <input
                type="text"
                value={customRole}
                onChange={e => setCustomRole(e.target.value)}
                placeholder="如：男团主舞、演员、制作人、青梅竹马…"
                maxLength={20}
                className="w-full ins-input px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="text-[10px] font-semibold text-slate-500 mb-1 block">一句话设定（选填）</label>
              <textarea
                value={customTagline}
                onChange={e => setCustomTagline(e.target.value)}
                placeholder="描述你们之间的秘密关系…"
                maxLength={60}
                rows={2}
                className="w-full bg-pink-50/80 border border-pink-100/60 rounded-xl px-3 py-2 text-sm text-neutral-800 resize-none outline-none focus:ring-1 focus:ring-pink-200"
              />
            </div>

            {(customName.trim() || customRole.trim()) && (
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-pink-50/60 border border-pink-100">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-xl shrink-0">
                  {customEmoji}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm text-slate-800">{customName.trim() || '未命名'}</div>
                  <p className="text-[10px] text-slate-400">
                    {[customCompany.trim(), customRole.trim()].filter(Boolean).join(' · ') || '待填写身份'}
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={startCustomRomance}
              className="w-full ins-btn-primary py-2.5 text-sm active:scale-[0.98] transition-transform"
            >
              开始秘密恋爱
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-semibold text-pink-500 px-1">选择恋爱对象</p>
            <div className="space-y-2">
              {SECRET_PARTNER_CANDIDATES.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => startRomance(p)}
                  className="w-full ins-card p-3.5 text-left active:scale-[0.98] transition-transform hover:border-pink-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-pink-50 flex items-center justify-center text-2xl shrink-0">
                      {p.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-800">{p.name}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-pink-100 text-pink-600 font-bold">{p.company}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5">{p.role}</p>
                      <p className="text-[11px] text-pink-500/90 mt-1 line-clamp-2">{p.tagline}</p>
                    </div>
                    <ChevronRight size={16} className="text-pink-300 shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    )
  }

  const partner = romance.partner
  const affLabel =
    romance.affection >= 80 ? '热恋中' : romance.affection >= 50 ? '暧昧升温' : romance.affection >= 25 ? '心动萌芽' : '刚刚起步'
  const riskHigh = romance.exposure >= 70

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="shrink-0 px-3 py-3 bg-gradient-to-r from-rose-50 to-pink-50 border-b border-pink-100">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-10 h-10 rounded-full bg-white border border-pink-100 flex items-center justify-center text-xl shrink-0">
              {partner.emoji}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-sm text-slate-800 truncate">{partner.name}</span>
                {partner.custom && (
                  <span className="text-[8px] px-1 py-px rounded bg-violet-100 text-violet-600 font-bold shrink-0">自定义</span>
                )}
                <Lock size={12} className="text-pink-400 shrink-0" />
              </div>
              <p className="text-[10px] text-slate-500">{partner.company} · {partner.role}</p>
            </div>
          </div>
          <button type="button" onClick={endRomance} className="text-[10px] text-slate-400 underline shrink-0">
            结束
          </button>
        </div>
        <div className="mt-3 space-y-2">
          <div>
            <div className="flex justify-between text-[10px] mb-1">
              <span className="text-pink-600 font-semibold">好感 · {affLabel}</span>
              <span className="text-pink-500 tabular-nums">{romance.affection}%</span>
            </div>
            <div className="h-1.5 bg-pink-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-pink-400 to-rose-400 transition-all" style={{ width: `${romance.affection}%` }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[10px] mb-1">
              <span className={cn('font-semibold flex items-center gap-0.5', riskHigh ? 'text-red-500' : 'text-slate-500')}>
                <Eye size={10} /> 曝光风险
              </span>
              <span className={cn('tabular-nums', riskHigh ? 'text-red-500 font-bold' : 'text-slate-400')}>{romance.exposure}%</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={cn('h-full transition-all', riskHigh ? 'bg-red-400' : 'bg-slate-300')}
                style={{ width: `${romance.exposure}%` }}
              />
            </div>
          </div>
          <p className="text-[9px] text-center text-pink-400/90">秘密恋爱第 {romance.togetherDays} 天</p>
        </div>
      </div>

      {toast && (
        <div className="mx-3 mt-2 text-center text-xs font-semibold text-pink-600 bg-pink-50 py-1.5 rounded-lg border border-pink-100 animate-message-in">
          {toast}
        </div>
      )}

      {riskHigh && (
        <div className="mx-3 mt-2 px-3 py-2 bg-red-50 border border-red-100 rounded-xl flex items-start gap-2">
          <AlertTriangle size={14} className="text-red-400 shrink-0 mt-0.5" />
          <p className="text-[10px] text-red-500 leading-relaxed">狗仔似乎察觉到了蛛丝马迹，近期互动请谨慎…</p>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-3 space-y-2 scrollbar-hide min-h-0">
        {romance.messages.map(msg => (
          <div key={msg.id} className={cn('flex', msg.sender === 'me' ? 'justify-end' : 'justify-start')}>
            <div
              className={cn(
                'max-w-[85%] px-3 py-2 rounded-2xl text-[13px] leading-relaxed shadow-sm',
                msg.sender === 'me'
                  ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-br-md'
                  : 'bg-white text-slate-700 border border-pink-100 rounded-bl-md'
              )}
            >
              <p>{msg.content}</p>
              <div className={cn('text-[9px] mt-1 opacity-70', msg.sender === 'me' ? 'text-right' : 'text-left')}>
                {formatMessageTime(msg.timestamp)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="shrink-0 border-t border-pink-100 bg-white safe-bottom">
        <div className="px-2 pt-2 pb-1 grid grid-cols-4 gap-1">
          <button type="button" onClick={() => runAction('date')} className="flex flex-col items-center gap-0.5 py-2 rounded-xl bg-pink-50 active:scale-95">
            <Coffee size={16} className="text-pink-500" />
            <span className="text-[9px] text-pink-600 font-medium">秘密约会</span>
          </button>
          <button type="button" onClick={() => runAction('call')} className="flex flex-col items-center gap-0.5 py-2 rounded-xl bg-pink-50 active:scale-95">
            <Moon size={16} className="text-pink-500" />
            <span className="text-[9px] text-pink-600 font-medium">深夜语音</span>
          </button>
          <button type="button" onClick={() => runAction('letter')} className="flex flex-col items-center gap-0.5 py-2 rounded-xl bg-pink-50 active:scale-95">
            <PenLine size={16} className="text-pink-500" />
            <span className="text-[9px] text-pink-600 font-medium">手写情书</span>
          </button>
          <button type="button" onClick={() => runAction('stargaze')} className="flex flex-col items-center gap-0.5 py-2 rounded-xl bg-pink-50 active:scale-95">
            <Sparkles size={16} className="text-pink-500" />
            <span className="text-[9px] text-pink-600 font-medium">天台看星</span>
          </button>
        </div>
        <div className="px-3 py-2 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="悄悄说句话…"
            className="flex-1 min-w-0 ins-input px-4 py-2.5 text-sm"
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
          />
          <button type="button" onClick={sendMessage} className="ins-btn-primary px-4 py-2.5 text-sm shrink-0">
            发送
          </button>
        </div>
      </div>
    </div>
  )
}

function ProfileView({ profile, onUpdate }: { profile: Profile, onUpdate: (p: Profile) => void }) {
  const genderLabel = profile.gender === 'male' ? '男' : '女'
  const careerLabel = profile.careerType === 'solo' ? 'SOLO' : '团体'
  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col items-center gap-4 py-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800">{profile.name}</h2>
          <p className="text-sm text-pink-400 font-medium mt-1">粉丝名：{profile.fanName}</p>
        </div>
      </div>

      <div className="ins-card p-4 space-y-2.5 text-sm">
        <div className="text-xs font-semibold text-pink-500 mb-1">基本信息</div>
        <div className="flex justify-between"><span className="text-slate-400">性别</span><span className="font-medium text-slate-800">{genderLabel}</span></div>
        <div className="flex justify-between"><span className="text-slate-400">年龄</span><span className="font-medium text-slate-800">{profile.age} 岁</span></div>
        <div className="flex justify-between"><span className="text-slate-400">国家</span><span className="font-medium text-slate-800">{profile.country}</span></div>
        <div className="flex justify-between"><span className="text-slate-400">公司</span><span className="font-medium text-pink-600">{profile.company}</span></div>
        <div className="flex justify-between"><span className="text-slate-400">活动形式</span><span className="font-medium text-slate-800">{careerLabel}</span></div>
        <div className="flex justify-between"><span className="text-slate-400">出道</span><span className="font-medium text-slate-800">{profile.debutYears} 年</span></div>
        <div className="flex justify-between"><span className="text-slate-400">粉丝数</span><span className="font-medium text-pink-600">{formatFollowersCount(profile.followers)}</span></div>
        {profile.mbti && (
          <div className="flex justify-between"><span className="text-slate-400">MBTI</span><span className="font-medium text-slate-800">{profile.mbti}</span></div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="bg-white p-3 rounded-xl border border-neutral-100 shadow-sm">
          <div className="text-xl font-semibold text-pink-600">{(profile.followers / 10000).toFixed(1)}W</div>
          <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">粉丝数</div>
        </div>
        <div className="bg-white p-3 rounded-xl border border-neutral-100 shadow-sm">
          <div className="text-xl font-semibold text-pink-600">LV.{profile.level}</div>
          <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">等级</div>
        </div>
        <div className="bg-white p-3 rounded-xl border border-neutral-100 shadow-sm">
          <div className="text-xl font-semibold text-pink-600">{profile.exp}</div>
          <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">当前经验</div>
        </div>
      </div>

      <div className="space-y-4 pt-4">
        <button 
          onClick={() => {
            if (confirm('确定要重置模拟器吗？所有数据都将丢失。')) {
              localStorage.clear()
              window.location.reload()
            }
          }}
          className="w-full py-4 text-pink-600 font-semibold bg-pink-50 rounded-2xl hover:bg-pink-100 transition-colors border border-pink-100"
        >
          重置我的爱豆人生
        </button>
      </div>
    </div>
  )
}

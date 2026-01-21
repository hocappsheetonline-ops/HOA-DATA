
import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Brain, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  Users, 
  Zap, 
  Award, 
  ChevronDown,
  ChevronUp,
  Mail,
  Facebook,
  Linkedin,
  X,
  ShieldCheck,
  Rocket
} from 'lucide-react';

// --- Sub-components ---

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 glass-card border-b border-slate-200/50 py-4">
    <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-200">
          <Brain className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-extrabold tracking-tighter text-slate-900">AI<span className="text-purple-600">MASTERY</span></span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
        <a href="#benefits" className="hover:text-purple-600 transition-colors">Lợi ích</a>
        <a href="#curriculum" className="hover:text-purple-600 transition-colors">Lộ trình</a>
        <a href="#instructor" className="hover:text-purple-600 transition-colors">Giảng viên</a>
        <a href="#pricing" className="bg-gradient-to-r from-cyan-600 to-purple-600 px-6 py-2.5 rounded-full text-white font-bold hover:opacity-90 transition-all glow-button shadow-xl">
          Đăng ký ngay
        </a>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative pt-40 pb-24 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-purple-600 text-xs font-bold mb-8 shadow-sm">
          <Zap className="w-3 h-3" /> CHƯƠNG TRÌNH ĐÀO TẠO AI SỐ 1 VIỆT NAM
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 text-slate-900 tracking-tight">
          Làm Chủ <span className="gradient-text">Kỷ Nguyên AI</span> <br/>Từ Con Số 0
        </h1>
        <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
          Đừng để bị bỏ lại phía sau. X2 hiệu suất công việc và nâng tầm sự nghiệp với lộ trình thực chiến tinh gọn nhất.
        </p>
        <div className="flex flex-col sm:flex-row gap-5">
          <a href="#pricing" className="px-10 py-4.5 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-2xl text-lg font-bold text-white flex items-center justify-center gap-2 glow-button shadow-2xl">
            Nhận Ưu Đãi 50% Ngay <ArrowRight className="w-5 h-5" />
          </a>
          <button className="px-10 py-4.5 glass-card bg-white rounded-2xl text-lg font-bold text-slate-700 flex items-center justify-center gap-2 hover:bg-slate-50 transition-all border border-slate-200">
            Xem Syllabus Chi Tiết
          </button>
        </div>
        <div className="mt-12 flex items-center gap-5">
          <div className="flex -space-x-3">
            {[1,2,3,4].map(i => (
              <img key={i} src={`https://i.pravatar.cc/150?u=${i+10}`} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" alt="student" />
            ))}
          </div>
          <div>
            <p className="text-sm text-slate-600">
              <span className="text-slate-900 font-bold">2,500+</span> học viên hài lòng
            </p>
            <div className="flex items-center gap-1 text-amber-400 mt-1">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
          </div>
        </div>
      </div>
      <div className="relative">
        <div className="relative z-10 animate-float">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-purple-500 rounded-[3rem] blur-2xl opacity-20 -z-10 transform rotate-6"></div>
          <img 
            src="https://images.unsplash.com/photo-1620712943543-bcc4638d9980?auto=format&fit=crop&q=80&w=800" 
            className="rounded-[3rem] border-8 border-white shadow-2xl object-cover aspect-[4/5] md:aspect-auto"
            alt="AI Visual" 
          />
        </div>
        <div className="absolute -bottom-8 -left-8 glass-card bg-white/90 p-5 rounded-3xl z-20 border-white border shadow-2xl animate-pulse">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan-100 rounded-2xl"><Cpu className="text-cyan-600 w-7 h-7" /></div>
            <div>
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">AI Integration</div>
              <div className="text-xl font-extrabold text-slate-900">Success 100%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TrustWall = () => (
  <section className="py-16 bg-slate-50 border-y border-slate-200/60">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <p className="text-sm text-slate-400 uppercase tracking-[0.25em] mb-10 font-bold">Đối tác & Cộng đồng học viên từ</p>
      <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
        {['Google', 'Microsoft', 'FPT', 'Viettel', 'Vingroup', 'Grab'].map(name => (
          <span key={name} className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter">{name}</span>
        ))}
      </div>
    </div>
  </section>
);

const PainPoints = () => (
  <section className="py-24 max-w-7xl mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-5xl font-extrabold mb-5 text-slate-900">Bạn Có Đang <span className="text-rose-600">Lo Lắng?</span></h2>
      <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">Trong kỷ nguyên Generative AI, người không biết dùng AI sẽ sớm bị thay thế bởi người giỏi dùng AI.</p>
    </div>
    <div className="grid md:grid-cols-3 gap-8">
      {[
        { title: "Mất Lợi Thế Cạnh Tranh", desc: "Sợ hãi bị AI thay thế hoặc tụt hậu so với đồng nghiệp năng suất hơn.", icon: <ShieldCheck className="text-rose-500" />, bg: "bg-rose-50" },
        { title: "Quá Tải Công Cụ", desc: "Quá nhiều công cụ mới mỗi ngày khiến bạn choáng ngợp và không biết chọn cái nào.", icon: <Rocket className="text-purple-500" />, bg: "bg-purple-50" },
        { title: "Thiếu Kỹ Năng Thực Chiến", desc: "Biết sơ qua về ChatGPT nhưng chưa biết cách tạo ra quy trình làm việc tự động.", icon: <Users className="text-cyan-500" />, bg: "bg-cyan-50" }
      ].map((item, idx) => (
        <div key={idx} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl hover:shadow-purple-100 transition-all group duration-500">
          <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
            {item.icon}
          </div>
          <h3 className="text-2xl font-bold mb-4 text-slate-900">{item.title}</h3>
          <p className="text-slate-500 leading-relaxed text-lg">{item.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

const Benefits = () => (
  <section id="benefits" className="py-24 bg-slate-50/50">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div className="order-2 lg:order-1">
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { title: "X2 Năng Suất", desc: "Hoàn thành công việc cả ngày chỉ trong 3-4 giờ nhờ automation.", icon: <Zap className="text-amber-500" /> },
              { title: "Master Prompting", desc: "Sở hữu kỹ năng đặt câu hỏi thượng thừa để điều khiển mọi AI.", icon: <Brain className="text-purple-600" /> },
              { title: "Content Automation", desc: "Tự động hóa sáng tạo nội dung từ bài viết đến hình ảnh, video.", icon: <Star className="text-cyan-500" /> },
              { title: "Cơ Hội Thu Nhập", desc: "Xây dựng các sản phẩm AI riêng để tạo nguồn thu nhập thụ động.", icon: <Award className="text-emerald-500" /> }
            ].map((benefit, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-all border border-slate-100">
                <div className="mb-5">{benefit.icon}</div>
                <h4 className="font-extrabold text-slate-900 mb-2 text-lg">{benefit.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8 text-slate-900 tracking-tight">Trở Thành <span className="gradient-text">Top 1%</span> Chuyên Gia AI Thực Chiến</h2>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed">
            Khóa học không chỉ dạy công cụ. Chúng tôi đào tạo tư duy "AI-First" giúp bạn dẫn đầu trong sự nghiệp.
          </p>
          <div className="space-y-5">
            {[
              "Học qua Case-study thực tế từ doanh nghiệp",
              "Hỗ trợ cầm tay chỉ việc trong suốt 12 tuần",
              "Cập nhật nội dung mới miễn phí trọn đời",
              "Tham gia cộng đồng AI tinh hoa tại Việt Nam"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-6 h-6 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="font-semibold text-slate-700">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Curriculum = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const modules = [
    { title: "Module 1: Mindset & Tổng Quan Hệ Sinh Thái AI", content: "Hiểu sâu về cấu tạo của ChatGPT, Claude, Gemini và lộ trình phát triển của AGI trong tương lai." },
    { title: "Module 2: Advanced Prompt Engineering", content: "Làm chủ 12 kỹ thuật viết prompt chuyên sâu: Few-shot, Chain-of-Thought, Meta-prompting." },
    { title: "Module 3: Visual & Audio AI Generation", content: "Tạo ảnh nghệ thuật với Midjourney, thiết kế UI/UX với AI và làm video bằng Sora/HeyGen." },
    { title: "Module 4: Xây Dựng AI Agent & Workflow Automation", content: "Tự động hóa toàn bộ quy trình làm việc với Zapier, Make và xây dựng Custom GPTs cho cá nhân." },
    { title: "Module 5: Portfolio & Capstone Project", content: "Xây dựng dự án AI thực tế và chuẩn bị hồ sơ ứng tuyển vị trí AI Specialist." }
  ];

  return (
    <section id="curriculum" className="py-24 max-w-4xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold mb-4 text-slate-900">Lộ Trình <span className="text-purple-600">12 Tuần</span> Tinh Gọn</h2>
        <p className="text-slate-500 text-lg">Hệ thống kiến thức được sắp xếp logic từ cơ bản đến nâng cao</p>
      </div>
      <div className="space-y-4">
        {modules.map((m, i) => (
          <div key={i} className="bg-white rounded-3xl overflow-hidden border border-slate-200 transition-all shadow-sm">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              className="w-full p-8 flex justify-between items-center text-left hover:bg-slate-50"
            >
              <div className="flex items-center gap-5">
                <span className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-sm">{i+1}</span>
                <span className="font-extrabold text-slate-800 text-lg md:text-xl">{m.title}</span>
              </div>
              {openIndex === i ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
            </button>
            {openIndex === i && (
              <div className="px-8 pb-8 pt-2 text-slate-600 border-t border-slate-100 leading-relaxed text-lg animate-fadeIn">
                {m.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

const Instructor = () => (
  <section id="instructor" className="py-24 bg-slate-900 text-white overflow-hidden relative">
    <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 blur-[100px] rounded-full"></div>
    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
      <div className="relative group">
        <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border-8 border-white/5 relative z-10">
          <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800" alt="Instructor" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
        </div>
        <div className="absolute -bottom-10 -right-6 bg-white p-8 rounded-3xl shadow-2xl z-20">
          <div className="text-xs font-black text-purple-600 uppercase tracking-widest mb-2">Lead Instructor</div>
          <div className="text-2xl font-black text-slate-900">Dr. Alex Nguyen</div>
        </div>
      </div>
      <div>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-8 italic">Được Dẫn Dắt Bởi <span className="text-cyan-400">Chuyên Gia</span></h2>
        <p className="text-xl text-slate-300 mb-8 leading-relaxed font-light">
          Hơn 12 năm kinh nghiệm thực chiến trong lĩnh vực Trí Tuệ Nhân Tạo, từng đảm nhiệm các vị trí quan trọng tại các Big Tech toàn cầu.
        </p>
        <div className="space-y-6">
          {[
            "Cựu Senior AI Architect tại Microsoft (Mỹ)",
            "Tiến sĩ Khoa học Máy tính - ĐH Stanford",
            "Đã đào tạo cho 50+ doanh nghiệp hàng đầu VN ứng dụng AI"
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <Award className="text-cyan-400 w-6 h-6 flex-shrink-0 mt-1" />
              <span className="text-lg font-semibold text-slate-200">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Pricing = () => {
  const [timeLeft, setTimeLeft] = useState(172800);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}g : ${m}p : ${s}s`;
  };

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-6xl font-black mb-6 text-slate-900">Mức Phí <span className="text-purple-600 italic underline">Đầu Tư</span></h2>
        <p className="text-slate-500 mb-16 text-lg">Khoản đầu tư nhỏ hôm nay cho sự nghiệp rạng rỡ ngày mai.</p>
        
        <div className="max-w-lg mx-auto relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-rose-600 text-white px-8 py-2 rounded-full text-sm font-black z-20 shadow-xl shadow-rose-200 animate-bounce tracking-widest">
            DUY NHẤT HÔM NAY
          </div>
          <div className="bg-slate-50 p-12 rounded-[3.5rem] border border-slate-200 relative z-10 shadow-2xl shadow-slate-200/50">
            <div className="mb-10">
              <div className="text-slate-400 line-through text-2xl font-bold mb-2">5.990.000 VNĐ</div>
              <div className="text-6xl font-black text-slate-900 my-4 tracking-tighter">2.990.000 VNĐ</div>
              <div className="inline-block px-4 py-1.5 bg-cyan-100 text-cyan-700 rounded-lg text-xs font-black uppercase tracking-widest">
                Trọn gói 12 tuần thực chiến
              </div>
            </div>
            
            <div className="space-y-5 mb-12 text-left bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              {[
                "12 buổi học Online trực tiếp cùng Giảng viên",
                "Kho tài liệu & Prompt Library trị giá 2tr",
                "Tặng tài khoản ChatGPT Plus & Claude 3",
                "Chứng chỉ hoàn thành có giá trị Quốc tế",
                "Hỗ trợ 1-1 không giới hạn qua Slack/Zalo"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <CheckCircle2 className="text-emerald-500 w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-semibold">{item}</span>
                </div>
              ))}
            </div>
            
            <button className="w-full py-6 bg-slate-900 text-white rounded-[2rem] text-2xl font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 mb-8 flex items-center justify-center gap-3">
              ĐĂNG KÝ NGAY <ArrowRight />
            </button>
            
            <div className="p-5 bg-white rounded-2xl border border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-black uppercase">Kết thúc sau:</span>
              <span className="text-2xl font-mono font-black text-rose-600">{formatTime(timeLeft)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => (
  <section className="py-24 max-w-4xl mx-auto px-4">
    <h2 className="text-4xl font-extrabold mb-16 text-center text-slate-900 italic">Câu Hỏi Thường Gặp</h2>
    <div className="space-y-6">
      {[
        { q: "Tôi không có nền tảng IT liệu có theo kịp không?", a: "Lộ trình học được thiết kế đặc thù cho người không chuyên. Chúng tôi tập trung 80% vào kỹ năng ứng dụng (No-code/Low-code) để bạn có kết quả ngay lập tức." },
        { q: "Nếu bận không tham gia buổi học trực tiếp được thì sao?", a: "Toàn bộ buổi học đều được ghi hình chất lượng cao và upload lên hệ thống LMS riêng. Bạn có thể xem lại bất cứ khi nào." },
        { q: "Khóa học này khác gì so với các tài liệu miễn phí trên Youtube?", a: "Chúng tôi mang đến hệ thống kiến thức có cấu trúc, các Prompt Library độc quyền và đặc biệt là sự đồng hành 1-1 từ Chuyên gia để giải quyết bài toán thực tế của bạn." }
      ].map((item, i) => (
        <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:border-slate-300 transition-colors">
          <h4 className="font-black text-slate-900 text-xl mb-4 flex items-center gap-4">
            <span className="w-8 h-8 bg-slate-100 text-slate-900 rounded-xl flex items-center justify-center text-sm font-black">?</span>
            {item.q}
          </h4>
          <p className="text-slate-600 text-lg pl-12 leading-relaxed">{item.a}</p>
        </div>
      ))}
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-16 border-t border-slate-100 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-16">
      <div className="col-span-2">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
            <Brain className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-slate-900">AI<span className="text-purple-600">MASTERY</span></span>
        </div>
        <p className="text-slate-500 text-lg leading-relaxed max-w-sm mb-8 font-medium">
          Dẫn đầu kỷ nguyên Trí tuệ nhân tạo. Sứ mệnh của chúng tôi là giúp người Việt làm chủ công nghệ và vươn tầm thế giới.
        </p>
        <div className="flex gap-4">
          {[Facebook, Linkedin, X, Mail].map((Icon, i) => (
            <a key={i} href="#" className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-slate-900 hover:shadow-lg transition-all border border-slate-100">
              <Icon className="w-6 h-6" />
            </a>
          ))}
        </div>
      </div>
      <div>
        <h5 className="font-black text-slate-900 mb-8 uppercase tracking-widest text-sm">Chương Trình</h5>
        <ul className="space-y-4 text-slate-500 font-bold text-sm">
          <li><a href="#" className="hover:text-purple-600 transition-colors">Về khóa học</a></li>
          <li><a href="#" className="hover:text-purple-600 transition-colors">Lộ trình học tập</a></li>
          <li><a href="#" className="hover:text-purple-600 transition-colors">Blog kiến thức</a></li>
          <li><a href="#" className="hover:text-purple-600 transition-colors">Hỏi đáp (FAQ)</a></li>
        </ul>
      </div>
      <div>
        <h5 className="font-black text-slate-900 mb-8 uppercase tracking-widest text-sm">Liên Hệ</h5>
        <div className="space-y-6 text-sm text-slate-500 font-bold">
          <p>Tòa nhà Innovation Lab, Q.1, TP. Hồ Chí Minh</p>
          <p>Email: hotro@aimastery.edu.vn</p>
          <p>Hotline: 1900 8888 66</p>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm font-bold">
      <p>© 2024 AI Mastery Academy. Designed for the Future.</p>
      <div className="flex gap-8">
        <a href="#">Security</a>
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-purple-100 selection:text-purple-600">
      <Navbar />
      <Hero />
      <TrustWall />
      <PainPoints />
      <Benefits />
      <Curriculum />
      <Instructor />
      <Pricing />
      <FAQ />
      
      {/* Final CTA */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-100/50 blur-[120px] rounded-full -z-10"></div>
        <div className="max-w-5xl mx-auto bg-slate-900 p-16 md:p-24 rounded-[4rem] text-center relative overflow-hidden shadow-[0_50px_100px_-15px_rgba(0,0,0,0.3)]">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
          
          <h2 className="text-4xl md:text-7xl font-black text-white mb-10 leading-tight">
            Đừng Chờ Đợi <br /><span className="text-cyan-400 italic">Kỷ Nguyên Mới</span>
          </h2>
          <p className="text-slate-300 text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Hàng nghìn người đã bứt phá. Bạn đã sẵn sàng để trở thành người tiếp theo? Ưu đãi giảm 50% chỉ còn hiệu lực trong hôm nay.
          </p>
          <div className="flex flex-col items-center gap-6">
            <a href="#pricing" className="inline-flex items-center gap-4 px-16 py-6 bg-white text-slate-900 rounded-full font-black text-2xl hover:scale-105 transition-all shadow-2xl">
              THAM GIA NGAY <ArrowRight className="w-8 h-8" />
            </a>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">Hoàn tiền 100% nếu không hài lòng</p>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}


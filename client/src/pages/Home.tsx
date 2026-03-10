import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Heart, Download } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-purple-100/20"
            : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663332126399/RFeZvLNGxqj8KKbDx6dvbd/logo_be95f15e.png"
              alt="AI Beauty Muse"
              className="h-8 w-8"
            />
            <span className="font-bold text-lg bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI Beauty Muse
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#features" className="text-sm text-slate-600 hover:text-purple-600 transition">
              功能
            </a>
            <a href="#download" className="text-sm text-slate-600 hover:text-purple-600 transition">
              下載
            </a>
            <Button
              size="sm"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg transition-shadow"
            >
              立即開始
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background with gradient and pattern */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663332126399/RFeZvLNGxqj8KKbDx6dvbd/hero-bg_40fb3118.jpg')`,
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-white"></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100/50 border border-purple-200/50 mb-8 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-700">
                AI + 命理 = 專屬美學
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                釋放您的內在能量
              </span>
              <br />
              <span className="text-slate-900">定義專屬美學</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto">
              結合 AI 智慧與東方命理，為您量身打造從髮型、妝容到穿搭的個性化美學方案。讓美麗由內而外綻放，每一次改變都是對自己的深度認識。
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-2xl transition-all hover:scale-105 text-white"
              >
                <Download className="w-5 h-5 mr-2" />
                立即下載
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-purple-200 hover:bg-purple-50 transition"
              >
                了解更多
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 pt-8 border-t border-purple-100/30">
              <div>
                <div className="text-2xl md:text-3xl font-bold text-purple-600">10+</div>
                <p className="text-sm text-slate-600">髮型方案</p>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-pink-600">5層</div>
                <p className="text-sm text-slate-600">深度分析</p>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-amber-600">∞</div>
                <p className="text-sm text-slate-600">可能性</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">
              核心功能
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              AI Beauty Muse 結合前沿 AI 技術與傳統命理智慧，為您提供全方位的美學解決方案
            </p>
          </div>

          {/* Feature 1: Hairstyle Lab */}
          <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-medium mb-4">
                <Zap className="w-4 h-4" />
                AI 髮型實驗室
              </div>
              <h3 className="text-3xl font-bold mb-4 text-slate-900">
                千變萬化，一鍵預覽
              </h3>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                上傳您的照片，AI 將精準分析您的面部輪廓，為您生成多達 10 款髮型方案。從長度、捲度到劉海，輕鬆預覽不同風格，找到最適合您的完美造型。
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-600 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    <strong>智能面部識別</strong>：精準定位 106 個面部關鍵點
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-600 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    <strong>多樣化髮型庫</strong>：豐富的髮型選擇，滿足不同風格
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-600 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    <strong>髮色即時預覽</strong>：根據膚色推薦髮色，輕鬆切換
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-600 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    <strong>理髮師溝通卡</strong>：生成專業技術參數
                  </span>
                </li>
              </ul>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg transition-shadow">
                試試看
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-200 to-pink-200 rounded-2xl blur-2xl opacity-30"></div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663332126399/RFeZvLNGxqj8KKbDx6dvbd/feature-hairstyle_cdc91c19.jpg"
                alt="AI Hairstyle Lab"
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Feature 2: Aesthetic Report */}
          <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
            <div className="relative md:order-2">
              <div className="absolute -inset-4 bg-gradient-to-r from-pink-200 to-purple-200 rounded-2xl blur-2xl opacity-30"></div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663332126399/RFeZvLNGxqj8KKbDx6dvbd/feature-report_d49bc666.jpg"
                alt="In-Depth Aesthetic Report"
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
            <div className="md:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-sm font-medium mb-4">
                <Heart className="w-4 h-4" />
                深度美學報告
              </div>
              <h3 className="text-3xl font-bold mb-4 text-slate-900">
                解鎖您的美麗密碼
              </h3>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                獨創五層美學報告，從科學的骨相分析到神秘的命理色譜，層層深入，全面解析您的個人美學特徵。告別盲目跟風，找到真正屬於您的風格定位。
              </p>
              <div className="space-y-3 mb-8">
                <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                  <p className="font-semibold text-slate-900">L1 面部輪廓分析</p>
                  <p className="text-sm text-slate-600">精準測量三庭五眼，定義骨相</p>
                </div>
                <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                  <p className="font-semibold text-slate-900">L2 色彩診斷</p>
                  <p className="text-sm text-slate-600">基於膚色計算，判定四季色彩</p>
                </div>
                <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                  <p className="font-semibold text-slate-900">L3-L5 深度分析</p>
                  <p className="text-sm text-slate-600">身材風格、命理色譜、落地建議</p>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg transition-shadow">
                生成報告
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Feature 3: Daily Energy */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" />
                每日能量 & AI 助手
              </div>
              <h3 className="text-3xl font-bold mb-4 text-slate-900">
                您的專屬美學顧問
              </h3>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                每日能量卡為您推送今日幸運色、穿搭建議和妝容靈感。更有 AI 陪伴式語音對話助手，隨時解答您的美學疑問，提供即時穿搭急救方案。
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-600 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    <strong>每日個性化推送</strong>：結合命理與美學的專屬建議
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-600 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    <strong>AI 語音對話</strong>：智能美學顧問，隨時隨地服務
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-600 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    <strong>穿搭急救</strong>：上傳照片，AI 即時分析改進建議
                  </span>
                </li>
              </ul>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg transition-shadow">
                開始對話
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-200 to-pink-200 rounded-2xl blur-2xl opacity-30"></div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663332126399/RFeZvLNGxqj8KKbDx6dvbd/feature-energy_2aed7beb.jpg"
                alt="Daily Energy & AI Assistant"
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">
              三步開啟您的能量美學之旅
            </h2>
            <p className="text-lg text-slate-600">
              簡單、快速、專業的美學分析流程
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "下載應用",
                description: "在 App Store 或 Google Play 搜尋「AI Beauty Muse」並下載安裝。",
                icon: Download,
              },
              {
                step: "02",
                title: "上傳照片/輸入信息",
                description: "根據功能需求，上傳清晰正面照片或輸入您的生辰八字等信息。",
                icon: Sparkles,
              },
              {
                step: "03",
                title: "獲取專屬建議",
                description: "AI 將在數秒內為您生成個性化髮型方案、美學報告或能量指引。",
                icon: Heart,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-300"></div>
                  <div className="relative bg-white p-8 rounded-xl border border-purple-100/30 hover:border-purple-200 transition">
                    <div className="text-5xl font-bold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text mb-4">
                      {item.step}
                    </div>
                    <Icon className="w-12 h-12 text-purple-600 mb-4" />
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-12 md:p-16 text-white text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                立即開始您的能量美學之旅
              </h2>
              <p className="text-lg md:text-xl mb-10 opacity-90 max-w-2xl mx-auto">
                在 iOS 和 Android 平台均可下載，開啟您的智慧美學新體驗。
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
                <Button
                  size="lg"
                  className="bg-white text-purple-600 hover:bg-slate-100 transition font-semibold"
                >
                  <Download className="w-5 h-5 mr-2" />
                  App Store 下載
                </Button>
                <Button
                  size="lg"
                  className="bg-white text-purple-600 hover:bg-slate-100 transition font-semibold"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Google Play 下載
                </Button>
              </div>

              <p className="text-sm opacity-75">
                或掃描二維碼快速下載
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663332126399/RFeZvLNGxqj8KKbDx6dvbd/logo_be95f15e.png"
                  alt="AI Beauty Muse"
                  className="h-6 w-6"
                />
                <span className="font-bold text-white">AI Beauty Muse</span>
              </div>
              <p className="text-sm">
                結合 AI 智慧與東方命理的美學應用
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">功能</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">AI 髮型實驗室</a></li>
                <li><a href="#" className="hover:text-white transition">美學報告</a></li>
                <li><a href="#" className="hover:text-white transition">每日能量</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">法律</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">隱私政策</a></li>
                <li><a href="#" className="hover:text-white transition">服務條款</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">聯繫</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="mailto:contact@aibeautymuse.com" className="hover:text-white transition">contact@aibeautymuse.com</a></li>
                <li><a href="#" className="hover:text-white transition">官方微博</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 text-center text-sm">
            <p>© 2026 AI Beauty Muse. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

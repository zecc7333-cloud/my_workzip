/**
 * Hero 区域组件
 * 展示个人简介和头像
 */
function Hero() {
  return (
    <section id="hero" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      <div className="flex items-center gap-6">
        {/* 头像 */}
        <div className="w-24 h-24 rounded-full bg-slate-700 flex items-center justify-center text-4xl text-slate-400">
          👤
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-200">你好，我是你的名字</h2>
          <p className="text-slate-400 mt-1 text-lg">一名热爱编程的前端开发工程师</p>
        </div>
      </div>
    </section>
  )
}

export default Hero

import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

/**
 * 主应用组件
 * 包含个人作品集网站的所有部分
 */
function App() {
  return (
    <div className="bg-slate-900 min-h-screen text-slate-400 leading-relaxed antialiased">
      <div className="mx-auto min-h-screen max-w-7xl px-8 py-12 md:px-16 md:py-16 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-8">
          {/* 左侧固定导航栏 */}
          <Header />

          {/* 右侧滚动内容区 */}
          <main id="content" className="pt-24 lg:w-[60%] lg:py-24">
            <Hero />
            <About />
            <Projects />
            <Contact />
            <Footer />
          </main>
        </div>
      </div>
    </div>
  )
}

export default App

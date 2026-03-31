import { skills } from '../data/skills'

/**
 * 关于我组件
 * 展示个人介绍和技能列表
 */
function About() {
  return (
    <section
      id="about"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="关于我"
    >
      {/* 移动端标题 */}
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          关于我
        </h2>
      </div>

      <div>
        <p className="mb-4 text-lg leading-relaxed">
          你好！我是一名前端开发工程师，专注于构建优雅、用户友好的 Web 应用。
        </p>
        <p className="mb-4 text-lg leading-relaxed">
          我热爱编程，喜欢学习新技术，并且乐于分享知识。在我的职业生涯中，我参与了多个项目的开发，
          积累了丰富的前端开发经验。
        </p>
        <p className="mb-4 text-lg leading-relaxed">
          工作之余，我喜欢阅读技术博客、参与开源项目，以及探索新的编程语言和框架。
        </p>

        {/* 技能列表 */}
        <h3 className="mt-8 text-sm font-bold uppercase tracking-widest text-slate-200">
          技能
        </h3>
        <ul className="mt-4 flex flex-wrap" aria-label="技能列表">
          {skills.map(skill => (
            <li key={skill} className="mr-1.5 mt-2">
              <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-sm font-medium leading-5 text-teal-300">
                {skill}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About

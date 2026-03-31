/**
 * 页脚组件
 * 显示版权信息和技术栈
 */
function Footer() {
  return (
    <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
      <p>
        使用{' '}
        <a
          href="https://react.dev/"
          className="font-medium text-slate-400 hover:text-teal-300 transition-colors"
          target="_blank"
          rel="noreferrer noopener"
        >
          React
        </a>{' '}
        和{' '}
        <a
          href="https://tailwindcss.com/"
          className="font-medium text-slate-400 hover:text-teal-300 transition-colors"
          target="_blank"
          rel="noreferrer noopener"
        >
          Tailwind CSS
        </a>{' '}
        构建。字体使用{' '}
        <a
          href="https://rsms.me/inter/"
          className="font-medium text-slate-400 hover:text-teal-300 transition-colors"
          target="_blank"
          rel="noreferrer noopener"
        >
          Inter
        </a>
        。
      </p>
    </footer>
  )
}

export default Footer

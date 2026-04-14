function Experience() {
  return (
    <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors duration-300 h-full">
      <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6 border-b border-slate-200 dark:border-slate-700 pb-2">Досвід</h2>

      <div className="mb-8 relative border-l-2 border-slate-200 dark:border-slate-700 pl-4 ml-2">
        <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-2 shadow-[0_0_10px_#3b82f6]"></div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">IT Support Intern</h3>
        <p className="text-blue-600 dark:text-blue-400 font-medium">CyberTech Solutions, Львів</p>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-3 font-mono">Червень 2024 – Серпень 2024</p>
        <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300 marker:text-blue-500">
          <li>Допомога у налаштуванні корпоративних мереж</li>
          <li>Моніторинг систем безпеки</li>
          <li>Аналіз журналів подій</li>
        </ul>
      </div>

      <div className="relative border-l-2 border-slate-200 dark:border-slate-700 pl-4 ml-2">
        <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-2 shadow-[0_0_10px_#3b82f6]"></div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Junior Security Analyst (Практика)</h3>
        <p className="text-blue-600 dark:text-blue-400 font-medium">SecureNet Lab, Львів</p>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-3 font-mono">Січень 2025 – Березень 2025</p>
        <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300 marker:text-blue-500">
          <li>Виявлення потенційних вразливостей</li>
          <li>Тестування систем на проникнення</li>
          <li>Підготовка звітів про безпекові ризики</li>
        </ul>
      </div>
    </section>
  );
}

export default Experience;
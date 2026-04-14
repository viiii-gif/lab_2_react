function Header() {
  return (
    <header className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl text-center border-t-4 border-blue-500 transition-colors duration-300">
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-3">
        Давидов Артем
      </h1>
      <p className="text-blue-600 dark:text-blue-400 font-medium tracking-wide">
        Телефон: 380960393090 | Email: artttt228@gmail.com | Місто: Львів
      </p>
    </header>
  );
}

export default Header;
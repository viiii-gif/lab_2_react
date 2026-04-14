import { useState, useEffect } from 'react';
import Header from './components/Header';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';

function App() {
  
  const [theme, setTheme] = useState('dark');

  
  useEffect(() => {
    const hours = new Date().getHours(); 
    
    if (hours >= 7 && hours < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
     
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-300 p-4 md:p-8 font-sans transition-colors duration-500">
        <div className="max-w-5xl mx-auto space-y-6">
          
          {}
          <div className="flex justify-end">
            <button 
              onClick={toggleTheme}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg shadow-lg transition-all transform hover:scale-105 font-medium"
            >
              {theme === 'light' ? '🌙 Нічний режим' : '☀️ Денний режим'}
            </button>
          </div>

          <Header />
          
          <main className="space-y-6">
            <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors duration-300">
              <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-3 border-b border-slate-200 dark:border-slate-700 pb-2">Мета</h2>
              <p className="leading-relaxed text-lg text-slate-700 dark:text-slate-300">
                Отримати позицію студента-практиканта у сфері кібербезпеки, де зможу застосувати знання з інформаційної безпеки, мережевих технологій та аналізу загроз.
              </p>
            </section>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1 space-y-6">
                <Education />
                <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors duration-300">
                  <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">Досягнення</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 dark:text-slate-300 marker:text-blue-500">
                    <li>Участь у CTF-змаганнях з кібербезпеки</li>
                    <li>Проходження курсу з мережевої безпеки</li>
                    <li>Сертифікат з основ Linux</li>
                  </ul>
                </section>
              </div>
              
              <div className="md:col-span-2">
                <Experience />
              </div>
            </div>

            {}
            <Reviews />

          </main>

          <Footer />
          
          {}
          <ContactForm />
          
        </div>
      </div>
    </div>
  );
}

export default App;
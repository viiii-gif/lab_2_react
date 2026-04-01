import Header from './components/Header';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {}
        <Header />
        
        <main className="space-y-6">
          
          {}
          <section className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700 hover:border-blue-500 transition-colors duration-300">
            <h2 className="text-2xl font-bold text-blue-400 mb-3 border-b border-slate-700 pb-2">Мета</h2>
            <p className="text-slate-300 leading-relaxed text-lg">
              Отримати позицію студента-практиканта у сфері кібербезпеки, де зможу застосувати знання з інформаційної безпеки, мережевих технологій та аналізу загроз.
            </p>
          </section>
          
          {}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {}
            <div className="md:col-span-1 space-y-6">
              <Education />
              
              <section className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700 hover:border-blue-500 transition-colors duration-300">
                <h2 className="text-xl font-bold text-blue-400 mb-4 border-b border-slate-700 pb-2">Досягнення</h2>
                <ul className="list-disc list-inside space-y-2 text-slate-300 marker:text-blue-500">
                  <li>Участь у CTF-змаганнях з кібербезпеки</li>
                  <li>Проходження курсу з мережевої безпеки</li>
                  <li>Сертифікат з основ Linux</li>
                </ul>
              </section>
            </div>
            
            {}
            <div className="md:col-span-2">
              <Experience />
            </div>
            
          </div>
        </main>

        <Footer />
        
      </div>
    </div>
  );
}

export default App;
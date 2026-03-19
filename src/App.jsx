import Header from './components/Header';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      
      <main>
        <section>
          <h2>Мета</h2>
          <p>Отримати позицію студента-практиканта у сфері кібербезпеки, де зможу застосувати знання з інформаційної безпеки, мережевих технологій та аналізу загроз.</p>
        </section>
        
        <table border="1" width="100%">
          <tbody>
            <tr>
              <td width="40%" valign="top">
                <Education />
                
                <section>
                  <h2>Досягнення</h2>
                  <ul>
                    <li>Участь у CTF-змаганнях з кібербезпеки</li>
                    <li>Проходження курсу з мережевої безпеки</li>
                    <li>Сертифікат з основ Linux</li>
                  </ul>
                </section>
              </td>
              
              <td width="60%" valign="top">
                <Experience />
              </td>
            </tr>
          </tbody>
        </table>
      </main>

      <Footer />
    </div>
  );
}

export default App;
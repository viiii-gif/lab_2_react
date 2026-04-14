import { useState, useEffect } from 'react';

function Footer() {
  
  const [systemInfo, setSystemInfo] = useState({ platform: '', userAgent: '' });

  
  useEffect(() => {
    
    localStorage.setItem('platform', navigator.platform);
    localStorage.setItem('userAgent', navigator.userAgent);

    
    setSystemInfo({
      platform: localStorage.getItem('platform'),
      userAgent: localStorage.getItem('userAgent')
    });
  }, []); 

  return (
    <footer className="mt-10 pt-6 border-t border-slate-800 text-center text-slate-500 text-sm pb-8">
      <p>© 2026 Давидов Артем. Усі права захищено.</p>
      
      {}
      <div className="mt-4 p-4 bg-slate-800/50 rounded-xl inline-block text-left text-xs text-slate-400 border border-slate-700/50">
        <p><span className="text-blue-400 font-semibold">Platform:</span> {systemInfo.platform}</p>
        <p className="mt-1 max-w-2xl"><span className="text-blue-400 font-semibold">UserAgent:</span> {systemInfo.userAgent}</p>
      </div>
    </footer>
  );
}

export default Footer;
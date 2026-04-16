const osPlatform = navigator.platform;
const browserInfo = navigator.userAgent;


localStorage.setItem('userPlatform', osPlatform);
localStorage.setItem('userAgentInfo', browserInfo);


const savedPlatform = localStorage.getItem('userPlatform');
const savedAgent = localStorage.getItem('userAgentInfo');


const footerInfoDiv = document.getElementById('system-info');

if (footerInfoDiv) {
    footerInfoDiv.innerHTML = `<strong>Платформа:</strong> ${savedPlatform} <br> <strong>Браузер:</strong> ${savedAgent}`;
}



const reviewsContainer = document.getElementById('reviews-container');

if (reviewsContainer) {
    
    fetch('https://jsonplaceholder.typicode.com/posts/9/comments')
        .then(response => response.json()) 
        .then(comments => {
            
            reviewsContainer.innerHTML = '';

            
            comments.forEach(comment => {
                const reviewBox = document.createElement('div');
                
                
                reviewBox.style.border = '1px solid #ccc';
                reviewBox.style.borderRadius = '8px';
                reviewBox.style.padding = '15px';
                reviewBox.style.marginBottom = '15px';
                reviewBox.style.backgroundColor = '#f9f9f9';

                
                reviewBox.innerHTML = `
                    <h4 style="margin: 0 0 5px 0; color: #333;">${comment.name}</h4>
                    <a href="mailto:${comment.email}" style="font-size: 14px; color: #3b82f6; text-decoration: none;">${comment.email}</a>
                    <p style="margin-top: 10px; font-style: italic; color: #555;">"${comment.body}"</p>
                `;

                
                reviewsContainer.appendChild(reviewBox);
            });
        })
        .catch(error => {
            console.error("Помилка завантаження:", error);
            reviewsContainer.innerHTML = '<p style="color: red;">Не вдалося завантажити відгуки.</p>';
        });
}


const modal = document.getElementById('modal-overlay');
const closeBtn = document.getElementById('close-modal');

if (modal && closeBtn) {
    
    setTimeout(() => {
        modal.style.display = 'flex'; 
    }, 5000);

    
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}


const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

if (themeBtn) {
    
    const currentHour = new Date().getHours();

    
    
    if (currentHour < 7 || currentHour >= 21) {
        body.classList.add('dark-mode');
        themeBtn.innerText = '☀️ Денний режим';
    } else {
        body.classList.remove('dark-mode');
        themeBtn.innerText = '🌙 Нічний режим';
    }

    
    themeBtn.addEventListener('click', () => {
        
        body.classList.toggle('dark-mode');
        
        
        if (body.classList.contains('dark-mode')) {
            themeBtn.innerText = '☀️ Денний режим';
        } else {
            themeBtn.innerText = '🌙 Нічний режим';
        }
    });
}
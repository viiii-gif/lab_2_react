import { useState, useEffect } from 'react';

function Reviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/9/comments')
      .then(response => response.json())
      .then(data => {
        setReviews(data);
      })
      .catch(error => console.error("Помилка при завантаженні відгуків:", error));
  }, []);

  return (
    <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors duration-300 mt-6">
      <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6 border-b border-slate-200 dark:border-slate-700 pb-2">Відгуки</h2>
      
      <div className="space-y-4">
        {reviews.map(review => (
          <div key={review.id} className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors duration-300">
            <h3 className="font-bold text-slate-900 dark:text-white text-lg">{review.name}</h3>
            <p className="text-blue-600 dark:text-blue-400 text-sm mb-2">{review.email}</p>
            <p className="text-slate-700 dark:text-slate-300 italic">"{review.body}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
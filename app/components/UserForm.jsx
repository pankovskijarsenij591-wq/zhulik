'use client';

import { useState } from 'react';

export default function UserForm() {
  const [formData, setFormData] = useState({
    name: '',
    height: '',
    color: '',
    birthDate: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({ 
    ...prev, 
    [name]: value  
  }));
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Отправка...');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('Успешно отправлено! ✅');
        setFormData({ name: '', height: '', color: '', birthDate: '' });
      } else {
        setStatus('Ошибка при отправке. ❌');
      }
    } catch (error) {
      setStatus('Произошла ошибка сессии. ❌');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Анкета пользователя</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Имя</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            placeholder="Иван"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Рост (см)</label>
          <input
            type="number"
            name="height"
            required
            value={formData.height}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            placeholder="175"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Любимый цвет</label>
          <input
            type="text"
            name="color"
            required
            value={formData.color}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            placeholder="Синий"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Дата рождения</label>
          <input
            type="date"
            name="birthDate"
            required
            value={formData.birthDate}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
        >
          Отправить
        </button>
      </form>

      {status && (
        <p className="mt-4 text-center font-medium text-sm text-gray-700">{status}</p>
      )}
    </div>
  );
}
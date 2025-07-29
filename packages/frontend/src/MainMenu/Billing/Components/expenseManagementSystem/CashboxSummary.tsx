import React, { useEffect, useState } from 'react';
import axiosInstance from '../../../../Service/Axios';

interface CashboxSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export const CashboxSummary: React.FC = () => {
  const [summary, setSummary] = useState<CashboxSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCashboxSummary();
  }, []);

  const fetchCashboxSummary = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/expenses/cashbox-summary');
      setSummary(response.data);
      setError(null);
    } catch (err: any) {
      setError('שגיאה בטעינת מצב הקופה');
      console.error('Error fetching cashbox summary:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center p-4">טוען...</div>;
  if (error) return <div className="text-red-500 text-center p-4">{error}</div>;
  if (!summary) return null;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold mb-4 text-center">מצב הקופה הקטנה</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h3 className="text-green-700 font-semibold mb-2">סך הכנסות</h3>
          <p className="text-2xl font-bold text-green-600">
            ₪{summary.totalIncome.toLocaleString()}
          </p>
        </div>
        
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <h3 className="text-red-700 font-semibold mb-2">סך הוצאות</h3>
          <p className="text-2xl font-bold text-red-600">
            ₪{summary.totalExpense.toLocaleString()}
          </p>
        </div>
        
        <div className={`p-4 rounded-lg border ${
          summary.balance >= 0 
            ? 'bg-blue-50 border-blue-200' 
            : 'bg-orange-50 border-orange-200'
        }`}>
          <h3 className={`font-semibold mb-2 ${
            summary.balance >= 0 ? 'text-blue-700' : 'text-orange-700'
          }`}>
            יתרה
          </h3>
          <p className={`text-2xl font-bold ${
            summary.balance >= 0 ? 'text-blue-600' : 'text-orange-600'
          }`}>
            ₪{summary.balance.toLocaleString()}
          </p>
        </div>
      </div>
      
      <button 
        onClick={fetchCashboxSummary}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full"
      >
        רענן נתונים
      </button>
    </div>
  );
};
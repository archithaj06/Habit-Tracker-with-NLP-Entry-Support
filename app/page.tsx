'use client';
import { useState, useEffect } from 'react';
// Use relative path to avoid alias issues
import { saveHabit, subscribeToHabits } from '../lib/firebaseUtils'; 

export default function HabitTracker() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<any[]>([]);
  const userId = "demo-user-123"; 

  useEffect(() => {
    // This connects to your Firebase database
    const unsubscribe = subscribeToHabits(userId, (data) => setHistory(data));
    return () => unsubscribe();
  }, []);

  const handleProcess = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/parse-habit', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const parsed = await res.json();
      
      if (parsed.error) throw new Error(parsed.error);

      await saveHabit(userId, parsed);
      setText("");
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 flex flex-col items-center">
      <div className="w-full max-w-md space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-md border">
          <h1 className="text-2xl font-bold mb-4 text-gray-800 text-center">Habit Logger</h1>
          <textarea
            className="w-full p-3 border rounded-xl text-black focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="e.g. 'I ran 5km today'"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            onClick={handleProcess}
            disabled={loading || !text}
            className="mt-4 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all"
          >
            {loading ? "Processing..." : "Log Habit"}
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border">
          <h2 className="font-semibold text-gray-700 mb-4 border-b pb-2">Recent Activity</h2>
          <div className="space-y-3">
            {history.map((item) => (
              <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-800">{item.habitName}</span>
                <span className="text-blue-600 font-bold">{item.amount} {item.unit || ''}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
'use client';

import { useEffect, useState } from 'react';
import AssessmentList from '@/app/components/assessmentList';

export default function AssessmentPage() {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/assessment/all');
        if (!res.ok) throw new Error('Gagal mengambil data assessment');
        const data = await res.json();
        setAssessments(data);
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError('Terjadi kesalahan yang tidak diketahui');
        }
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);
  
  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">Error: {error}</p>;

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Riwayat Asesmen</h1>
      <AssessmentList assessments={assessments} />
    </main>
  );
}

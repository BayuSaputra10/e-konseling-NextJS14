'use client';

interface Assessment {
  id: number;
  resultJson: unknown;
  scoreD: number;
  scoreA: number;
  scoreS: number;
  createdAt: string;
}

interface Props {
  assessments: Assessment[];
}

export default function AssessmentList({ assessments }: Props) {
  if (assessments.length === 0) return <p>Belum ada data assessment.</p>;

  return (
    <ul className="space-y-4">
      {assessments.map((a) => (
        <li key={a.id} className="border rounded p-4 shadow">
          <p><strong>ID:</strong> {a.id}</p>
          <p><strong>Skor D:</strong> {a.scoreD}</p>
          <p><strong>Skor A:</strong> {a.scoreA}</p>
          <p><strong>Skor S:</strong> {a.scoreS}</p>
          <p><strong>Hasil:</strong> {JSON.stringify(a.resultJson)}</p>
          <p><strong>Tanggal:</strong> {new Date(a.createdAt).toLocaleString()}</p>
        </li>
      ))}
    </ul>
  );
}

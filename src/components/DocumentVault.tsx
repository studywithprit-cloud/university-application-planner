import { useState } from 'react';
import { FileText, Upload } from 'lucide-react';

export default function DocumentVault() {
  const [documents, setDocuments] = useState<any[]>([]);

  const documentChecklist = [
    'Valid Passport',
    'High School Transcripts',
    'SAT/ACT Scores',
    'IELTS/TOEFL Scores',
    'Resume/CV',
    'Personal Statement',
    'Letters of Recommendation',
    'Bank Statements'
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ color: '#5df2c4' }}>
        Document Vault
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="p-6 rounded-lg mb-6" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
            <h3 className="text-lg font-bold text-white mb-4">Upload Documents</h3>
            <label className="flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer w-fit" style={{ background: '#5df2c4', color: '#0b1020', fontWeight: '600' }}>
              <Upload className="w-4 h-4" />
              Choose File
              <input type="file" className="hidden" accept=".pdf,.doc,.docx,.jpg,.png" />
            </label>
            <p className="text-xs text-gray-400 mt-2">PDF, DOC, DOCX, JPG, PNG (Max 10MB)</p>
          </div>

          <div className="space-y-3">
            {documents.length === 0 && (
              <div className="text-center py-8 text-gray-400">
                No documents uploaded yet
              </div>
            )}
          </div>
        </div>

        <div className="p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
          <h3 className="text-lg font-bold text-white mb-4">Checklist</h3>
          <div className="space-y-2">
            {documentChecklist.map((item, idx) => (
              <label key={idx} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4" />
                <span className="text-sm text-white">{item}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useRef } from 'react';
import Papa from 'papaparse';
import Header from '@/app/components/Header';
import { useRouter } from 'next/navigation';
import { UploadButton } from '@/lib/uploadthing';

export default function BulkUploadPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('');
  
  // allQuestions holds the FULL CSV data and any images you upload
  const [allQuestions, setAllQuestions] = useState<any[]>([]);
  const [status, setStatus] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Function to generate and download a CSV template
  const downloadTemplate = () => {
    const headers = [
      'exam', 'subject', 'topic', 'year', 
      'passage_title', 'passage_content', 
      'question_text', 'table_html', 
      'opt_a', 'opt_b', 'opt_c', 'opt_d', 
      'opt_a_image_url', 'opt_b_image_url', 'opt_c_image_url', 'opt_d_image_url', 
      'question_image_url', 
      'correct', 'explanation'
    ];
    
    const sampleRow = [
      'JAMB', 'Mathematics', 'Algebra', '2024',
      '', '', 
      'Solve for x: 2x + 4 = 10', '', 
      '2', '3', '4', '5', 
      '', '', '', '', 
      '', 
      'B', 'Subtract 4 from both sides, then divide by 2.'
    ];

    const csvContent = [headers.join(','), sampleRow.join(',')].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'tvc_bulk_upload_template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setStatus('Parsing file...');

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        // Store ALL rows so we can upload images for all of them
        setAllQuestions(results.data);
        setStatus(`✅ Parsed ${results.data.length} rows. You can now upload images for any row below!`);
      },
      error: (error) => {
        setStatus(`❌ Error parsing file: ${error.message}`);
      },
    });
  };

  // Helper to update a specific cell (for image uploads)
  const updateCell = (rowIndex: number, column: string, value: string) => {
    const newQuestions = [...allQuestions];
    newQuestions[rowIndex] = { ...newQuestions[rowIndex], [column]: value };
    setAllQuestions(newQuestions);
  };

  const handleUpload = async () => {
    if (allQuestions.length === 0) return;
    
    setIsUploading(true);
    setStatus(`Uploading ${allQuestions.length} questions to database... This may take a minute.`);

    try {
      // FIX: Send the allQuestions state (which includes uploaded images) directly to the API
      const res = await fetch('/api/bulk-upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questions: allQuestions }),
      });
      
      const data = await res.json();
      if (data.success) {
        setStatus(`🎉 Success! ${data.message}`);
        setAllQuestions([]); 
        setFileName(''); 
        if (fileInputRef.current) fileInputRef.current.value = '';
      } else {
        setStatus(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      setStatus('❌ Network error during upload.');
    } finally {
      setIsUploading(false);
    }
  };

  const isImageColumn = (key: string) => key.includes('image_url');

  return (
    <div className="min-h-screen bg-virtue-cream">
      <Header />
      <main className="max-w-7xl mx-auto py-10 px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-virtue-brown">Bulk Upload Questions</h1>
          <button onClick={() => router.push('/admin')} className="text-virtue-brown hover:text-virtue-orange font-medium transition-colors">
            ← Back to Admin Dashboard
          </button>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg border border-virtue-orange/10 space-y-6">
          
          {/* Instructions & Template Download */}
          <div className="bg-virtue-cream p-5 rounded-lg border border-virtue-orange/20">
            <div className="flex justify-between items-start mb-3">
              <p className="font-bold text-virtue-brown text-lg">📄 How to format your CSV file</p>
              <button 
                onClick={downloadTemplate}
                className="text-sm bg-virtue-brown text-virtue-cream px-4 py-2 rounded-lg font-semibold hover:bg-virtue-brown-light transition-colors flex items-center gap-2"
              >
                📥 Download CSV Template
              </button>
            </div>
            <p className="text-xs text-virtue-brown/70 mt-2">
              💡 <strong>Tip for Images:</strong> Leave the image columns blank in your CSV. After uploading the file below, use the <strong>Upload</strong> buttons in the table to attach your diagrams directly!
            </p>
          </div>

          {/* File Upload Area */}
          <div className="border-2 border-dashed border-virtue-orange/30 rounded-xl p-8 text-center hover:bg-virtue-cream/50 transition-colors">
            <input 
              type="file" 
              accept=".csv" 
              onChange={handleFileChange} 
              ref={fileInputRef}
              className="hidden" 
              id="csv-upload"
            />
            <label htmlFor="csv-upload" className="cursor-pointer block">
              <div className="text-5xl mb-3">📁</div>
              <p className="font-semibold text-virtue-brown text-lg">Click to select your CSV file</p>
              <p className="text-sm text-virtue-brown/60 mt-1">{fileName || 'No file selected yet'}</p>
            </label>
          </div>

          {/* FULL Preview Table with Image Uploaders */}
          {allQuestions.length > 0 && (
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-virtue-brown">Review Questions & Upload Images ({allQuestions.length} rows)</h3>
              </div>
              
              {/* Scrollable container so the page doesn't get too long */}
              <div className="overflow-auto border border-virtue-orange/20 rounded-lg max-h-[600px]">
                <table className="w-full text-sm text-left">
                  <thead className="bg-virtue-cream text-virtue-brown font-semibold sticky top-0 z-10 shadow-sm">
                    <tr>
                      <th className="p-3 border-b border-virtue-orange/20 w-10">#</th>
                      {Object.keys(allQuestions[0]).map((key) => (
                        <th key={key} className="p-3 border-b border-virtue-orange/20 whitespace-nowrap">
                          {key}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {allQuestions.map((row, i) => (
                      <tr key={i} className="border-b border-virtue-orange/10 last:border-0 hover:bg-virtue-cream/30">
                        <td className="p-3 font-bold text-virtue-brown/50">{i + 1}</td>
                        {Object.entries(row).map(([key, val]: [string, any]) => (
                          <td key={key} className="p-2 text-virtue-brown/80 align-middle">
                            {isImageColumn(key) ? (
                              <div className="flex flex-col items-start gap-1 min-w-[100px]">
                                {val ? (
                                  <div className="flex items-center gap-2 bg-green-50 p-1 rounded border border-green-200">
                                    <img src={val} alt="Preview" className="w-8 h-8 object-cover rounded border" />
                                    <button 
                                      onClick={() => updateCell(i, key, '')} 
                                      className="text-[10px] text-red-600 hover:underline"
                                    >
                                      Clear
                                    </button>
                                  </div>
                                ) : (
                                  <div className="scale-75 origin-left">
                                    <UploadButton
                                      endpoint="imageUploader"
                                      onClientUploadComplete={(res) => updateCell(i, key, res[0].url)}
                                      onUploadError={(error: Error) => alert(`Upload Error: ${error.message}`)}
                                      appearance={{ 
                                        button: "bg-virtue-orange text-white text-[10px] px-2 py-1 rounded !important", 
                                        allowedContent: "hidden" 
                                      }}
                                      content={{ 
                                        button({ ready }) { return <div>{ready ? '📤 Upload' : '...'}</div>; } 
                                      }}
                                    />
                                  </div>
                                )}
                              </div>
                            ) : (
                              <span className="block max-w-[200px] truncate" title={val}>{val || '-'}</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Status & Upload Button */}
          <div className="pt-4 border-t border-virtue-orange/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className={`font-medium text-center sm:text-left ${status.includes('Success') || status.includes('🎉') ? 'text-green-600' : status.includes('Error') || status.includes('❌') ? 'text-red-600' : 'text-virtue-brown/70'}`}>
              {status || 'Ready to upload.'}
            </p>
            <button 
              onClick={handleUpload} 
              disabled={isUploading || allQuestions.length === 0}
              className="w-full sm:w-auto bg-virtue-orange text-white px-8 py-3 rounded-lg font-bold hover:bg-virtue-orange-light transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md"
            >
              {isUploading ? '⏳ Uploading to Database...' : `🚀 Upload ${allQuestions.length} Questions to Database`}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
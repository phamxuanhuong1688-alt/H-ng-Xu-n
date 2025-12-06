import React, { useState, useRef } from 'react';
import { BookReviewData, LoadingState } from './types';
import { generateBookReview } from './services/geminiService';
import ReviewDisplay from './components/ReviewDisplay';
import { Upload, Book, Loader2, Sparkles, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [reviewData, setReviewData] = useState<BookReviewData | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError("Vui lòng tải lên tệp hình ảnh (JPG, PNG).");
      return;
    }

    // Reset state
    setReviewData(null);
    setError(null);
    
    // Create preview
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    // Process
    try {
      setLoadingState(LoadingState.READING_IMAGE);
      // Short delay for UX to show the state
      await new Promise(r => setTimeout(r, 800)); 
      
      setLoadingState(LoadingState.GENERATING);
      const data = await generateBookReview(file);
      
      setReviewData(data);
      setLoadingState(LoadingState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Đã xảy ra lỗi khi tạo review. Vui lòng thử lại.");
      setLoadingState(LoadingState.ERROR);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && fileInputRef.current) {
        // Manually trigger the change handler logic since we can't easily set fileInput.files
        const fakeEvent = { target: { files: [file] } } as unknown as React.ChangeEvent<HTMLInputElement>;
        handleFileChange(fakeEvent);
    }
  };

  const isLoading = loadingState === LoadingState.READING_IMAGE || loadingState === LoadingState.GENERATING;

  return (
    <div className="min-h-screen bg-[#f8f5f2] text-stone-800 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-amber-500 text-white p-1.5 rounded-lg">
              <Book size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight serif">BookWorm<span className="text-amber-600">AI</span></span>
          </div>
          <a href="#" className="text-sm font-medium text-stone-500 hover:text-stone-800 transition-colors">
            Giới thiệu
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        
        {/* Intro */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 serif text-stone-900">
            Biến bìa sách thành bài review <br/> <span className="text-amber-600">cực chất</span> chỉ trong tích tắc
          </h1>
          <p className="text-stone-500 text-lg">
            Sử dụng trí tuệ nhân tạo để nhận diện tác phẩm và viết những dòng cảm nhận sâu sắc, lan tỏa văn hóa đọc.
          </p>
        </div>

        {/* Upload Section */}
        {!reviewData && (
          <div 
            className={`
              max-w-xl mx-auto border-2 border-dashed rounded-2xl p-8 md:p-12 text-center transition-all duration-300
              ${isLoading ? 'bg-stone-50 border-stone-300 opacity-80 cursor-wait' : 'bg-white border-stone-300 hover:border-amber-400 hover:bg-amber-50 cursor-pointer shadow-sm hover:shadow-md'}
            `}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => !isLoading && fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
              disabled={isLoading}
            />

            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-amber-200 rounded-full blur animate-pulse"></div>
                  <div className="relative bg-white p-4 rounded-full shadow-sm">
                     <Loader2 size={48} className="text-amber-500 animate-spin" />
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-bold text-stone-700">Đang xử lý...</h3>
                <p className="text-stone-500 mt-2 animate-pulse">
                  {loadingState === LoadingState.READING_IMAGE ? "Đang phân tích bìa sách" : "Đang viết bài cảm nhận..."}
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="bg-stone-100 p-4 rounded-full mb-4">
                  <Upload size={32} className="text-stone-400" />
                </div>
                <h3 className="text-lg font-semibold text-stone-800 mb-1">
                  Nhấn để tải ảnh bìa hoặc kéo thả vào đây
                </h3>
                <p className="text-sm text-stone-400 mb-6">
                  Hỗ trợ định dạng JPG, PNG
                </p>
                <button className="px-6 py-2.5 bg-stone-800 text-white font-medium rounded-lg hover:bg-stone-900 transition-colors shadow-lg hover:shadow-xl flex items-center gap-2">
                  <Sparkles size={16} className="text-amber-400" />
                  Tạo Review Ngay
                </button>
              </div>
            )}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="max-w-xl mx-auto mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-start gap-3">
            <AlertCircle className="shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-medium">Có lỗi xảy ra</p>
              <p className="text-sm opacity-90">{error}</p>
              <button 
                onClick={() => setError(null)}
                className="text-xs font-bold mt-2 hover:underline"
              >
                Thử lại
              </button>
            </div>
          </div>
        )}

        {/* Result Section */}
        {reviewData && previewUrl && (
          <div className="animate-fade-in-up mt-8">
             <div className="flex justify-between items-center mb-6 max-w-5xl mx-auto">
                <button 
                  onClick={() => {
                    setReviewData(null);
                    setPreviewUrl(null);
                    setLoadingState(LoadingState.IDLE);
                  }}
                  className="text-sm text-stone-500 hover:text-stone-800 underline decoration-stone-300 underline-offset-4"
                >
                  ← Tạo bài review khác
                </button>
             </div>
            <ReviewDisplay data={reviewData} coverUrl={previewUrl} />
          </div>
        )}
      </main>

       {/* Footer */}
       <footer className="border-t border-stone-200 mt-auto bg-white">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-stone-400 text-sm">
          <p>© 2024 AI Book Reviewer. Powered by Google Gemini 2.5.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
import React from 'react';
import { BookReviewData } from '../types';
import { Share2, Copy, Heart, BookOpen, UserCheck, Hash } from 'lucide-react';

interface ReviewDisplayProps {
  data: BookReviewData;
  coverUrl: string;
}

const ReviewDisplay: React.FC<ReviewDisplayProps> = ({ data, coverUrl }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    const textToCopy = `
${data.title}

${data.hook}

📚 Nội dung: ${data.summary}

💭 Cảm nhận: ${data.analysis}

✨ Thông điệp: ${data.message}

🎯 Dành cho: ${data.audience}

${data.hashtags.join(' ')}
    `.trim();
    
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-stone-200">
      {/* Cover Image Header - Mobile Optimized */}
      <div className="md:hidden w-full h-64 overflow-hidden relative bg-stone-100">
         <img 
            src={coverUrl} 
            alt="Book Cover" 
            className="w-full h-full object-contain p-4 backdrop-blur-sm"
          />
      </div>

      <div className="flex flex-col md:flex-row">
        {/* Left Column: Image (Desktop) & Metadata */}
        <div className="hidden md:flex md:w-1/3 bg-stone-50 p-8 flex-col items-center border-r border-stone-100">
          <div className="w-full aspect-[2/3] relative rounded-lg shadow-lg overflow-hidden mb-6 group">
             <img 
              src={coverUrl} 
              alt="Book Cover" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="w-full space-y-4">
             <div className="text-center">
                <span className="inline-flex items-center justify-center px-3 py-1 bg-amber-100 text-amber-800 text-xs font-semibold tracking-wider uppercase rounded-full">
                  AI Review
                </span>
             </div>
          </div>
        </div>

        {/* Right Column: Content */}
        <div className="w-full md:w-2/3 p-6 md:p-10 relative">
          
          {/* Actions */}
          <div className="absolute top-6 right-6 flex gap-2">
            <button 
              onClick={handleCopy}
              className="p-2 text-stone-400 hover:text-stone-800 hover:bg-stone-100 rounded-full transition-colors"
              title="Sao chép nội dung"
            >
              {copied ? <span className="text-green-600 text-xs font-bold">Đã chép</span> : <Copy size={20} />}
            </button>
            <button className="p-2 text-stone-400 hover:text-stone-800 hover:bg-stone-100 rounded-full transition-colors">
              <Share2 size={20} />
            </button>
          </div>

          <article className="prose prose-stone max-w-none">
            <h1 className="text-2xl md:text-3xl font-bold text-stone-800 serif mb-6 leading-tight pr-12">
              {data.title}
            </h1>

            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-8 italic text-stone-700">
              "{data.hook}"
            </div>

            <div className="space-y-8">
              <section>
                <h3 className="flex items-center gap-2 text-lg font-bold text-stone-800 mb-2 uppercase tracking-wide text-sm">
                  <BookOpen size={18} className="text-amber-600" />
                  Sơ lược nội dung
                </h3>
                <p className="text-stone-600 leading-relaxed text-justify">
                  {data.summary}
                </p>
              </section>

              <section>
                <h3 className="flex items-center gap-2 text-lg font-bold text-stone-800 mb-2 uppercase tracking-wide text-sm">
                  <Heart size={18} className="text-rose-500" />
                  Góc nhìn & Cảm xúc
                </h3>
                <p className="text-stone-600 leading-relaxed text-justify">
                  {data.analysis}
                </p>
              </section>

              <section className="bg-stone-50 p-6 rounded-lg border border-stone-100">
                <h3 className="text-lg font-bold text-stone-800 mb-3 serif text-center">
                  ✨ Thông điệp cốt lõi
                </h3>
                <p className="text-stone-700 text-center font-medium italic">
                  {data.message}
                </p>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section>
                  <h3 className="flex items-center gap-2 text-lg font-bold text-stone-800 mb-2 uppercase tracking-wide text-sm">
                    <UserCheck size={18} className="text-blue-600" />
                    Dành cho ai?
                  </h3>
                  <p className="text-stone-600 text-sm">
                    {data.audience}
                  </p>
                </section>
                 <section>
                  <h3 className="flex items-center gap-2 text-lg font-bold text-stone-800 mb-2 uppercase tracking-wide text-sm">
                    <Hash size={18} className="text-purple-600" />
                    Từ khóa
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {data.hashtags.map((tag, idx) => (
                      <span key={idx} className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded hover:bg-stone-200 transition-colors cursor-pointer">
                        {tag}
                      </span>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default ReviewDisplay;
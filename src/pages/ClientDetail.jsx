import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Calendar, Clock } from 'lucide-react';

export default function ClientDetail() {
  const { id } = useParams();
  const [isWriting, setIsWriting] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/clients" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">김철수 님</h1>
          <p className="text-slate-500 text-sm">남성 · 1990.05.12 · 010-1234-5678</p>
        </div>
      </div>

      {!isWriting ? (
        <>
          <div className="flex justify-between items-center mt-8">
            <h2 className="text-lg font-semibold text-slate-900">상담 기록 보관함</h2>
            <button 
              onClick={() => setIsWriting(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              새 기록 작성
            </button>
          </div>

          {/* Timeline of records */}
          <div className="space-y-4">
            {[3, 2, 1].map((session) => (
              <div key={session} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="bg-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded-full text-sm">
                      {session}회차
                    </span>
                    <span className="text-slate-500 flex items-center gap-1 text-sm">
                      <Calendar className="w-4 h-4" /> 2026.05.10
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">상담 내용</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      내담자는 최근 직장에서의 스트레스가 심화되었다고 보고함. 주요 원인은 업무 과다 및 동료와의 소통 부재로 파악됨...
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">다음 계획 (Future Plan)</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      스트레스 대처 기법(심호흡, 긍정적 자기 대화) 연습 과제 부여. 다음 회차에서는 가족 관계에 대해 심도 있게 논의하기로 함.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* Writing Form */
        <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">새 상담 기록 작성</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">상담 일자</label>
                <input type="date" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">회차</label>
                <input type="number" defaultValue="4" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">상담 내용</label>
              <textarea 
                rows="6" 
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none resize-none"
                placeholder="오늘 나눈 주요 대화 내용과 관찰 사항을 기록하세요."
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">다음 계획 (Future Plan)</label>
              <textarea 
                rows="3" 
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none resize-none"
                placeholder="다음 세션에서 다룰 내용이나 과제를 기록하세요."
              ></textarea>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button 
                type="button"
                onClick={() => setIsWriting(false)}
                className="px-6 py-2 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors"
              >
                취소
              </button>
              <button 
                type="submit"
                className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
              >
                기록 저장
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

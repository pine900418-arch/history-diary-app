import { Users, Calendar, Clock } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">대시보드</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">현재 관리 중인 내담자</p>
            <h3 className="text-2xl font-bold text-slate-900">24명</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">이번 주 상담 일정</p>
            <h3 className="text-2xl font-bold text-slate-900">8건</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">이번 달 상담 완료</p>
            <h3 className="text-2xl font-bold text-slate-900">12건</h3>
          </div>
        </div>
      </div>

      {/* Recent Records */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mt-8">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">최근 작성한 상담 기록</h2>
        </div>
        <div className="divide-y divide-slate-200">
          {/* Placeholder items */}
          {[1, 2, 3].map((item) => (
            <div key={item} className="p-6 hover:bg-slate-50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-slate-900">김철수 내담자 (3회차)</h3>
                <span className="text-sm text-slate-500">2026. 05. {10 - item}</span>
              </div>
              <p className="text-slate-600 text-sm line-clamp-2">
                우울감 감소를 위한 인지행동치료 접근. 오늘 세션에서는 주요 자동적 사고를 식별하고 이에 대해 논의함...
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

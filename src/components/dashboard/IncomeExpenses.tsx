import { Clock3 } from "lucide-react";

export default function IncomeExpenses() {
  return (
    <div className="card p-4">
      <h3 className="section-title mb-4">
        <Clock3 size={15} className="text-[#93a1af]" /> Income vs Expenses
      </h3>

      <div className="grid grid-cols-[190px_1fr] gap-4">
        <div className="flex items-center justify-center">
          <svg width="170" height="170" viewBox="0 0 170 170" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="85" cy="85" r="58" stroke="#e7edf3" strokeWidth="10" />
            <circle cx="85" cy="85" r="58" stroke="#22b88a" strokeWidth="10" strokeDasharray="250 120" transform="rotate(-90 85 85)" />
            <circle cx="85" cy="85" r="58" stroke="#ef3d7a" strokeWidth="10" strokeDasharray="120 250" transform="rotate(60 85 85)" />
          </svg>
        </div>

        <div className="space-y-4 text-sm text-[#617284]">
          <div>
            <p className="mb-1 text-[15px]">This Year</p>
            <p><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#22b88a]" />$17,830.00</p>
            <p><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#ef3d7a]" />$7,420.00</p>
          </div>
          <div>
            <p className="mb-1 text-[15px]">Last Year</p>
            <p><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#22b88a]" />$0.00</p>
            <p><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#ef3d7a]" />$1,700.00</p>
          </div>
        </div>
      </div>

      <div className="mt-4 text-sm text-[#7f8d9c]">
        <p>This Year</p>
        <svg className="mt-1" width="100%" height="42" viewBox="0 0 360 42" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 8C20 8 20 32 42 32H360" stroke="#ef3d7a" strokeWidth="2" />
          <path d="M0 2C18 2 22 32 45 32H360" stroke="#22b88a" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}

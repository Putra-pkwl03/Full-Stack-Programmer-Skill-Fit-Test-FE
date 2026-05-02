import { FileText, Search } from 'lucide-react';

const ReportHeader = ({ filter, setFilter, onSearch, months }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <p className="lg:text-3xl text-xl font-bold text-gray-600 flex items-center gap-2">
          <FileText className="text-gray-600" /> Rincian Kas Bulanan
        </p>
        <p className="text-sm text-gray-500">
          Periode: {months[filter.month - 1]} {filter.year}
        </p>
      </div>

      <div className="flex gap-2 bg-white p-2 rounded-xl shadow-sm border">
        <select
          className="bg-transparent outline-none text-sm p-1 cursor-pointer"
          value={filter.month}
          onChange={(e) => setFilter({ ...filter, month: parseInt(e.target.value) })}
        >
          {months.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
        </select>
        <select
          className="bg-transparent outline-none text-sm p-1 border-l pl-2 cursor-pointer"
          value={filter.year}
          onChange={(e) => setFilter({ ...filter, year: parseInt(e.target.value) })}
        >
          <option value="2026">2026</option>
          <option value="2025">2025</option>
        </select>
        <button
          onClick={onSearch}
          className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition shadow-md"
        >
          <Search size={16} />
        </button>
      </div>
    </div>
  );
};

export default ReportHeader;
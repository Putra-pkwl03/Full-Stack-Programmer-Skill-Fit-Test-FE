import { CheckCircle } from 'lucide-react';

const PaymentTypeCard = ({ type, isSelected, onClick, amount }) => {
  return (
    <button
      type="button"
      onClick={() => onClick(type)}
      className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
        isSelected 
        ? 'border-blue-600 bg-blue-50 text-blue-600' 
        : 'border-gray-100 text-gray-500'
      }`}
    >
      <CheckCircle size={20} className={isSelected ? 'block' : 'hidden'} />
      <span className="capitalize font-bold">{type}</span>
      <span className="text-xs opacity-70">Rp {amount.toLocaleString('id-ID')} / bln</span>
    </button>
  );
};

export default PaymentTypeCard;
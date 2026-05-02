const PaymentSummary = ({ amount, isYearly }) => {
  const total = amount * (isYearly ? 12 : 1);
  
  return (
    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100">
      <p className="text-xs text-amber-700 font-medium mb-1">Estimasi Total Bayar:</p>
      <p className="text-2xl font-bold text-amber-900">
        Rp {total.toLocaleString('id-ID')}
      </p>
      {isYearly && <p className="text-[10px] text-amber-600 mt-1">*Pembayaran untuk periode 12 bulan</p>}
    </div>
  );
};

export default PaymentSummary;
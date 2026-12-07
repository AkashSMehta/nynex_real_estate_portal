
const banks = [
  { name: "Axis Bank", className: "bank-kotak" },
  { name: "HDFC BANK", className: "bank-hdfc" },
  { name: "ICICI Bank", className: "bank-icici" },
  { name: "SBI", className: "bank-sbi" },
  
];

export default function BankPartners() {
  return (
    <section className="bank-partners-section">
      <div className="bank-partners-inner">
        <div className="bank-partners-heading">
          OUR LEADING PARTNERS
        </div>

        <div className="bank-carousel">
          <div className="bank-carousel-track">
            {[...banks, ...banks].map((bank, index) => (
              <div
                className={`bank-logo ${bank.className}`}
                key={`${bank.name}-${index}`}
                aria-hidden={index >= banks.length}
              >
                {bank.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface CalculateLoanProps {
  loanAmount: number;
  months: number;
  paymentType: string;
}

export const calculateLoan = ({
  loanAmount,
  months,
  paymentType,
}: CalculateLoanProps) => {
  const annualRate = 9.5;
  const monthlyRate = annualRate / 12 / 100;

  let monthlyPayment = 0;
  let totalAmount = 0;
  let overpayment = 0;
  let firstPayment = 0;
  let lastPayment = 0;

  if (paymentType === "annuity") {
    const annuityPayment =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    monthlyPayment = annuityPayment;
    totalAmount = annuityPayment * months;
    overpayment = totalAmount - loanAmount;
  }

  if (paymentType === "differentiated") {
    const principalPayment = loanAmount / months;

    let remainingDebt = loanAmount;
    let totalInterest = 0;

    for (let month = 1; month <= months; month++) {
      const interestPayment = remainingDebt * monthlyRate;

      totalInterest += interestPayment;
      remainingDebt -= principalPayment;
    }

    overpayment = totalInterest;
    totalAmount = loanAmount + overpayment;

    firstPayment = principalPayment + loanAmount * monthlyRate;

    lastPayment = principalPayment + principalPayment * monthlyRate;
  }

  return {
    monthlyPayment,
    annualRate,
    overpayment,
    totalAmount,
    firstPayment,
    lastPayment,
  };
};

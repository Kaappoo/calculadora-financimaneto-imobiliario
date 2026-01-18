export interface Installment {
    month: number;
    payment: number;
    interest: number;
    amortization: number;
    balance: number;
}

export interface CalculationResult {
    monthlyPayment: number;
    totalPayment: number;
    totalInterest: number;
    schedule: Installment[];
}

export function calculatePriceTable(
    principal: number,
    annualRate: number,
    months: number
): CalculationResult {
    if (principal <= 0 || annualRate < 0 || months <= 0) {
        return {
            monthlyPayment: 0,
            totalPayment: 0,
            totalInterest: 0,
            schedule: [],
        };
    }

    const monthlyRate = annualRate / 12 / 100;

    let monthlyPayment = 0;
    if (monthlyRate === 0) {
        monthlyPayment = principal / months;
    } else {
        monthlyPayment =
            (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
            (Math.pow(1 + monthlyRate, months) - 1);
    }

    let balance = principal;
    let totalInterest = 0;
    const schedule: Installment[] = [];

    for (let i = 1; i <= months; i++) {
        const interest = balance * monthlyRate;
        const amortization = monthlyPayment - interest;
        balance -= amortization;

        if (balance < 0.01) balance = 0;

        totalInterest += interest;

        schedule.push({
            month: i,
            payment: monthlyPayment,
            interest: interest,
            amortization: amortization,
            balance: balance,
        });
    }


    return {
        monthlyPayment,
        totalPayment: monthlyPayment * months,
        totalInterest,
        schedule,
    };
}

export function calculateSACTable(
    principal: number,
    annualRate: number,
    months: number
): CalculationResult {
    if (principal <= 0 || annualRate < 0 || months <= 0) {
        return {
            monthlyPayment: 0,
            totalPayment: 0,
            totalInterest: 0,
            schedule: [],
        };
    }

    const monthlyRate = annualRate / 12 / 100;
    const amortization = principal / months;

    let balance = principal;
    let totalInterest = 0;
    let totalPayment = 0;
    const schedule: Installment[] = [];

    let firstPayment = 0;

    for (let i = 1; i <= months; i++) {
        const interest = balance * monthlyRate;
        const payment = amortization + interest;

        if (i === 1) firstPayment = payment;

        balance -= amortization;
        if (balance < 0.01) balance = 0;

        totalInterest += interest;
        totalPayment += payment;

        schedule.push({
            month: i,
            payment: payment,
            interest: interest,
            amortization: amortization,
            balance: balance,
        });
    }

    return {
        monthlyPayment: firstPayment,
        totalPayment,
        totalInterest,
        schedule,
    };
}

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calculator, DollarSign, Calendar, Percent } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { calculatePriceTable, calculateSACTable, CalculationResult } from "@/lib/calculator";
import { motion } from "motion/react"
const schema = z.object({
    amount: z.number().min(1, "O valor deve ser maior que 0"),
    rate: z.number().min(0, "A taxa deve ser positiva"),
    years: z.number().min(1, "O prazo deve ser de pelo menos 1 ano"),
});

type FormData = z.infer<typeof schema>;

interface MortgageCalculatorProps {
    title?: string;
    description?: string;
    calculationType?: 'price' | 'sac';
}

export function MortgageCalculator({
    title = "Simulador de Financiamento",
    description = "Calcule as parcelas do seu imóvel pela Tabela Price.",
    calculationType = 'price'
}: MortgageCalculatorProps) {
    const [result, setResult] = useState<CalculationResult | null>(null);
    const [showSchedule, setShowSchedule] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            amount: 200000,
            rate: 10,
            years: 20,
        },
    });

    const onSubmit = (data: FormData) => {
        const months = data.years * 12;
        let calc: CalculationResult;

        if (calculationType === 'sac') {
            calc = calculateSACTable(data.amount, data.rate, months);
        } else {
            calc = calculatePriceTable(data.amount, data.rate, months);
        }

        setResult(calc);
        setShowSchedule(false);
    };

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
        }).format(value);
    };

    return (
        <div className="w-full max-w-4xl mx-auto p-4 space-y-8">
            <div className="grid gap-8 md:grid-cols-2">
                <Card className="h-fit">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calculator className="w-5 h-5" />
                            {title}
                        </CardTitle>
                        <CardDescription>
                            {description}
                        </CardDescription>
                    </CardHeader>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="amount">Valor do Imóvel</Label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="amount"
                                        type="number"
                                        className="pl-9"
                                        placeholder="200000"
                                        {...register("amount")}
                                    />
                                </div>
                                {errors.amount && (
                                    <p className="text-sm text-destructive">{errors.amount.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="rate">Taxa de Juros Anual (%)</Label>
                                <div className="relative">
                                    <Percent className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="rate"
                                        type="number"
                                        step="0.01"
                                        className="pl-9"
                                        placeholder="10"
                                        {...register("rate")}
                                    />
                                </div>
                                {errors.rate && (
                                    <p className="text-sm text-destructive">{errors.rate.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="years">Prazo (Anos)</Label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="years"
                                        type="number"
                                        className="pl-9"
                                        placeholder="20"
                                        {...register("years")}
                                    />
                                </div>
                                {errors.years && (
                                    <p className="text-sm text-destructive">{errors.years.message}</p>
                                )}
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" className="w-full">
                                Calcular
                            </Button>
                        </CardFooter>
                    </form>
                </Card>

                {result && (
                    <motion.div initial={{ transform: "translateY(-20px)", opacity: 0 }} animate={{ transform: "translateY(0)", opacity: 1 }} transition={{ duration: 0.3, delay: 0.1, damping: 10, type: "spring" }}>
                        <Card className="h-fit border-primary/20 bg-primary/5">
                            <CardHeader>
                                <CardTitle>Resultado da Simulação</CardTitle>
                                <CardDescription>Resumo do financiamento</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-1">
                                    <p className="text-sm text-muted-foreground">{calculationType === 'sac' ? 'Primeira Parcela' : 'Valor da Parcela'}</p>
                                    <p className="text-3xl font-bold text-primary">
                                        {formatCurrency(result.monthlyPayment)}
                                    </p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <p className="text-sm text-muted-foreground">Total a Pagar</p>
                                        <p className="font-semibold">
                                            {formatCurrency(result.totalPayment)}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm text-muted-foreground">Total de Juros</p>
                                        <p className="font-semibold text-destructive">
                                            {formatCurrency(result.totalInterest)}
                                        </p>
                                    </div>
                                </div>
                                <Button
                                    variant="outline"
                                    className="w-full"
                                    onClick={() => setShowSchedule(!showSchedule)}
                                >
                                    {showSchedule ? "Ocultar Tabela" : "Ver Tabela de Parcelas"}
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </div>

            {result && showSchedule && (
                <motion.div initial={{ transform: "translateY(20px)", opacity: 0 }} animate={{ transform: "translateY(0)", opacity: 1 }} transition={{ duration: 0.3, delay: 0.1, damping: 10, type: "spring" }}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Tabela de Amortização</CardTitle>
                            <CardDescription>Detalhamento mensal das parcelas</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[100px]">Mês</TableHead>
                                            <TableHead>Parcela</TableHead>
                                            <TableHead>Juros</TableHead>
                                            <TableHead>Amortização</TableHead>
                                            <TableHead className="text-right">Saldo Devedor</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {result.schedule.map((row) => (
                                            <TableRow key={row.month}>
                                                <TableCell className="font-medium">{row.month}</TableCell>
                                                <TableCell>{formatCurrency(row.payment)}</TableCell>
                                                <TableCell>{formatCurrency(row.interest)}</TableCell>
                                                <TableCell>{formatCurrency(row.amortization)}</TableCell>
                                                <TableCell className="text-right">
                                                    {formatCurrency(row.balance)}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            )}
        </div>
    );
}

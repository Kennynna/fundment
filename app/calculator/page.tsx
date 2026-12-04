import type { Metadata } from "next";
import { FoundationCalculator } from "@/components/foundation-calculator";

export const metadata: Metadata = {
  title: "Калькулятор ленточного фундамента — Фаворит-групп",
  description: "Рассчитайте объём бетона, количество арматуры и опалубки для ленточного фундамента.",
};

export default function CalculatorPage() {
  return <FoundationCalculator />;
}

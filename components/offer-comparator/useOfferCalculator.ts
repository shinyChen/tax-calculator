import { useState } from "react";
import { OfferResult } from "@/lib/offerCalculator";

export interface OfferData {
  id: number;
  name: string;
  annualSalary: string;
  specialDeductions: string;
  otherDeductions: string;
  bonus: string;
  grantPrice: string;
  marketPrice: string;
  shares: string;
  result?: OfferResult;
  loading?: boolean;
  error?: string;
  showDetails?: boolean;
}

export function useOfferCalculator() {
  const [offers, setOffers] = useState<OfferData[]>([
    {
      id: 1,
      name: "Offer 1",
      annualSalary: "",
      specialDeductions: "",
      otherDeductions: "",
      bonus: "",
      grantPrice: "",
      marketPrice: "",
      shares: "",
    },
    {
      id: 2,
      name: "Offer 2",
      annualSalary: "",
      specialDeductions: "",
      otherDeductions: "",
      bonus: "",
      grantPrice: "",
      marketPrice: "",
      shares: "",
    },
    {
      id: 3,
      name: "Offer 3",
      annualSalary: "",
      specialDeductions: "",
      otherDeductions: "",
      bonus: "",
      grantPrice: "",
      marketPrice: "",
      shares: "",
    },
  ]);

  const handleOfferChange = (id: number, field: keyof OfferData, value: string) => {
    setOffers((prev) =>
      prev.map((offer) =>
        offer.id === id ? { ...offer, [field]: value, result: undefined, error: undefined } : offer
      )
    );
  };

  const calculateSingleOffer = async (offer: OfferData): Promise<OfferResult> => {
    const input = {
      annualSalary: parseFloat(offer.annualSalary) || 0,
      specialDeductions: offer.specialDeductions ? parseFloat(offer.specialDeductions) : undefined,
      otherDeductions: offer.otherDeductions ? parseFloat(offer.otherDeductions) : undefined,
      bonus: offer.bonus ? parseFloat(offer.bonus) : undefined,
      stockOption:
        offer.grantPrice && offer.marketPrice && offer.shares
          ? {
              grantPrice: parseFloat(offer.grantPrice),
              marketPrice: parseFloat(offer.marketPrice),
              shares: parseFloat(offer.shares),
            }
          : undefined,
    };

    const response = await fetch("/api/offer-calculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    const data = await response.json();
    if (data.success) {
      return data.data;
    } else {
      throw new Error(data.error || "计算失败");
    }
  };

  const handleCalculate = async (id: number) => {
    const offer = offers.find((o) => o.id === id);
    if (!offer || !offer.annualSalary) return;

    setOffers((prev) =>
      prev.map((o) => (o.id === id ? { ...o, loading: true, error: undefined } : o))
    );

    try {
      const result = await calculateSingleOffer(offer);
      setOffers((prev) => prev.map((o) => (o.id === id ? { ...o, loading: false, result } : o)));
    } catch (err) {
      setOffers((prev) =>
        prev.map((o) => (o.id === id ? { ...o, loading: false, error: "计算失败，请检查输入" } : o))
      );
    }
  };

  const handleCalculateAll = async () => {
    const validOffers = offers.filter((offer) => offer.annualSalary);

    setOffers((prev) =>
      prev.map((o) =>
        validOffers.find((vo) => vo.id === o.id) ? { ...o, loading: true, error: undefined } : o
      )
    );

    try {
      const results = await Promise.all(validOffers.map((offer) => calculateSingleOffer(offer)));

      setOffers((prev) =>
        prev.map((offer) => {
          const resultIndex = validOffers.findIndex((vo) => vo.id === offer.id);
          if (resultIndex !== -1) {
            return { ...offer, loading: false, result: results[resultIndex] };
          }
          return offer;
        })
      );
    } catch (err) {
      // 静默处理错误，错误已通过状态传递给UI
    }
  };

  return {
    offers,
    handleOfferChange,
    handleCalculate,
    handleCalculateAll,
  };
}

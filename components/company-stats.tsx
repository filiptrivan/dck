"use client";
import { useCounter } from "@/lib/hooks/useCounter";
import { useRef } from "react";
import Stats from "./stats";

function CompanyStats() {
  const ref = useRef(null);

  const experience = useCounter(ref, 30, 2);
  const countries = useCounter(ref, 50, 2.5);
  const satisfaction = useCounter(ref, 100, 2.5);
  const dealers = useCounter(ref, 120, 3);

  const stats = [
    {
      value: `${experience}+`,
      label: "Godina iskustva u industriji alata",
    },
    {
      value: `${countries}+`,
      label: "Zemalja u kojima je DCK prisutan",
    },
    {
      value: `${satisfaction}%`,
      label: "Fokus na kvalitet i funkcionalnost",
    },
    {
      value: `${dealers}+`,
      label: "Dilera širom Srbije",
    },
  ];

  return (
    <div ref={ref}>
      <Stats stats={stats} />
    </div>
  );
}

export default CompanyStats;

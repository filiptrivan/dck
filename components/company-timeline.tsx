import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
} from "@/components/ui/timeline";
import { Globe, Rocket, ShieldCheck } from "lucide-react";
import { Feature } from "./feature";

const items = [
  {
    icon: Globe,
    color: "text-emerald-400",
    bg: "bg-emerald-500/15",
    border: "border-emerald-500/30",
    date: "Međunarodni brend",
    description:
      "DCK je globalni brend profesionalnih električnih alata prisutan u preko 50 zemalja. Poznat po pouzdanosti, snazi i modernom dizajnu.",
    id: 3,
    title: "DCK u svetu",
  },
  {
    date: "Ekskluzivna distribucija",
    description:
      "Stridon Group DOO je jedini ovlašćeni distributer DCK alata za teritoriju Srbije. Sa tri decenije iskustva u alatima, donosimo DCK kvalitet srpskim majstorima.",
    id: 2,
    title: "Stridon Group & DCK",
    icon: Rocket,
    color: "text-blue-400",
    bg: "bg-blue-500/15",
    border: "border-blue-500/30",
  },
  {
    date: "Garancija i podrška",
    description:
      "Svi DCK proizvodi dolaze sa zvaničnom garancijom i kompletnom tehničkom podrškom u Srbiji. Registruj garanciju i osiguraj produženu zaštitu za svoj alat.",
    id: 1,
    title: "Kompletna podrška",
    icon: ShieldCheck,
    color: "text-amber-400",
    bg: "bg-amber-500/15",
    border: "border-amber-500/30",
  },
];

export default function CompanyTimeline() {
  return (
    <Timeline defaultValue={4}>
      {items.map((item) => (
        <TimelineItem key={item.id} step={item.id}>
          <TimelineHeader>
            <TimelineSeparator />
            <TimelineDate>{item.date}</TimelineDate>

            <TimelineIndicator />
          </TimelineHeader>
          <TimelineContent className="h-full">
            <Feature
              className="px-0! border-0!"
              bg={item.bg}
              border={item.border}
              color={item.color}
              desc={item.description}
              icon={item.icon}
              title={item.title}
            />
          </TimelineContent>
        </TimelineItem>
      ))}

      {/* These two items extends line further downward */}
      <TimelineItem key={4} step={4}>
        <TimelineHeader>
          <TimelineSeparator />
        </TimelineHeader>
      </TimelineItem>
      <TimelineItem key={5} step={5}>
        <TimelineHeader>
          <TimelineSeparator />
        </TimelineHeader>
      </TimelineItem>
    </Timeline>
  );
}

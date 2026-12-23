import AdminCostCalculator from "@/components/calculators/AdminCostCalculator";
import CalculatorPage from "@/components/calculators/CalculatorPage";
import { CONSULT } from "@/components/ai";
import { calculatorPages, guidePages, servicePages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const page = calculatorPages.admin;
const description =
  "Work out what calls, scheduling, quotes and paperwork cost your small business in a year, using your own hours. Free, with nothing saved or sent.";
export const metadata = pageMeta({ title: "Admin Cost Calculator for Small Business | CapitalSites", description, path: page.path });

export default function AdminCostPage() {
  return (
    <CalculatorPage
      page={page}
      title="What does your admin cost?"
      lead="Put a number on the hours that go into messages, scheduling, quotes and paperwork. Then decide whether it's worth changing."
      description={description}
      tool={<AdminCostCalculator />}
      formula={[
        "Add up the weekly hours on each kind of admin.",
        "Multiply by the weeks you work in a year and by what an hour is worth. That's the yearly cost.",
        "If you enter a saving, we take that share of the monthly cost and subtract what the change costs each month.",
        "Divide the one-time cost by what's left. That's how many months it takes to earn back. If nothing is left, it doesn't pay for itself.",
      ]}
      limits={[
        "Whether you'd really save that share. That's why half of your guess is always shown beside it.",
        "What you'd do with the time. An hour saved is worth money only if it becomes paid work or fewer paid hours.",
        "The time it takes to learn a new way of working.",
        "The value of an evening at home. Only you can put a number on that.",
      ]}
      next={[
        { title: "Time one week.", text: "Most people guess wrong about admin. Keep a note on your phone for five days, then do the sum again." },
        { title: "Pick the biggest line.", text: "Don't fix four things at once. Start with the one that takes the most hours." },
        { title: "Try the free fix first.", text: "A saved reply or one shared calendar may be enough. Pay for something only if it isn't." },
      ]}
      related={[calculatorPages.missed, guidePages.enquiries, guidePages.booking, servicePages.booking]}
      closing={{
        title: "Found a big number?",
        text: "Tell us which job it is. On a free call we'll say whether automation could help, or whether software you already have could do it.",
        primary: CONSULT,
      }}
    />
  );
}

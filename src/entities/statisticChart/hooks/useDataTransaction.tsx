import {useTranslation} from "react-i18next";
import {useMemo} from "react";

interface TransactionTimelineItem {
  periodStart: string;
  income: number;
  expense: number;
  netChange: number;
}

interface UseDataTransactionArg {
  timeline?: TransactionTimelineItem[];
}

export const useDataTransaction = ({ timeline }: UseDataTransactionArg) => {
  const { i18n } = useTranslation();

  const data = useMemo(() => {
    const language = i18n.resolvedLanguage ?? "en";
    const locale = language === "jp" ? "ja-JP" : language;

    return (timeline ?? []).map((item: TransactionTimelineItem) => {
      const month = item.periodStart.slice(0, 7);
      const [year, monthNumber] = month.split("-").map(Number);
      const date = new Date(year, monthNumber - 1, 1);
      const monthLabel = new Intl.DateTimeFormat(locale, {
        month: "short",
      }).format(date);

      return {
        ...item,
        month,
        monthLabel,
      };
    });

  }, [timeline, i18n.resolvedLanguage]);
  return { data };
};
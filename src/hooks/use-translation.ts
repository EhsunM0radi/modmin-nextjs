import { useParams } from "next/navigation";
import en from "@/locales/en.json";
import fa from "@/locales/fa.json";

const translations = {
  en,
  fa,
};

export const useTranslation = () => {
  const { lang } = useParams<{ lang: "en" | "fa" }>();

  const t = (key: keyof typeof translations.en) => {
    return translations[lang][key] || key;
  };

  return { t, lang };
};

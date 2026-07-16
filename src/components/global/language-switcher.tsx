"use client";

import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  const changeLanguage = (lang: "en" | "fa") => {
    const newPath = `/${lang}${pathname.substring(3)}`;
    router.push(newPath);
  };

  return (
    <div className="flex gap-2">
      <Button onClick={() => changeLanguage("en")} variant="ghost" size="sm">
        EN
      </Button>
      <Button onClick={() => changeLanguage("fa")} variant="ghost" size="sm">
        FA
      </Button>
    </div>
  );
}

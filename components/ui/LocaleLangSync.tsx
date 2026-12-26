"use client";

import { useEffect } from "react";

type LocaleLangSyncProps = {
  locale: string;
};

export function LocaleLangSync({ locale }: LocaleLangSyncProps) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return null;
}

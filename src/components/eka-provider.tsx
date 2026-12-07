"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import type { CurrencyCode, FrameSKU } from "@/data/eka-data";

export interface SampleKitItem {
  frame: FrameSKU;
  colorway: string;
  quantity: number;
  customNote?: string;
}

interface EkaContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  sampleKit: SampleKitItem[];
  addToKit: (
    frame: FrameSKU,
    colorway?: string,
    quantity?: number,
    customNote?: string
  ) => void;
  removeFromKit: (sku: string, colorway: string) => void;
  clearKit: () => void;
  selectedFrame: FrameSKU | null;
  setSelectedFrame: (f: FrameSKU | null) => void;
  isKitOpen: boolean;
  setIsKitOpen: (open: boolean) => void;
  isCmdOpen: boolean;
  setIsCmdOpen: (open: boolean) => void;
  isCatalogRequestOpen: boolean;
  setIsCatalogRequestOpen: (open: boolean) => void;
}

const EkaContext = createContext<EkaContextValue | null>(null);

export function EkaProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  const [sampleKit, setSampleKit] = useState<SampleKitItem[]>([]);
  const [selectedFrame, setSelectedFrame] = useState<FrameSKU | null>(null);
  const [isKitOpen, setIsKitOpen] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [isCatalogRequestOpen, setIsCatalogRequestOpen] = useState(false);

  const setCurrency = useCallback((c: CurrencyCode) => {
    setCurrencyState(c);
    toast.success(`Pricing switched to ${c}`, {
      description: "All sample & trade estimates updated live.",
    });
  }, []);

  const addToKit = useCallback(
    (frame: FrameSKU, colorway?: string, quantity = 1, customNote?: string) => {
      const chosenColor = colorway ?? frame.colorways[0]?.name ?? "Standard";
      setSampleKit((prev) => {
        const existing = prev.find(
          (item) =>
            item.frame.sku === frame.sku &&
            item.colorway === chosenColor &&
            item.customNote === customNote
        );
        if (existing) {
          return prev.map((item) =>
            item.frame.sku === frame.sku &&
            item.colorway === chosenColor &&
            item.customNote === customNote
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { frame, colorway: chosenColor, quantity, customNote }];
      });
      toast.success(`${frame.name} (${frame.sku}) added to Sample Kit`, {
        description: customNote
          ? `${chosenColor} · ${customNote}`
          : `${chosenColor} · Qty ${quantity}`,
        action: {
          label: "View Kit",
          onClick: () => setIsKitOpen(true),
        },
      });
    },
    []
  );

  const removeFromKit = useCallback((sku: string, colorway: string) => {
    setSampleKit((prev) =>
      prev.filter((item) => !(item.frame.sku === sku && item.colorway === colorway))
    );
    toast("Removed from Sample Kit");
  }, []);

  const clearKit = useCallback(() => {
    setSampleKit([]);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <EkaContext.Provider
      value={{
        currency,
        setCurrency,
        sampleKit,
        addToKit,
        removeFromKit,
        clearKit,
        selectedFrame,
        setSelectedFrame,
        isKitOpen,
        setIsKitOpen,
        isCmdOpen,
        setIsCmdOpen,
        isCatalogRequestOpen,
        setIsCatalogRequestOpen,
      }}
    >
      {children}
    </EkaContext.Provider>
  );
}

export function useEka() {
  const ctx = useContext(EkaContext);
  if (!ctx) throw new Error("useEka must be used within EkaProvider");
  return ctx;
}

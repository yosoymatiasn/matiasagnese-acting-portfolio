"use client";

export function PrintResumeButton() {
  return <button type="button" className="secondary-button" onClick={() => window.print()}>Print or save as PDF</button>;
}

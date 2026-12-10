import { useCallback, useEffect, useState } from 'react';
import { DiseaseAtlas } from './components/DiseaseAtlas';
import { DrugDetailDrawer } from './components/DrugDetailDrawer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MedicationLibrary } from './components/MedicationLibrary';
import { Navbar } from './components/Navbar';
import { RedFlagsAndCare } from './components/RedFlagsAndCare';
import { SafetyWorkbench } from './components/SafetyWorkbench';
import { SymptomMatcher } from './components/SymptomMatcher';
import type { Medication } from './data/medications';

const SECTION_IDS = ['diseases', 'symptom-matcher', 'medications', 'safety', 'red-flags'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('diseases');
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);
  // Pre-seed the interaction checker with the single most common dangerous household overlap so users immediately see its power
  const [checkerDrugIds, setCheckerDrugIds] = useState<string[]>([
    'acetaminophen',
    '999-ganmaoling',
  ]);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleToggleCheckerDrug = useCallback((drugId: string) => {
    setCheckerDrugIds((prev) => {
      if (prev.includes(drugId)) {
        return prev.filter((id) => id !== drugId);
      }
      if (prev.length >= 6) {
        return [...prev.slice(1), drugId];
      }
      return [...prev, drugId];
    });
  }, []);

  const handleResetChecker = useCallback(() => {
    setCheckerDrugIds([]);
  }, []);

  const handleJumpToChecker = useCallback(() => {
    document.getElementById('safety')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Navbar activeSection={activeSection} />

      <main className="flex-1">
        <HeroSection />
        <DiseaseAtlas />
        <SymptomMatcher onSelectMedication={setSelectedMedication} />
        <MedicationLibrary
          onSelectMedication={setSelectedMedication}
          checkerDrugIds={checkerDrugIds}
          onToggleCheckerDrug={handleToggleCheckerDrug}
        />
        <SafetyWorkbench
          checkerDrugIds={checkerDrugIds}
          onToggleCheckerDrug={handleToggleCheckerDrug}
          onResetChecker={handleResetChecker}
        />
        <RedFlagsAndCare />
      </main>

      <Footer />

      <DrugDetailDrawer
        medication={selectedMedication}
        onClose={() => setSelectedMedication(null)}
        inChecker={selectedMedication ? checkerDrugIds.includes(selectedMedication.id) : false}
        onToggleChecker={handleToggleCheckerDrug}
        onJumpToChecker={handleJumpToChecker}
      />
    </div>
  );
}

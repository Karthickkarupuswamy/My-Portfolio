export interface NavigationSection {
  id: string;
  label: string;
  shortLabel: string;
}

export const navigationSections: NavigationSection[] = [
  { id: "landingDiv", label: "Home", shortLabel: "Home" },
  { id: "about", label: "About", shortLabel: "About" },
  { id: "expertise", label: "Expertise", shortLabel: "Expertise" },
  { id: "career", label: "Experience", shortLabel: "Career" },
  { id: "education", label: "Education", shortLabel: "Education" },
  { id: "work", label: "Selected Work", shortLabel: "Work" },
  { id: "certifications", label: "Certification", shortLabel: "Certificate" },
  { id: "tech-stack", label: "Technology Stack", shortLabel: "Stack" },
  { id: "contact", label: "Contact", shortLabel: "Contact" },
];

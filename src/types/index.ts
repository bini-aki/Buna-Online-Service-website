export type Language = "am" | "en";

export interface Service {
  id: string;
  icon: string;
  titleAm: string;
  titleEn: string;
  descriptionAm: string;
  descriptionEn: string;
  detailsAm: string[];
  detailsEn: string[];
}

export interface FAQItem {
  id: string;
  questionAm: string;
  questionEn: string;
  answerAm: string;
  answerEn: string;
}

export interface NavItem {
  labelAm: string;
  labelEn: string;
  href: string;
}

export interface Feature {
  id: string;
  icon: string;
  titleAm: string;
  titleEn: string;
  descriptionAm: string;
  descriptionEn: string;
}

export interface Step {
  number: string;
  titleAm: string;
  titleEn: string;
  descriptionAm: string;
  descriptionEn: string;
}

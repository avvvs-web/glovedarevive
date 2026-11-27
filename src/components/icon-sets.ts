import {
  Award,
  Building2,
  Cpu,
  Fingerprint,
  FlaskConical,
  GraduationCap,
  Hospital,
  IndianRupee,
  Leaf,
  MapPin,
  Scissors,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

/** Icons for each list in src/content, in the same order as the items they sit beside. */
export const benefitIcons: LucideIcon[] = [FlaskConical, Stethoscope, GraduationCap, Award, ShoppingBag];
export const pathwayIcons: LucideIcon[] = [Building2, Scissors, Leaf, Hospital];
export const pillarIcons: LucideIcon[] = [Sparkles, MapPin, ShieldCheck, Leaf];
export const featureIcons: LucideIcon[] = [FlaskConical, Cpu, Fingerprint, Building2];
export const reasonIcons: LucideIcon[] = [Leaf, Fingerprint, Sparkles, IndianRupee];

import {
  Activity,
  BookOpen,
  Calculator,
  Compass,
  Globe2,
  Landmark,
  Laptop,
  MessageCircle,
  Music,
  Palette,
  Sparkles,
} from 'lucide-react';
import type { SubjectId } from '../types/study';

interface SubjectBadgeProps {
  subjectId: SubjectId;
  size?: 'sm' | 'md' | 'lg';
}

const SUBJECT_VISUALS: Record<
  SubjectId,
  {
    Icon: typeof Calculator;
    gradient: string;
    ring: string;
    iconColor: string;
  }
> = {
  mathematics: {
    Icon: Calculator,
    gradient: 'from-purple-100 via-fuchsia-100 to-pink-100',
    ring: 'border-purple-200/90',
    iconColor: 'text-purple-700',
  },
  biology: {
    Icon: Activity,
    gradient: 'from-emerald-100 via-teal-50 to-pink-100/60',
    ring: 'border-emerald-200/90',
    iconColor: 'text-emerald-800',
  },
  science: {
    Icon: Globe2,
    gradient: 'from-teal-100 via-emerald-50 to-pink-100/70',
    ring: 'border-teal-200/90',
    iconColor: 'text-teal-800',
  },
  english: {
    Icon: BookOpen,
    gradient: 'from-fuchsia-100 via-rose-100 to-pink-200/70',
    ring: 'border-fuchsia-200/90',
    iconColor: 'text-fuchsia-800',
  },
  economics: {
    Icon: Compass,
    gradient: 'from-amber-100 via-rose-50 to-amber-200/70',
    ring: 'border-amber-200/90',
    iconColor: 'text-amber-800',
  },
  'social-studies': {
    Icon: Landmark,
    gradient: 'from-orange-100 via-amber-50 to-rose-100',
    ring: 'border-orange-200/90',
    iconColor: 'text-orange-800',
  },
  music: {
    Icon: Music,
    gradient: 'from-violet-100 via-pink-50 to-fuchsia-100',
    ring: 'border-violet-200/90',
    iconColor: 'text-violet-700',
  },
  art: {
    Icon: Palette,
    gradient: 'from-rose-100 via-pink-100 to-amber-100',
    ring: 'border-rose-200/90',
    iconColor: 'text-rose-700',
  },
  spanish: {
    Icon: MessageCircle,
    gradient: 'from-sky-100 via-pink-50 to-indigo-100',
    ring: 'border-sky-200/90',
    iconColor: 'text-sky-800',
  },
  french: {
    Icon: MessageCircle,
    gradient: 'from-blue-100 via-indigo-50 to-pink-100',
    ring: 'border-blue-200/90',
    iconColor: 'text-blue-800',
  },
  'computer-science': {
    Icon: Laptop,
    gradient: 'from-indigo-100 via-pink-50 to-indigo-200/70',
    ring: 'border-indigo-200/90',
    iconColor: 'text-indigo-700',
  },
};

const DEFAULT_VISUAL = {
  Icon: Sparkles,
  gradient: 'from-pink-100 via-rose-100 to-purple-100',
  ring: 'border-pink-200/90',
  iconColor: 'text-pink-700',
};

export function SubjectBadge({ subjectId, size = 'md' }: SubjectBadgeProps) {
  const visual = SUBJECT_VISUALS[subjectId] ?? DEFAULT_VISUAL;
  const Icon = visual.Icon;

  const boxSize =
    size === 'sm'
      ? 'w-9 h-9 rounded-xl'
      : size === 'lg'
        ? 'w-14 h-14 rounded-2xl'
        : 'w-11 h-11 rounded-xl';

  const iconSize = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';

  return (
    <div
      className={`shrink-0 inline-flex items-center justify-center bg-gradient-to-br ${visual.gradient} border ${visual.ring} dark:border-white/20 shadow-xs ${boxSize}`}
      aria-hidden="true"
    >
      <Icon className={`${iconSize} ${visual.iconColor}`} strokeWidth={2} />
    </div>
  );
}

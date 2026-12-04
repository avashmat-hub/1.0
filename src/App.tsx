/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  MapPin,
  Calendar as CalendarIcon,
  Users,
  Send,
  Globe,
  Menu,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Star,
  Wifi,
  Wine,
  Waves,
  Flame,
  Utensils,
  Car,
  Dumbbell,
  Laptop,
  Minus,
  Plus,
  Check,
  X,
  ArrowUpRight,
  Sparkles,
  Building2,
} from 'lucide-react';

// --- ASSETS & DATA ---

const CLOUD_IMG =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_6590354a-216c-40a2-9f84-93abe97dc7b1.png&w=2400&q=85';

interface SlideData {
  id: number;
  photo: string;
  titleLines: string[][];
  titleClass: string;
  titleStyle: React.CSSProperties;
  photoPos: string;
  captionTitle: string;
  captionDesc: string;
  activeThumbIdx: number; // 0 = top, 1 = middle, 2 = bottom
}

const SLIDES: SlideData[] = [
  {
    id: 0,
    photo: './assets/aistudio/IMG_9017_1296a24a.JPG',
    titleLines: [['SKY', 'RIFT', 'COMPLEX']],
    titleClass: 'hero-title-slide-1',
    titleStyle: {
      fontSize: '8.25vw',
      left: '2.6vw',
      top: 'calc(74px + 3.2vh)',
      lineHeight: 0.9,
    },
    photoPos: 'center 55%',
    captionTitle: 'Sky Rift Complex',
    captionDesc:
      'Здесь высота становится привилегией, а каждый взгляд — на горные вершины, облака и бесконечный горизонт — частью исключительного опыта.',
    activeThumbIdx: 2,
  },
  {
    id: 1,
    photo: './assets/aistudio/IMG_9021_310b4e91.JPG',
    titleLines: [['АПАРТАМЕНТЫ'], ['ПРЕМИУМ-КЛАССА']],
    titleClass: 'hero-title-slide-2',
    titleStyle: {
      fontSize: '7.2vw',
      left: '2.6vw',
      top: 'calc(74px + 3.2vh)',
      lineHeight: 0.92,
    },
    photoPos: 'center 55%',
    captionTitle: 'Апартаменты премиум-класса',
    captionDesc:
      'Инновационный концепт жилых юнитов, где роскошь встречает функциональность. Единая инфраструктура более 2 000 м².',
    activeThumbIdx: 1,
  },
  {
    id: 2,
    photo: './assets/aistudio/IMG_9022.jpeg_d6a98d25_2K_f033e61c.jpg',
    titleLines: [['С', 'ПАНОРАМНЫМ', 'ВИДОМ'], ['НА', 'ГОРЫ']],
    titleClass: 'hero-title-slide-3',
    titleStyle: {
      fontSize: '6.2vw',
      left: '2.6vw',
      top: 'calc(74px + 3.2vh)',
      lineHeight: 0.94,
    },
    photoPos: 'center 50%',
    captionTitle: 'Великие горы Кавказа',
    captionDesc:
      'SKY RIFT COMPLEX — место, где Кавказ становится частью вашего пространства.',
    activeThumbIdx: 0,
  },
];

const THUMBNAILS = [
  {
    idx: 0,
    subject: 'С панорамным видом на горы',
    targetSlide: 2,
    img: './assets/aistudio/IMG_9022.jpeg_d6a98d25_2K_f033e61c.jpg',
  },
  {
    idx: 1,
    subject: 'Апартаменты премиум-класса',
    targetSlide: 1,
    img: './assets/aistudio/IMG_9021_310b4e91.JPG',
  },
  {
    idx: 2,
    subject: 'Sky Rift Complex',
    targetSlide: 0,
    img: './assets/aistudio/IMG_9017_1296a24a.JPG',
  },
];

interface PlanItem {
  label: string;
  img: string;
}

export interface StayProperty {
  id: number;
  name: string;
  area: string;
  badge: string;
  badgeSuffix: string;
  rating: string;
  photo700: string;
  photo1400: string;
  breadcrumbCategory: string;
  detailTitle: string;
  detailSubtitle: string;
  detailParagraphs: string[];
  finishingNote?: string;
  plans: PlanItem[];
  extraPhotos: string[];
}

const COMPLEX_1_PLANS: PlanItem[] = [
  { label: 'First Floor', img: './assets/aistudio/floor-2.jpg_b1a8f2da.webp' },
  { label: 'Second Floor', img: './assets/aistudio/floor-3_b556d1ca.jpg' },
  { label: 'Mezzanine', img: './assets/aistudio/floor-4.jpg_ee8430f6.webp' },
  { label: 'Планировка юнита', img: './assets/aistudio/plan1.jpg_1c1f2ca0.webp' },
];

const EXTRA_INTERIOR_PHOTOS = [
  './assets/aistudio/7-3_2419c7c0.jpg',
  './assets/aistudio/1-3_6c7a79b9.jpg',
  './assets/aistudio/8-2.jpg_22dc582a.webp',
  './assets/aistudio/3-3_1f07278f.jpg',
  './assets/aistudio/2-4_93ce0052.jpg',
  './assets/aistudio/11_8a88548f.jpg',
  './assets/aistudio/9_a550de37.jpg',
];

const INFRASTRUCTURE_ITEMS = [
  {
    area: '265 м²',
    title: 'Общий бассейн',
    desc: 'Общий бассейн с удобными лежаками',
    icon: Waves,
  },
  {
    area: '15 м²',
    title: 'Костровая зона',
    desc: 'Атмосферная костровая зона для вечерних посиделок',
    icon: Flame,
  },
  {
    area: '190 м²',
    title: 'Chill Zone',
    desc: 'Большая chill zone для релаксации и общения',
    icon: Wine,
  },
  {
    area: '230 м²',
    title: 'Ресторан и лаундж',
    desc: 'Ресторан и лаундж-зона для гурманов и ценителей стильного отдыха',
    icon: Utensils,
  },
  {
    area: '160 м²',
    title: 'Парковка',
    desc: 'Собственная парковка для вашего удобства',
    icon: Car,
  },
  {
    area: '270 м²',
    title: 'Йога-шале и воркаут 360°',
    desc: 'Йога-шале и воркаут-площадка на крыше здания с захватывающим видом на 360°',
    icon: Dumbbell,
  },
  {
    area: '100 м²',
    title: 'Коворкинг',
    desc: 'Просторный коворкинг для творчества и продуктивной работы',
    icon: Laptop,
  },
];

const STAYS: StayProperty[] = [
  {
    id: 1,
    name: '1 блок — Апартаменты',
    area: '12 соток · 28 апартаментов',
    badge: '38 м²',
    badgeSuffix: ' / юнит',
    rating: '5,0',
    photo700: './assets/aistudio/IMG_9017_1296a24a.JPG',
    photo1400: './assets/aistudio/IMG_9017_1296a24a.JPG',
    breadcrumbCategory: '1 комплекс',
    detailTitle: '1 комплекс — апартаменты и планировка',
    detailSubtitle: 'Двадцать восемь апартаментов площадью 38 м²',
    detailParagraphs: [
      'Первый участок общей площадью 12 соток предназначен для великолепного комплекса на 28 апартаментов общей площадью 3 500 м². Площадь юнита составляет 38 м².',
      'С каждым инвестором заключается договор аренды владения определённым юнитом, который он может использовать по своему желанию: жить самому, сдавать в аренду через управляющую компанию или продать договор на прилегающую территорию, которой может пользоваться.',
    ],
    finishingNote:
      'Все юниты продаются с готовой отделкой, полной меблировкой и освещением. Во всех санузлах установлена сантехника.',
    plans: COMPLEX_1_PLANS,
    extraPhotos: EXTRA_INTERIOR_PHOTOS,
  },
  {
    id: 2,
    name: '2 блок — Таунхаусы',
    area: '10 соток · 13 таунхаусов',
    badge: '72–108 м²',
    badgeSuffix: ' + терраса 8 м²',
    rating: '5,0',
    photo700: './assets/aistudio/IMG_9021_310b4e91.JPG',
    photo1400: './assets/aistudio/IMG_9021_310b4e91.JPG',
    breadcrumbCategory: '2 комплекс',
    detailTitle: '2 комплекс — таунхаусы и планировка',
    detailSubtitle:
      'Восемь 2-этажных таунхаусов площадью 72 м² и пять 3-этажных таунхаусов площадью 108 м²',
    detailParagraphs: [
      'У всех таунхаусов дополнительно предусмотрена терраса площадью 8 м². Соседний второй участок площадью 10 соток представляет собой уникальный проект из 13 таунхаусов. Жители второго комплекса имеют привилегию пользоваться всеми удобствами первого комплекса.',
      'С каждым инвестором заключается договор аренды на земельный участок, на котором будет располагаться таунхаус.',
    ],
    finishingNote:
      'Все юниты продаются с готовой отделкой, полной меблировкой и освещением. Во всех санузлах установлена сантехника.',
    plans: [
      {
        label: '2-этажный таунхаус · Первый этаж',
        img: './assets/aistudio/plan1.jpg_1c1f2ca0.webp',
      },
      { label: 'First Floor', img: './assets/aistudio/floor-2.jpg_b1a8f2da.webp' },
      { label: 'Second Floor', img: './assets/aistudio/floor-3_b556d1ca.jpg' },
      { label: 'Mezzanine', img: './assets/aistudio/floor-4.jpg_ee8430f6.webp' },
    ],
    extraPhotos: EXTRA_INTERIOR_PHOTOS,
  },
  {
    id: 3,
    name: '2-этажный таунхаус',
    area: 'Sky Rift Complex · 2 комплекс',
    badge: '72 м²',
    badgeSuffix: ' + 8 м² терраса',
    rating: '4,9',
    photo700: './assets/aistudio/7-3_2419c7c0.jpg',
    photo1400: './assets/aistudio/7-3_2419c7c0.jpg',
    breadcrumbCategory: 'Таунхаусы',
    detailTitle: '2-этажный таунхаус — планировка',
    detailSubtitle: 'Продуманный первый этаж и собственная терраса 8 м²',
    detailParagraphs: [
      'Двухэтажный таунхаус площадью 72 м² с панорамным остеклением и просторной террасой 8 м² создан для комфортной жизни и высокой доходности от аренды.',
      'Жители таунхаусов получают полный доступ ко всей инфраструктуре первого комплекса: бассейну, ресторану, коворкингу, chill-зоне и крыше 360° с йога-шале.',
    ],
    finishingNote:
      'Все юниты продаются с готовой отделкой, полной меблировкой и освещением. Во всех санузлах установлена сантехника.',
    plans: [
      {
        label: 'Планировка · Первый этаж',
        img: './assets/aistudio/plan1.jpg_1c1f2ca0.webp',
      },
      { label: 'Second Floor', img: './assets/aistudio/floor-3_b556d1ca.jpg' },
      { label: 'First Floor', img: './assets/aistudio/floor-2.jpg_b1a8f2da.webp' },
      { label: 'Mezzanine', img: './assets/aistudio/floor-4.jpg_ee8430f6.webp' },
    ],
    extraPhotos: EXTRA_INTERIOR_PHOTOS,
  },
  {
    id: 4,
    name: 'Инфраструктура проекта',
    area: 'Ground Floor & Mezzanine',
    badge: '2 000+ м²',
    badgeSuffix: ' пространств',
    rating: '5,0',
    photo700: './assets/aistudio/IMG_9022.jpeg_d6a98d25_2K_f033e61c.jpg',
    photo1400: './assets/aistudio/IMG_9022.jpeg_d6a98d25_2K_f033e61c.jpg',
    breadcrumbCategory: 'Инфраструктура',
    detailTitle: 'Инфраструктура проекта SKY RIFT',
    detailSubtitle:
      'Более 2 000 м² оборудованного и функционального общественного пространства',
    detailParagraphs: [
      'Наш уникальный комплекс предоставляет не просто жильё, а истинный образ жизни. Помимо апартаментов и таунхаусов, проект включает большую зону для активностей и развитую внутреннюю инфраструктуру.',
      'В распоряжении резидентов: общий бассейн 265 м², атмосферная костровая зона 15 м², chill zone 190 м², ресторан и лаундж 230 м², парковка 160 м², йога-шале и воркаут-площадка 270 м² на крыше с видом 360° и коворкинг 100 м².',
    ],
    plans: [
      { label: 'Ground Floor', img: './assets/aistudio/floor-2.jpg_b1a8f2da.webp' },
      { label: 'Mezzanine', img: './assets/aistudio/floor-4.jpg_ee8430f6.webp' },
      { label: 'Second Floor', img: './assets/aistudio/floor-3_b556d1ca.jpg' },
      { label: 'Планировка юнита', img: './assets/aistudio/plan1.jpg_1c1f2ca0.webp' },
    ],
    extraPhotos: EXTRA_INTERIOR_PHOTOS,
  },
];

const MONTHS_RU = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
];

const SHORT_MONTHS_RU = [
  'янв',
  'фев',
  'мар',
  'апр',
  'май',
  'июн',
  'июл',
  'авг',
  'сен',
  'окт',
  'ноя',
  'дек',
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function formatShortDate(d: Date | null): string {
  if (!d) return 'Выбрать дату';
  return `${d.getDate()} ${SHORT_MONTHS_RU[d.getMonth()]}`;
}

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function pluralGuests(n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} гость`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${n} гостя`;
  }
  return `${n} гостей`;
}

// --- MAIN COMPONENT ---

export default function App() {
  // Viewport & Scroll
  const [vw, setVw] = useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );
  const [vh, setVh] = useState<number>(
    typeof window !== 'undefined' ? window.innerHeight : 900
  );
  const [scrollY, setScrollY] = useState<number>(0);

  // Custom Cursor
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [cursorHover, setCursorHover] = useState(false);
  const [cursorPressed, setCursorPressed] = useState(false);
  const isRecMode = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.location.search.includes('rec');
  }, []);

  // Intro orchestration
  const [introTitlesRisen, setIntroTitlesRisen] = useState(false);
  const [introThumbsVisible, setIntroThumbsVisible] = useState(false);
  const [introSearchVisible, setIntroSearchVisible] = useState(false);
  const [introCaptionVisible, setIntroCaptionVisible] = useState(false);

  // Hero Slide & Wipe Transition
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [incomingSlide, setIncomingSlide] = useState<number | null>(null);
  const [outgoingSlide, setOutgoingSlide] = useState<number>(0);
  const [wipeProgress, setWipeProgress] = useState<number>(0);
  const isWipingRef = useRef<boolean>(false);
  const activeSlideRef = useRef<number>(0);
  activeSlideRef.current = activeSlide;

  // Rail Connector & Caption choreography during wipe
  const [railDetailsVisible, setRailDetailsVisible] = useState<boolean>(true);
  const [displayedCaptionSlide, setDisplayedCaptionSlide] = useState<number>(0);

  // Ken Burns & Pointer Parallax
  const [kenBurnsScale, setKenBurnsScale] = useState<number>(0);
  const slideStartTimeRef = useRef<number>(performance.now());
  const pointerParallaxRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [parallaxOffset, setParallaxOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  // Search Bar & Popovers
  const [activeField, setActiveField] = useState<
    'destination' | 'checkin' | 'checkout' | 'visitors'
  >('checkin');
  const [hoveredField, setHoveredField] = useState<string | null>(null);
  const [openPopover, setOpenPopover] = useState<'calendar' | 'visitors' | null>(
    null
  );
  const [calMonth, setCalMonth] = useState<number>(11); // December 2026
  const [calYear, setCalYear] = useState<number>(2026);
  const [checkInDate, setCheckInDate] = useState<Date | null>(null);
  const [checkOutDate, setCheckOutDate] = useState<Date | null>(null);
  const [adults, setAdults] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(0);
  const [hasInteractedGuests, setHasInteractedGuests] = useState<boolean>(false);

  // Section refs for smooth navigation
  const searchBarRef = useRef<HTMLDivElement | null>(null);
  const staysSectionRef = useRef<HTMLElement | null>(null);
  const aboutSectionRef = useRef<HTMLElement | null>(null);
  const complexesSectionRef = useRef<HTMLElement | null>(null);
  const infraSectionRef = useRef<HTMLElement | null>(null);
  const contactSectionRef = useRef<HTMLElement | null>(null);

  // Stays section intersection observer & likes
  const [staysInView, setStaysInView] = useState<boolean>(false);
  const [likedIds, setLikedIds] = useState<Record<number, boolean>>({});
  const [poppingHeartId, setPoppingHeartId] = useState<number | null>(null);

  // Interactive tabs on landing sections
  const [activeComplexTab, setActiveComplexTab] = useState<1 | 2>(1);
  const [activeInfraFloor, setActiveInfraFloor] = useState<'ground' | 'mezzanine'>('ground');

  // Lightbox for floor plans & interior photos
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    label: string;
    isPlan?: boolean;
  } | null>(null);

  // Inquiry form state
  const [leadName, setLeadName] = useState('');
  const [leadContact, setLeadContact] = useState('');
  const [leadInterest, setLeadInterest] = useState<'1 комплекс (38 м²)' | '2 комплекс (таунхаусы)' | 'Инвестиции'>('1 комплекс (38 м²)');
  const [leadError, setLeadError] = useState<string | null>(null);
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // Shared-Element Flight & Detail Page
  const [selectedStay, setSelectedStay] = useState<StayProperty | null>(null);
  const [detailVisible, setDetailVisible] = useState<boolean>(false);
  const [detailBlocksVisible, setDetailBlocksVisible] = useState<boolean>(false);
  const [flightLanded, setFlightLanded] = useState<boolean>(false);
  const [flightState, setFlightState] = useState<{
    active: boolean;
    photo: string;
    fromRect: { top: number; left: number; width: number; height: number };
    toRect: { top: number; left: number; width: number; height: number };
    progress: number;
  } | null>(null);
  const detailMainPhotoRef = useRef<HTMLDivElement | null>(null);
  const detailScrollRef = useRef<HTMLDivElement | null>(null);

  // --- EFFECTS ---

  useEffect(() => {
    const handleResize = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
    };
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else if (detailVisible) {
          handleCloseDetail();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage, detailVisible]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerParallaxRef.current = { x: nx * 0.6, y: ny * 0.5 };

      const target = e.target as HTMLElement | null;
      if (
        target &&
        target.closest('[data-clickable="true"], button, a, input, select')
      ) {
        setCursorHover(true);
      } else {
        setCursorHover(false);
      }
    };

    const onMouseDown = () => setCursorPressed(true);
    const onMouseUp = () => setCursorPressed(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setIntroTitlesRisen(true), 250);
    const t2 = setTimeout(() => setIntroThumbsVisible(true), 350);
    const t3 = setTimeout(() => setIntroSearchVisible(true), 300);
    const t4 = setTimeout(() => setIntroCaptionVisible(true), 900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  useEffect(() => {
    let rafId: number;
    const tick = (now: number) => {
      if (!isWipingRef.current) {
        const elapsedSec = Math.min(
          12,
          Math.max(0, (now - slideStartTimeRef.current) / 1000)
        );
        setKenBurnsScale(elapsedSec * 0.0035);
      }
      setParallaxOffset((prev) => ({
        x: prev.x + (pointerParallaxRef.current.x - prev.x) * 0.08,
        y: prev.y + (pointerParallaxRef.current.y - prev.y) * 0.08,
      }));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const triggerSlideWipe = useCallback((nextIdx: number) => {
    if (isWipingRef.current || nextIdx === activeSlideRef.current) return;

    isWipingRef.current = true;
    setIncomingSlide(nextIdx);
    setWipeProgress(0);

    setActiveSlide(nextIdx);
    setRailDetailsVisible(false);

    setTimeout(() => {
      setDisplayedCaptionSlide(nextIdx);
      setRailDetailsVisible(true);
    }, 650);

    const startTime = performance.now();
    const duration = 1250;

    const step = (now: number) => {
      const rawT = Math.min(1, (now - startTime) / duration);
      const p = easeInOutCubic(rawT);
      setWipeProgress(p);

      if (rawT < 1) {
        requestAnimationFrame(step);
      } else {
        setIncomingSlide(null);
        setWipeProgress(0);
        isWipingRef.current = false;
        slideStartTimeRef.current = performance.now();
        setKenBurnsScale(0);
      }
    };

    requestAnimationFrame(step);
  }, []);

  const startSlideTransition = useCallback(
    (nextIdx: number) => {
      if (isWipingRef.current || nextIdx === activeSlideRef.current) return;
      setOutgoingSlide(activeSlideRef.current);
      triggerSlideWipe(nextIdx);
    },
    [triggerSlideWipe]
  );

  useEffect(() => {
    if (selectedStay || lightboxImage) return;
    const interval = setInterval(() => {
      if (!isWipingRef.current) {
        const next = (activeSlideRef.current + 1) % SLIDES.length;
        startSlideTransition(next);
      }
    }, 5200);
    return () => clearInterval(interval);
  }, [selectedStay, lightboxImage, startSlideTransition]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        openPopover &&
        searchBarRef.current &&
        !searchBarRef.current.contains(e.target as Node)
      ) {
        setOpenPopover(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [openPopover]);

  useEffect(() => {
    if (!staysSectionRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStaysInView(true);
          }
        });
      },
      { threshold: 0.1 }
    );
    obs.observe(staysSectionRef.current);
    return () => obs.disconnect();
  }, []);

  // --- COMPUTED VALUES ---

  const heroHeight = Math.max(vh, 680);
  const slideStackTranslateY = scrollY * 0.42;
  const bottomCloudTranslateY = -scrollY * 0.38;
  const bottomCloudScale = 1 + (0.35 * scrollY) / Math.max(1, vh);
  const topCloudOpacity = clamp(scrollY / (0.45 * Math.max(1, vh)), 0, 1);
  const topCloudTranslateY = -scrollY * 0.22;
  const railTranslateY = scrollY * 0.2;
  const railOpacity = clamp(1 - scrollY / (0.5 * Math.max(1, vh)), 0, 1);

  const isNavSolid = scrollY > vh * 0.3 || detailVisible;

  const railGeometry = useMemo(() => {
    const activeThumbIdx = SLIDES[activeSlide].activeThumbIdx;
    const activeSize = clamp(vw * 0.113, 96, 190);
    const inactiveSize = clamp(vw * 0.054, 46, 92);
    const gap = Math.max(8, vw * 0.009);
    const centerX = vw * 0.855;
    const startY = 74 + heroHeight * 0.085;

    let currentY = startY;
    const items = [0, 1, 2].map((idx) => {
      const isActive = idx === activeThumbIdx;
      const size = isActive ? activeSize : inactiveSize;
      const top = currentY;
      const left = centerX - size / 2;
      const centerY = top + size / 2;
      currentY += size + gap;
      return { idx, isActive, size, top, left, centerX, centerY };
    });

    const activeItem = items[activeThumbIdx];
    const innerRingRadius = activeSize / 2 + vw * 0.05;
    const outerRingRadius = activeSize / 2 + vw * 0.108;

    const connectorWidth = Math.max(40, vw * 0.047);
    const connectorGap = vw * 0.008;
    const connectorLeft = activeItem.left - connectorGap - connectorWidth;
    const connectorTop = activeItem.centerY - 1.5;

    const captionRight = vw - connectorLeft + 18;
    const captionTop = activeItem.centerY;

    return {
      items,
      activeItem,
      innerRingRadius,
      outerRingRadius,
      connectorWidth,
      connectorLeft,
      connectorTop,
      captionRight,
      captionTop,
    };
  }, [activeSlide, vw, heroHeight]);

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(calYear, calMonth, 1);
    const startWeekday = (firstDayOfMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

    const cells: (Date | null)[] = [];
    for (let i = 0; i < startWeekday; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(calYear, calMonth, d));
    }
    return cells;
  }, [calYear, calMonth]);

  // --- HANDLERS ---

  const handleDateClick = (day: Date) => {
    if (!checkInDate || (checkInDate && checkOutDate)) {
      setCheckInDate(day);
      setCheckOutDate(null);
      setActiveField('checkout');
    } else if (checkInDate && !checkOutDate) {
      if (day.getTime() < checkInDate.getTime()) return;
      setCheckOutDate(day);
      setActiveField('visitors');
      setOpenPopover('visitors');
      setHasInteractedGuests(true);
    }
  };

  const toggleHeart = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    setPoppingHeartId(id);
    setTimeout(() => {
      setPoppingHeartId((curr) => (curr === id ? null : curr));
    }, 380);
  };

  const handleCardClick = (
    stay: StayProperty,
    e: React.MouseEvent<HTMLElement>
  ) => {
    const cardEl = e.currentTarget;
    const fromRect = cardEl.getBoundingClientRect();

    setSelectedStay(stay);
    setFlightLanded(false);
    setDetailBlocksVisible(false);
    setDetailVisible(true);

    requestAnimationFrame(() => {
      if (detailScrollRef.current) {
        detailScrollRef.current.scrollTop = 0;
      }
      const targetEl = detailMainPhotoRef.current;
      const toRect = targetEl
        ? targetEl.getBoundingClientRect()
        : {
            top: 165,
            left: clamp(vw * 0.095, 20, 170),
            width: Math.min(280, vw * 0.24),
            height: Math.min(210, vw * 0.18),
          };

      setFlightState({
        active: true,
        photo: stay.photo700,
        fromRect: {
          top: fromRect.top,
          left: fromRect.left,
          width: fromRect.width,
          height: fromRect.height,
        },
        toRect: {
          top: toRect.top,
          left: toRect.left,
          width: toRect.width,
          height: toRect.height,
        },
        progress: 0,
      });

      setTimeout(() => {
        setDetailBlocksVisible(true);
      }, 250);

      const startTime = performance.now();
      const duration = 900;

      const animateFlight = (now: number) => {
        const rawT = Math.min(1, (now - startTime) / duration);
        const p = easeInOutCubic(rawT);
        setFlightState((prev) => (prev ? { ...prev, progress: p } : null));

        if (rawT < 1) {
          requestAnimationFrame(animateFlight);
        } else {
          setFlightLanded(true);
          setFlightState(null);
        }
      };

      requestAnimationFrame(animateFlight);
    });
  };

  const handleCloseDetail = () => {
    setDetailVisible(false);
    setDetailBlocksVisible(false);
    setFlightState(null);
    setTimeout(() => {
      setSelectedStay(null);
      setFlightLanded(false);
    }, 550);
  };

  const scrollToRef = (ref: React.RefObject<HTMLElement | null>) => {
    setOpenPopover(null);
    if (detailVisible) {
      handleCloseDetail();
      setTimeout(() => {
        ref.current?.scrollIntoView({ behavior: 'smooth' });
      }, 320);
    } else {
      ref.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = leadName.trim();
    const trimmedContact = leadContact.trim();
    if (trimmedName.length < 2) {
      setLeadError('Пожалуйста, укажите ваше имя.');
      return;
    }
    if (trimmedContact.length < 5) {
      setLeadError('Укажите корректный номер телефона или email.');
      return;
    }
    setLeadError(null);
    setLeadSubmitted(true);
  };

  // --- HELPER RENDERS ---

  const renderSlideLayer = (
    slideIdx: number,
    role: 'static' | 'outgoing' | 'incoming'
  ) => {
    const slide = SLIDES[slideIdx];
    const p = wipeProgress;

    let scale = 1.04 + kenBurnsScale;
    let translateX = parallaxOffset.x;
    let translateY = parallaxOffset.y;

    if (role === 'outgoing') {
      scale = 1.04 + 0.05 * p;
      translateX = -2 * p;
      translateY = 0;
    } else if (role === 'incoming') {
      scale = 1.12 - 0.08 * p;
      translateX = 2 * (1 - p);
      translateY = 0;
    }

    let maskStyle: React.CSSProperties = {};
    if (role === 'incoming') {
      const opaqueEnd = p * 135 - 35;
      const transparentStart = p * 135;
      const midPoint = (opaqueEnd + transparentStart) / 2;
      const grad = `linear-gradient(to left, rgba(0,0,0,1) ${opaqueEnd.toFixed(
        2
      )}%, rgba(0,0,0,0.6) ${midPoint.toFixed(
        2
      )}%, rgba(0,0,0,0) ${transparentStart.toFixed(2)}%)`;
      maskStyle = {
        WebkitMaskImage: grad,
        maskImage: grad,
      };
    }

    let wordCounter = 0;

    return (
      <div
        key={`${slide.id}-${role}`}
        className="absolute inset-0 overflow-hidden"
        style={{
          zIndex: role === 'incoming' ? 3 : 2,
          ...maskStyle,
        }}
      >
        <div
          className="absolute"
          style={{
            inset: '-3%',
            backgroundImage: `url(${slide.photo})`,
            backgroundSize: 'cover',
            backgroundPosition: slide.photoPos,
            transform: `translate3d(${translateX}%, ${translateY}%, 0) scale(${scale})`,
            willChange: 'transform',
          }}
        />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(84,64,74,.42) 0%, rgba(84,64,74,.08) 26%, transparent 46%)',
          }}
        />

        <h1
          className={`absolute font-urbanist font-bold uppercase whitespace-nowrap select-none pointer-events-none m-0 ${slide.titleClass}`}
          style={{
            ...slide.titleStyle,
            letterSpacing: '-0.02em',
          }}
        >
          {slide.titleLines.map((line, lineIdx) => (
            <div key={lineIdx} className="block">
              {line.map((word, wIdx) => {
                const staggerIdx = wordCounter++;
                return (
                  <React.Fragment key={wIdx}>
                    <span className="hero-word-mask">
                      <span
                        className={`hero-word-inner ${
                          introTitlesRisen ? 'is-risen' : ''
                        }`}
                        style={{
                          transitionDelay: `${staggerIdx * 90}ms`,
                        }}
                      >
                        {word}
                      </span>
                    </span>
                    {wIdx < line.length - 1 && (
                      <span className="inline-block">&nbsp;</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          ))}
        </h1>
      </div>
    );
  };

  const totalGuests = adults + childrenCount;
  const visitorsSubLabel = hasInteractedGuests
    ? pluralGuests(totalGuests)
    : 'Добавить гостей';

  const similarStays = useMemo(() => {
    if (!selectedStay) return STAYS;
    return STAYS.filter((s) => s.id !== selectedStay.id);
  }, [selectedStay]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden select-none">
      {/* CUSTOM CURSOR */}
      <div
        ref={cursorRef}
        className={`krung-cursor ${isRecMode ? 'is-rec' : ''} ${
          cursorHover ? 'is-hover' : ''
        } ${cursorPressed ? 'is-pressed' : ''}`}
      />

      {/* NAVIGATION BAR */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between"
        style={{
          height: '74px',
          paddingLeft: 'clamp(20px, 9.5vw, 170px)',
          paddingRight: 'clamp(20px, 9.5vw, 170px)',
          backgroundColor: isNavSolid
            ? 'rgba(247, 217, 198, .88)'
            : 'transparent',
          backdropFilter: isNavSolid ? 'blur(14px)' : 'none',
          WebkitBackdropFilter: isNavSolid ? 'blur(14px)' : 'none',
          color: isNavSolid ? '#1d1a1c' : 'rgba(255, 255, 255, .92)',
          borderBottom: isNavSolid
            ? '1px solid rgba(29, 26, 28, .08)'
            : '1px solid rgba(255, 255, 255, .28)',
          transition:
            'background-color .5s var(--out), color .5s var(--out), border-color .5s var(--out), backdrop-filter .5s var(--out)',
        }}
      >
        {/* Left side: Logo, divider, Инвесторам */}
        <div className="flex items-center">
          <button
            type="button"
            data-clickable="true"
            onClick={() => {
              if (detailVisible) {
                handleCloseDetail();
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="font-urbanist font-light tracking-tight bg-transparent border-0 p-0 text-current whitespace-nowrap shrink-0"
            style={{ fontSize: '25px' }}
          >
            SKY RIFT COMPLEX
          </button>

          <div
            className="hide-under-640"
            style={{
              width: '1px',
              height: '42px',
              backgroundColor: 'currentColor',
              opacity: 0.45,
              marginLeft: '28px',
              marginRight: '28px',
            }}
          />

          <button
            type="button"
            data-clickable="true"
            onClick={() => scrollToRef(complexesSectionRef)}
            className="hide-under-640 flex items-center gap-1.5 bg-transparent border-0 p-0 text-current font-urbanist font-normal whitespace-nowrap shrink-0"
            style={{ fontSize: '12.5px' }}
          >
            <span>Инвесторам</span>
            <ChevronDown size={13} strokeWidth={1.8} />
          </button>
        </div>

        {/* Centre: three links */}
        <nav
          className="hide-under-1000 flex items-center font-urbanist font-normal"
          style={{ gap: '40px', fontSize: '14.5px' }}
        >
          <button
            type="button"
            data-clickable="true"
            onClick={() => scrollToRef(aboutSectionRef)}
            className="nav-link-wipe bg-transparent border-0 p-0 text-current whitespace-nowrap shrink-0"
          >
            О проекте
          </button>
          <button
            type="button"
            data-clickable="true"
            onClick={() => scrollToRef(complexesSectionRef)}
            className="nav-link-wipe bg-transparent border-0 p-0 text-current whitespace-nowrap shrink-0"
          >
            Комплексы
          </button>
          <button
            type="button"
            data-clickable="true"
            onClick={() => scrollToRef(infraSectionRef)}
            className="nav-link-wipe bg-transparent border-0 p-0 text-current whitespace-nowrap shrink-0"
          >
            Инфраструктура
          </button>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-5">
          <button
            type="button"
            data-clickable="true"
            onClick={() => scrollToRef(contactSectionRef)}
            className="hide-under-1000 bg-transparent border-0 p-0 text-current font-urbanist font-normal whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
            style={{ fontSize: '14px' }}
          >
            Связаться
          </button>

          <button
            type="button"
            data-clickable="true"
            aria-label="Переключить вид"
            onClick={() => {
              const next = (activeSlide + 1) % SLIDES.length;
              startSlideTransition(next);
            }}
            className="bg-transparent border-0 p-1 text-current flex items-center justify-center hover:opacity-80 transition-opacity"
          >
            <Globe size={18} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            data-clickable="true"
            aria-label="Меню проекта"
            onClick={() => {
              if (detailVisible) {
                handleCloseDetail();
              } else {
                scrollToRef(complexesSectionRef);
              }
            }}
            className="flex items-center gap-2.5 bg-transparent text-current px-2.5 py-1.5 transition-transform hover:scale-105"
            style={{
              border: '1.5px solid currentColor',
              borderRadius: '9px',
            }}
          >
            <Menu size={16} strokeWidth={1.7} />
            <span
              className="flex items-center justify-center rounded-full overflow-hidden"
              style={{
                width: '22px',
                height: '22px',
                backgroundColor: 'currentColor',
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                style={{
                  color: isNavSolid ? '#f7d9c6' : '#54404a',
                }}
              >
                <circle cx="12" cy="8" r="4" fill="currentColor" />
                <path
                  d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8"
                  fill="currentColor"
                />
              </svg>
            </span>
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          height: '100vh',
          minHeight: '680px',
        }}
      >
        {/* SLIDE STACK */}
        <div
          className="absolute inset-0"
          style={{
            transform: `translate3d(0, ${slideStackTranslateY}px, 0)`,
            willChange: 'transform',
          }}
        >
          {incomingSlide !== null ? (
            <>
              {renderSlideLayer(outgoingSlide, 'outgoing')}
              {renderSlideLayer(incomingSlide, 'incoming')}
            </>
          ) : (
            renderSlideLayer(activeSlide, 'static')
          )}

          {incomingSlide !== null && (
            <div
              className="absolute top-0 bottom-0 pointer-events-none"
              style={{
                zIndex: 5,
                width: '34vw',
                right: `${wipeProgress * 135 - 17.5 - 17}%`,
                background:
                  'radial-gradient(ellipse at center, rgba(255,236,226,.75) 0%, rgba(255,236,226,.38) 45%, transparent 75%)',
                filter: 'blur(10px)',
                opacity: Math.sin(Math.PI * wipeProgress) * 0.95,
              }}
            />
          )}
        </div>

        {/* TOP CLOUD LAYER */}
        <div
          className="cloud-top-layer absolute pointer-events-none"
          style={{
            left: '-4%',
            right: '-4%',
            top: '-30%',
            height: '80%',
            zIndex: 6,
            mixBlendMode: 'screen',
            opacity: topCloudOpacity,
            transform: `translate3d(0, ${topCloudTranslateY}px, 0) scaleY(-1)`,
            backgroundImage: `url(${CLOUD_IMG})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center bottom',
            willChange: 'transform, opacity',
          }}
        />

        {/* BOTTOM CLOUD BANK */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: '-4%',
            right: '-4%',
            bottom: '-6%',
            height: '78%',
            zIndex: 7,
            mixBlendMode: 'screen',
            transform: `translate3d(0, ${bottomCloudTranslateY}px, 0) scale(${bottomCloudScale})`,
            transformOrigin: 'center bottom',
            willChange: 'transform',
          }}
        >
          <div
            className="cloud-copy-back absolute inset-0"
            style={{
              backgroundImage: `url(${CLOUD_IMG})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center bottom',
            }}
          />
          <div
            className="cloud-copy-front absolute inset-0"
            style={{
              backgroundImage: `url(${CLOUD_IMG})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center bottom',
            }}
          />
        </div>

        {/* BOTTOM FADE OVERLAY */}
        <div
          className="absolute left-0 right-0 bottom-0 pointer-events-none"
          style={{
            height: '46%',
            zIndex: 8,
            background:
              'linear-gradient(180deg, rgba(247,217,198,0) 0%, rgba(247,217,198,.45) 45%, rgba(247,217,198,.92) 82%, #f7d9c6 100%)',
          }}
        />

        {/* RIGHT RAIL: THUMBNAILS ON CONCENTRIC RINGS */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 12,
            transform: `translate3d(0, ${railTranslateY}px, 0)`,
            opacity: railOpacity,
            willChange: 'transform, opacity',
          }}
        >
          <div
            className="rail-ring"
            style={{
              width: `${railGeometry.innerRingRadius * 2}px`,
              height: `${railGeometry.innerRingRadius * 2}px`,
              left: `${
                railGeometry.activeItem.centerX - railGeometry.innerRingRadius
              }px`,
              top: `${
                railGeometry.activeItem.centerY - railGeometry.innerRingRadius
              }px`,
              opacity: introThumbsVisible ? 1 : 0,
            }}
          />

          <div
            className="rail-ring"
            style={{
              width: `${railGeometry.outerRingRadius * 2}px`,
              height: `${railGeometry.outerRingRadius * 2}px`,
              left: `${
                railGeometry.activeItem.centerX - railGeometry.outerRingRadius
              }px`,
              top: `${
                railGeometry.activeItem.centerY - railGeometry.outerRingRadius
              }px`,
              opacity: introThumbsVisible ? 1 : 0,
            }}
          />

          <div
            className="rail-connector hide-under-640"
            style={{
              width: `${railGeometry.connectorWidth}px`,
              left: `${railGeometry.connectorLeft}px`,
              top: `${railGeometry.connectorTop}px`,
              transform:
                introCaptionVisible && railDetailsVisible
                  ? 'scaleX(1)'
                  : 'scaleX(0)',
              opacity: introCaptionVisible && railDetailsVisible ? 0.92 : 0,
            }}
          />

          <div
            className="rail-caption hide-under-640"
            style={{
              right: `${railGeometry.captionRight}px`,
              top: `${railGeometry.captionTop}px`,
              transform: 'translateY(-50%)',
            }}
          >
            <div
              className="rail-caption-bar"
              style={{
                transform:
                  introCaptionVisible && railDetailsVisible
                    ? 'scaleY(1)'
                    : 'scaleY(0)',
                opacity: introCaptionVisible && railDetailsVisible ? 0.95 : 0,
              }}
            />

            <div
              className="rail-caption-text"
              style={{
                clipPath:
                  introCaptionVisible && railDetailsVisible
                    ? 'inset(0 0% 0 0)'
                    : 'inset(0 100% 0 0)',
              }}
            >
              <h2
                className="font-urbanist font-light m-0 leading-tight whitespace-nowrap"
                style={{
                  fontSize: 'clamp(22px, 2.35vw, 36px)',
                }}
              >
                {SLIDES[displayedCaptionSlide].captionTitle}
              </h2>
              <p
                className="font-urbanist font-normal m-0 mt-1.5 leading-snug"
                style={{
                  fontSize: 'clamp(12px, 0.98vw, 14px)',
                  opacity: 0.9,
                  maxWidth: '285px',
                }}
              >
                {SLIDES[displayedCaptionSlide].captionDesc}
              </p>
            </div>
          </div>

          {THUMBNAILS.map((thumb, i) => {
            const geom = railGeometry.items[i];
            return (
              <button
                key={thumb.idx}
                type="button"
                data-clickable="true"
                aria-label={thumb.subject}
                onClick={() => startSlideTransition(thumb.targetSlide)}
                className="rail-thumb pointer-events-auto p-0 bg-transparent overflow-visible"
                style={{
                  width: `${geom.size}px`,
                  height: `${geom.size}px`,
                  left: `${geom.left}px`,
                  top: `${geom.top}px`,
                  transform: introThumbsVisible ? 'scale(1)' : 'scale(0)',
                  transitionDelay: introThumbsVisible ? '0ms' : `${i * 140}ms`,
                }}
              >
                <span
                  className="rail-thumb-halo"
                  style={{
                    opacity: geom.isActive ? 1 : 0,
                    transform: geom.isActive ? 'scale(1)' : 'scale(0.88)',
                  }}
                />
                <span className="block w-full h-full rounded-full overflow-hidden">
                  <img
                    src={thumb.img}
                    alt={thumb.subject}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* FLOATING SEARCH / BOOKING BAR */}
        <div
          ref={searchBarRef}
          className="hero-search-bar absolute left-1/2 flex items-center justify-between px-3.5"
          style={{
            width: 'min(900px, calc(100% - 40px))',
            height: '90px',
            bottom: 'calc(20vh + 2px)',
            borderRadius: '26px',
            backgroundColor: 'rgba(255, 255, 255, .93)',
            boxShadow: '0 18px 60px rgba(120, 70, 60, .16)',
            zIndex: 25,
            transform: introSearchVisible
              ? 'translate3d(-50%, 0px, 0)'
              : 'translate3d(-50%, 30px, 0)',
            opacity: introSearchVisible ? 1 : 0,
            transition: 'transform 1s var(--out), opacity 1s var(--out)',
          }}
        >
          <div className="hero-search-fields flex items-center flex-1 h-full gap-1.5">
            {/* Field 1: Кавказ / Sky Rift Complex */}
            {(() => {
              const isRaised =
                activeField === 'destination' || hoveredField === 'destination';
              return (
                <button
                  type="button"
                  data-clickable="true"
                  onMouseEnter={() => setHoveredField('destination')}
                  onMouseLeave={() => setHoveredField(null)}
                  onClick={() => {
                    setActiveField('destination');
                    setOpenPopover(null);
                    const next = (activeSlide + 1) % SLIDES.length;
                    startSlideTransition(next);
                  }}
                  className="relative flex flex-col justify-center text-left px-4 border-0 transition-all duration-200"
                  style={{
                    flex: 1.35,
                    height: '72px',
                    borderRadius: '14px',
                    backgroundColor: isRaised ? '#ffffff' : 'transparent',
                    boxShadow: isRaised
                      ? '0 8px 24px rgba(120, 80, 70, .14)'
                      : 'none',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <MapPin
                      size={16}
                      strokeWidth={1.6}
                      style={{ color: '#1d1a1c' }}
                    />
                    <span
                      className="font-urbanist font-medium leading-none"
                      style={{ fontSize: '20px', color: '#1d1a1c' }}
                    >
                      Горы Кавказа
                    </span>
                  </div>
                  <span
                    className="font-urbanist font-normal mt-1 pl-6 truncate"
                    style={{ fontSize: '13px', color: '#8a7f83' }}
                  >
                    SKY RIFT Complex
                  </span>
                </button>
              );
            })()}

            {/* Field 2: Заезд */}
            {(() => {
              const isRaised =
                activeField === 'checkin' || hoveredField === 'checkin';
              return (
                <button
                  type="button"
                  data-clickable="true"
                  onMouseEnter={() => setHoveredField('checkin')}
                  onMouseLeave={() => setHoveredField(null)}
                  onClick={() => {
                    setActiveField('checkin');
                    setOpenPopover((prev) =>
                      prev === 'calendar' && activeField === 'checkin'
                        ? null
                        : 'calendar'
                    );
                  }}
                  className="relative flex flex-col justify-center text-left px-4 border-0 transition-all duration-200"
                  style={{
                    flex: 1,
                    height: '72px',
                    borderRadius: '14px',
                    backgroundColor: isRaised ? '#ffffff' : 'transparent',
                    boxShadow: isRaised
                      ? '0 8px 24px rgba(120, 80, 70, .14)'
                      : 'none',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <CalendarIcon
                      size={16}
                      strokeWidth={1.6}
                      style={{ color: '#1d1a1c' }}
                    />
                    <span
                      className="font-urbanist font-medium leading-none whitespace-nowrap"
                      style={{ fontSize: '20px', color: '#1d1a1c' }}
                    >
                      Заезд
                    </span>
                  </div>
                  <span
                    className="font-urbanist font-normal mt-1 pl-6 truncate"
                    style={{
                      fontSize: '13px',
                      color: checkInDate ? '#5c5156' : '#8a7f83',
                    }}
                  >
                    {formatShortDate(checkInDate)}
                  </span>
                </button>
              );
            })()}

            {/* Field 3: Выезд */}
            {(() => {
              const isRaised =
                activeField === 'checkout' || hoveredField === 'checkout';
              return (
                <button
                  type="button"
                  data-clickable="true"
                  onMouseEnter={() => setHoveredField('checkout')}
                  onMouseLeave={() => setHoveredField(null)}
                  onClick={() => {
                    setActiveField('checkout');
                    setOpenPopover((prev) =>
                      prev === 'calendar' && activeField === 'checkout'
                        ? null
                        : 'calendar'
                    );
                  }}
                  className="relative flex flex-col justify-center text-left px-4 border-0 transition-all duration-200"
                  style={{
                    flex: 1,
                    height: '72px',
                    borderRadius: '14px',
                    backgroundColor: isRaised ? '#ffffff' : 'transparent',
                    boxShadow: isRaised
                      ? '0 8px 24px rgba(120, 80, 70, .14)'
                      : 'none',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <CalendarIcon
                      size={16}
                      strokeWidth={1.6}
                      style={{ color: '#1d1a1c' }}
                    />
                    <span
                      className="font-urbanist font-medium leading-none whitespace-nowrap"
                      style={{ fontSize: '20px', color: '#1d1a1c' }}
                    >
                      Выезд
                    </span>
                  </div>
                  <span
                    className="font-urbanist font-normal mt-1 pl-6 truncate"
                    style={{
                      fontSize: '13px',
                      color: checkOutDate ? '#5c5156' : '#8a7f83',
                    }}
                  >
                    {formatShortDate(checkOutDate)}
                  </span>
                </button>
              );
            })()}

            {/* Field 4: Гости */}
            {(() => {
              const isRaised =
                activeField === 'visitors' || hoveredField === 'visitors';
              return (
                <button
                  type="button"
                  data-clickable="true"
                  onMouseEnter={() => setHoveredField('visitors')}
                  onMouseLeave={() => setHoveredField(null)}
                  onClick={() => {
                    setActiveField('visitors');
                    setHasInteractedGuests(true);
                    setOpenPopover((prev) =>
                      prev === 'visitors' ? null : 'visitors'
                    );
                  }}
                  className="relative flex flex-col justify-center text-left px-4 border-0 transition-all duration-200"
                  style={{
                    flex: 1,
                    height: '72px',
                    borderRadius: '14px',
                    backgroundColor: isRaised ? '#ffffff' : 'transparent',
                    boxShadow: isRaised
                      ? '0 8px 24px rgba(120, 80, 70, .14)'
                      : 'none',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Users
                      size={16}
                      strokeWidth={1.6}
                      style={{ color: '#1d1a1c' }}
                    />
                    <span
                      className="font-urbanist font-medium leading-none whitespace-nowrap"
                      style={{ fontSize: '20px', color: '#1d1a1c' }}
                    >
                      Гости
                    </span>
                  </div>
                  <span
                    className="font-urbanist font-normal mt-1 pl-6 truncate"
                    style={{
                      fontSize: '13px',
                      color: hasInteractedGuests ? '#5c5156' : '#8a7f83',
                    }}
                  >
                    {visitorsSubLabel}
                  </span>
                </button>
              );
            })()}
          </div>

          <button
            type="button"
            data-clickable="true"
            aria-label="Смотреть комплексы"
            onClick={() => scrollToRef(complexesSectionRef)}
            className="hero-search-send flex items-center justify-center border-0 ml-3 mr-1.5 shrink-0 transition-transform duration-200 hover:scale-110 hover:-rotate-8"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '11px',
              backgroundColor: '#1d1a1c',
              color: '#ffffff',
            }}
          >
            <Send size={17} strokeWidth={1.8} />
          </button>

          {/* CALENDAR POPOVER */}
          {openPopover === 'calendar' && (
            <div
              className="popover-animate absolute bg-white p-5"
              style={{
                top: 'calc(100% + 12px)',
                left: 'clamp(12px, 28%, 310px)',
                borderRadius: '18px',
                boxShadow: '0 24px 64px rgba(90, 45, 38, .22)',
                zIndex: 60,
                width: '286px',
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <button
                  type="button"
                  data-clickable="true"
                  onClick={() => {
                    if (calMonth === 0) {
                      setCalMonth(11);
                      setCalYear((y) => y - 1);
                    } else {
                      setCalMonth((m) => m - 1);
                    }
                  }}
                  className="w-7 h-7 rounded-full flex items-center justify-center bg-transparent border border-black/10 hover:bg-black/5 transition-colors"
                >
                  <ChevronLeft size={15} />
                </button>
                <span
                  className="font-urbanist font-semibold"
                  style={{ fontSize: '15px', color: '#1d1a1c' }}
                >
                  {MONTHS_RU[calMonth]} {calYear}
                </span>
                <button
                  type="button"
                  data-clickable="true"
                  onClick={() => {
                    if (calMonth === 11) {
                      setCalMonth(0);
                      setCalYear((y) => y + 1);
                    } else {
                      setCalMonth((m) => m + 1);
                    }
                  }}
                  className="w-7 h-7 rounded-full flex items-center justify-center bg-transparent border border-black/10 hover:bg-black/5 transition-colors"
                >
                  <ChevronRight size={15} />
                </button>
              </div>

              <div
                className="grid mb-1 text-center font-urbanist font-medium"
                style={{
                  gridTemplateColumns: 'repeat(7, 34px)',
                  fontSize: '11.5px',
                  color: '#8a7f83',
                }}
              >
                <span>Пн</span>
                <span>Вт</span>
                <span>Ср</span>
                <span>Чт</span>
                <span>Пт</span>
                <span>Сб</span>
                <span>Вс</span>
              </div>

              <div
                className="grid gap-y-1"
                style={{
                  gridTemplateColumns: 'repeat(7, 34px)',
                }}
              >
                {calendarDays.map((day, idx) => {
                  if (!day) {
                    return <div key={`empty-${idx}`} className="w-[34px] h-[34px]" />;
                  }
                  const isStart = isSameDay(day, checkInDate);
                  const isEnd = isSameDay(day, checkOutDate);
                  const isBetween =
                    checkInDate &&
                    checkOutDate &&
                    day.getTime() > checkInDate.getTime() &&
                    day.getTime() < checkOutDate.getTime();
                  const isDisabled =
                    Boolean(checkInDate && !checkOutDate) &&
                    day.getTime() < (checkInDate?.getTime() ?? 0);

                  return (
                    <button
                      key={day.toISOString()}
                      type="button"
                      data-clickable={!isDisabled ? 'true' : undefined}
                      disabled={isDisabled}
                      onClick={() => handleDateClick(day)}
                      className="font-urbanist font-medium flex items-center justify-center border-0 p-0 transition-colors tabular-nums"
                      style={{
                        width: '34px',
                        height: '34px',
                        fontSize: '13px',
                        borderRadius:
                          isStart || isEnd
                            ? '9px'
                            : isBetween
                            ? '0px'
                            : '9px',
                        backgroundColor:
                          isStart || isEnd
                            ? '#1d1a1c'
                            : isBetween
                            ? '#f7d9c6'
                            : 'transparent',
                        color:
                          isStart || isEnd
                            ? '#ffffff'
                            : isDisabled
                            ? '#ccc5c8'
                            : '#1d1a1c',
                      }}
                    >
                      {day.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* VISITORS POPOVER */}
          {openPopover === 'visitors' && (
            <div
              className="popover-animate absolute bg-white p-5"
              style={{
                top: 'calc(100% + 12px)',
                right: '16px',
                borderRadius: '18px',
                boxShadow: '0 24px 64px rgba(90, 45, 38, .22)',
                zIndex: 60,
                width: '260px',
              }}
            >
              <div className="flex items-center justify-between py-2">
                <div>
                  <div
                    className="font-urbanist font-semibold"
                    style={{ fontSize: '15px', color: '#1d1a1c' }}
                  >
                    Взрослые
                  </div>
                  <div
                    className="font-urbanist"
                    style={{ fontSize: '12px', color: '#8a7f83' }}
                  >
                    От 13 лет
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    data-clickable="true"
                    onClick={() => {
                      setHasInteractedGuests(true);
                      setAdults((a) => Math.max(1, a - 1));
                    }}
                    className="w-7 h-7 rounded-full border border-black/20 flex items-center justify-center bg-transparent hover:bg-black/5"
                  >
                    <Minus size={13} />
                  </button>
                  <span
                    className="font-urbanist font-semibold w-4 text-center tabular-nums"
                    style={{ fontSize: '14.5px' }}
                  >
                    {adults}
                  </span>
                  <button
                    type="button"
                    data-clickable="true"
                    onClick={() => {
                      setHasInteractedGuests(true);
                      setAdults((a) => Math.min(12, a + 1));
                    }}
                    className="w-7 h-7 rounded-full border border-black/20 flex items-center justify-center bg-transparent hover:bg-black/5"
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>

              <div className="h-[1px] bg-black/8 my-2" />

              <div className="flex items-center justify-between py-2">
                <div>
                  <div
                    className="font-urbanist font-semibold"
                    style={{ fontSize: '15px', color: '#1d1a1c' }}
                  >
                    Дети
                  </div>
                  <div
                    className="font-urbanist"
                    style={{ fontSize: '12px', color: '#8a7f83' }}
                  >
                    От 2 до 12 лет
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    data-clickable="true"
                    onClick={() => {
                      setHasInteractedGuests(true);
                      setChildrenCount((c) => Math.max(0, c - 1));
                    }}
                    className="w-7 h-7 rounded-full border border-black/20 flex items-center justify-center bg-transparent hover:bg-black/5"
                  >
                    <Minus size={13} />
                  </button>
                  <span
                    className="font-urbanist font-semibold w-4 text-center tabular-nums"
                    style={{ fontSize: '14.5px' }}
                  >
                    {childrenCount}
                  </span>
                  <button
                    type="button"
                    data-clickable="true"
                    onClick={() => {
                      setHasInteractedGuests(true);
                      setChildrenCount((c) => Math.min(8, c + 1));
                    }}
                    className="w-7 h-7 rounded-full border border-black/20 flex items-center justify-center bg-transparent hover:bg-black/5"
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: О ПРОЕКТЕ (#about) */}
      <section
        id="about"
        ref={aboutSectionRef}
        className="relative z-20 py-20"
        style={{
          paddingLeft: 'clamp(20px, 9.5vw, 170px)',
          paddingRight: 'clamp(20px, 9.5vw, 170px)',
        }}
      >
        {/* Welcome editorial lead */}
        <div
          className="pb-14 mb-14"
          style={{ borderBottom: '1px solid rgba(29, 26, 28, .1)' }}
        >
          <p
            className="font-urbanist font-medium tracking-wide m-0 mb-4"
            style={{ fontSize: '13.5px', color: '#8a7f83' }}
          >
            О проекте · Великие горы Кавказа
          </p>
          <h2
            className="font-serif-gilda font-normal m-0 leading-tight max-w-4xl"
            style={{
              fontSize: 'clamp(28px, 3.1vw, 46px)',
              color: '#1d1a1c',
              textWrap: 'balance',
            }}
          >
            Здравствуйте! Рады приветствовать вас в мире проекта «SKY RIFT
            Complex» — инновационного концепта жилых юнитов, где роскошь
            встречает функциональность.
          </h2>
          <p
            className="font-urbanist m-0 mt-5 max-w-2xl leading-relaxed"
            style={{ fontSize: '17px', color: '#5c5156' }}
          >
            Sky Rift — комплекс апартаментов с панорамным видом из окна на
            Великие горы Кавказа. Здесь высота становится привилегией, а каждый
            взгляд — на горные вершины, облака и бесконечный горизонт — частью
            исключительного опыта.
          </p>
        </div>

        {/* 2-column architectural spotlight */}
        <div
          className="detail-columns grid items-stretch"
          style={{
            gridTemplateColumns: '1.1fr 1fr',
            gap: 'clamp(28px, 4.5vw, 64px)',
          }}
        >
          <div
            className="relative overflow-hidden min-h-[380px]"
            style={{
              borderRadius: '16px',
              boxShadow: '0 20px 50px rgba(100, 55, 45, .15)',
            }}
          >
            <img
              src="./assets/aistudio/IMG_9022.jpeg_d6a98d25_2K_f033e61c.jpg"
              alt="Панорамный вид SKY RIFT COMPLEX на горы Кавказа"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover block"
            />
          </div>

          <div className="flex flex-col justify-between py-2">
            <div>
              <h3
                className="font-serif-gilda font-normal m-0 mb-5 leading-tight"
                style={{
                  fontSize: 'clamp(26px, 2.5vw, 38px)',
                  color: '#1d1a1c',
                }}
              >
                SKY RIFT COMPLEX
              </h3>
              <p
                className="font-urbanist m-0 mb-4 leading-relaxed"
                style={{ fontSize: '15.5px', color: '#5c5156' }}
              >
                Возвышаясь над окружающим ландшафтом, SKY RIFT COMPLEX открывает
                своим гостям редкую привилегию — быть наедине с величием
                Кавказа.
              </p>
              <p
                className="font-urbanist m-0 mb-6 leading-relaxed"
                style={{ fontSize: '15.5px', color: '#5c5156' }}
              >
                Панорамные виды на горные вершины становятся неотъемлемой частью
                пребывания, превращая каждый рассвет и каждый закат в
                неповторимое зрелище. Здесь архитектура растворяется в природе,
                а роскошь ощущается не в деталях, а в самом пространстве, тишине
                и масштабе открывающегося горизонта.
              </p>
              <p
                className="font-serif-gilda m-0 leading-snug"
                style={{ fontSize: '21px', color: '#1d1a1c' }}
              >
                SKY RIFT COMPLEX — место, где Кавказ становится частью вашего
                пространства.
              </p>
            </div>

            {/* Unified concept summary */}
            <div
              className="mt-8 pt-6"
              style={{ borderTop: '1px solid rgba(29, 26, 28, .12)' }}
            >
              <div className="flex items-center gap-2 mb-2 text-[#1d1a1c] font-urbanist font-semibold text-[15px]">
                <Building2 size={17} strokeWidth={1.6} />
                <span>
                  Комплекс апартаментов и комплекс таунхаусов с единой
                  инфраструктурой
                </span>
              </div>
              <p
                className="font-urbanist m-0 leading-relaxed"
                style={{ fontSize: '14.5px', color: '#5c5156' }}
              >
                Наш уникальный комплекс предоставляет не просто жильё, а
                истинный образ жизни. Помимо апартаментов и таунхаусов, проект
                включает большую зону для активностей и развитую внутреннюю
                инфраструктуру, адаптированную для комфортного времяпровождения
                на территории комплекса.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 1 КОМПЛЕКС И 2 КОМПЛЕКС — АПАРТАМЕНТЫ, ТАУНХАУСЫ И ПЛАНИРОВКИ */}
      <section
        id="complexes"
        ref={complexesSectionRef}
        className="relative z-20 py-20"
        style={{
          paddingLeft: 'clamp(20px, 9.5vw, 170px)',
          paddingRight: 'clamp(20px, 9.5vw, 170px)',
        }}
      >
        {/* Header + Interactive Switcher */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <p
              className="font-urbanist font-medium m-0 mb-2"
              style={{ fontSize: '13.5px', color: '#8a7f83' }}
            >
              Архитектура и планировочные решения
            </p>
            <h2
              className="font-serif-gilda font-normal m-0 leading-tight"
              style={{
                fontSize: 'clamp(28px, 2.8vw, 42px)',
                color: '#1d1a1c',
              }}
            >
              {activeComplexTab === 1
                ? '1 комплекс — апартаменты и планировка'
                : '2 комплекс — таунхаусы и планировка'}
            </h2>
          </div>

          <div
            className="flex items-center gap-1.5 p-1.5"
            style={{
              backgroundColor: 'rgba(255, 255, 255, .65)',
              borderRadius: '14px',
              border: '1px solid rgba(29, 26, 28, .08)',
            }}
          >
            <button
              type="button"
              data-clickable="true"
              onClick={() => setActiveComplexTab(1)}
              className="font-urbanist font-medium px-4 py-2 border-0 transition-all duration-200 whitespace-nowrap shrink-0"
              style={{
                borderRadius: '10px',
                fontSize: '13.5px',
                backgroundColor:
                  activeComplexTab === 1 ? '#1d1a1c' : 'transparent',
                color: activeComplexTab === 1 ? '#ffffff' : '#5c5156',
              }}
            >
              1 комплекс · Апартаменты
            </button>
            <button
              type="button"
              data-clickable="true"
              onClick={() => setActiveComplexTab(2)}
              className="font-urbanist font-medium px-4 py-2 border-0 transition-all duration-200 whitespace-nowrap shrink-0"
              style={{
                borderRadius: '10px',
                fontSize: '13.5px',
                backgroundColor:
                  activeComplexTab === 2 ? '#1d1a1c' : 'transparent',
                color: activeComplexTab === 2 ? '#ffffff' : '#5c5156',
              }}
            >
              2 комплекс · Таунхаусы
            </button>
          </div>
        </div>

        {/* Complex 1 Content */}
        {activeComplexTab === 1 ? (
          <div className="space-y-10">
            {/* Key metrics strip */}
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6"
              style={{
                borderTop: '1px solid rgba(29, 26, 28, .1)',
                borderBottom: '1px solid rgba(29, 26, 28, .1)',
              }}
            >
              <div>
                <div className="font-serif-gilda text-[32px] text-[#1d1a1c] tabular-nums leading-none">
                  12 соток
                </div>
                <div className="font-urbanist text-[13px] text-[#8a7f83] mt-1.5">
                  Площадь первого участка
                </div>
              </div>
              <div>
                <div className="font-serif-gilda text-[32px] text-[#1d1a1c] tabular-nums leading-none">
                  28 юнитов
                </div>
                <div className="font-urbanist text-[13px] text-[#8a7f83] mt-1.5">
                  Апартаменты премиум-класса
                </div>
              </div>
              <div>
                <div className="font-serif-gilda text-[32px] text-[#1d1a1c] tabular-nums leading-none">
                  3 500 м²
                </div>
                <div className="font-urbanist text-[13px] text-[#8a7f83] mt-1.5">
                  Общая площадь комплекса
                </div>
              </div>
              <div>
                <div className="font-serif-gilda text-[32px] text-[#1d1a1c] tabular-nums leading-none">
                  38 м²
                </div>
                <div className="font-urbanist text-[13px] text-[#8a7f83] mt-1.5">
                  Площадь каждого апартамента
                </div>
              </div>
            </div>

            <div
              className="detail-columns grid items-start"
              style={{
                gridTemplateColumns: '1.15fr 1fr',
                gap: 'clamp(28px, 4vw, 56px)',
              }}
            >
              {/* 4 Floor Plan cards */}
              <div className="grid grid-cols-2 gap-4">
                {COMPLEX_1_PLANS.map((plan, idx) => (
                  <button
                    key={plan.label}
                    type="button"
                    data-clickable="true"
                    onClick={() =>
                      setLightboxImage({
                        src: plan.img,
                        label: `1 комплекс — ${plan.label}`,
                        isPlan: true,
                      })
                    }
                    className="group text-left bg-white p-3 border-0 transition-transform duration-300 hover:-translate-y-1.5"
                    style={{
                      borderRadius: '12px',
                      boxShadow: '0 10px 28px rgba(100, 55, 45, .1)',
                    }}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-white">
                      <img
                        src={plan.img}
                        alt={plan.label}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain block transition-transform duration-500 group-hover:scale-104"
                      />
                    </div>
                    <div className="flex items-center justify-between mt-3 px-1">
                      <span className="font-urbanist font-semibold text-[13.5px] text-[#1d1a1c]">
                        {plan.label}
                      </span>
                      <span className="font-urbanist text-[12px] text-[#8a7f83]">
                        0{idx + 1}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Description + Turnkey note + CTA */}
              <div className="flex flex-col justify-between">
                <div>
                  <h3
                    className="font-serif-gilda font-normal m-0 mb-4 leading-snug"
                    style={{ fontSize: '26px', color: '#1d1a1c' }}
                  >
                    Двадцать восемь апартаментов площадью 38 м²
                  </h3>
                  <p
                    className="font-urbanist m-0 mb-4 leading-relaxed"
                    style={{ fontSize: '15.5px', color: '#5c5156' }}
                  >
                    Первый участок общей площадью 12 соток предназначен для
                    великолепного комплекса на 28 апартаментов общей площадью
                    3 500 м². Площадь юнита составляет 38 м².
                  </p>
                  <p
                    className="font-urbanist m-0 mb-6 leading-relaxed"
                    style={{ fontSize: '15.5px', color: '#5c5156' }}
                  >
                    С каждым инвестором заключается договор аренды владения
                    определённым юнитом, который он может использовать по своему
                    желанию: жить самому, сдавать в аренду через управляющую
                    компанию или продать договор на прилегающую территорию,
                    которой может пользоваться.
                  </p>

                  <div
                    className="p-5 mb-6"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, .72)',
                      borderRadius: '14px',
                      border: '1px solid rgba(29, 26, 28, .08)',
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <Sparkles
                        size={18}
                        strokeWidth={1.6}
                        className="shrink-0 mt-0.5 text-[#f39419]"
                      />
                      <p
                        className="font-urbanist m-0 leading-relaxed"
                        style={{ fontSize: '14px', color: '#1d1a1c' }}
                      >
                        Все юниты продаются с готовой отделкой, полной
                        меблировкой и освещением. Во всех санузлах установлена
                        сантехника.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    data-clickable="true"
                    onClick={(e) => handleCardClick(STAYS[0], e)}
                    className="font-urbanist font-semibold text-white border-0 px-6 py-3 transition-transform duration-200 hover:scale-103 whitespace-nowrap"
                    style={{
                      borderRadius: '999px',
                      backgroundColor: '#1d1a1c',
                      fontSize: '14px',
                    }}
                  >
                    Открыть галерею 1 комплекса
                  </button>
                  <button
                    type="button"
                    data-clickable="true"
                    onClick={() => {
                      setLeadInterest('1 комплекс (38 м²)');
                      scrollToRef(contactSectionRef);
                    }}
                    className="font-urbanist font-medium px-6 py-3 bg-transparent text-[#1d1a1c] hover:bg-[#1d1a1c] hover:text-white transition-colors whitespace-nowrap"
                    style={{
                      borderRadius: '999px',
                      border: '1.3px solid #1d1a1c',
                      fontSize: '14px',
                    }}
                  >
                    Запросить условия
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Complex 2 Content */
          <div className="space-y-10">
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6"
              style={{
                borderTop: '1px solid rgba(29, 26, 28, .1)',
                borderBottom: '1px solid rgba(29, 26, 28, .1)',
              }}
            >
              <div>
                <div className="font-serif-gilda text-[32px] text-[#1d1a1c] tabular-nums leading-none">
                  10 соток
                </div>
                <div className="font-urbanist text-[13px] text-[#8a7f83] mt-1.5">
                  Площадь второго участка
                </div>
              </div>
              <div>
                <div className="font-serif-gilda text-[32px] text-[#1d1a1c] tabular-nums leading-none">
                  8 × 72 м²
                </div>
                <div className="font-urbanist text-[13px] text-[#8a7f83] mt-1.5">
                  Двухэтажные таунхаусы
                </div>
              </div>
              <div>
                <div className="font-serif-gilda text-[32px] text-[#1d1a1c] tabular-nums leading-none">
                  5 × 108 м²
                </div>
                <div className="font-urbanist text-[13px] text-[#8a7f83] mt-1.5">
                  Трёхэтажные таунхаусы
                </div>
              </div>
              <div>
                <div className="font-serif-gilda text-[32px] text-[#1d1a1c] tabular-nums leading-none">
                  + 8 м²
                </div>
                <div className="font-urbanist text-[13px] text-[#8a7f83] mt-1.5">
                  Терраса у каждого таунхауса
                </div>
              </div>
            </div>

            <div
              className="detail-columns grid items-start"
              style={{
                gridTemplateColumns: '1.15fr 1fr',
                gap: 'clamp(28px, 4vw, 56px)',
              }}
            >
              {/* Visual showcase of 2-story townhouse + interior */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  data-clickable="true"
                  onClick={() =>
                    setLightboxImage({
                      src: './assets/aistudio/plan1.jpg_1c1f2ca0.webp',
                      label: '2-этажный таунхаус — Планировка. Первый этаж',
                      isPlan: true,
                    })
                  }
                  className="group col-span-2 text-left bg-white p-4 border-0 transition-transform duration-300 hover:-translate-y-1.5"
                  style={{
                    borderRadius: '14px',
                    boxShadow: '0 10px 28px rgba(100, 55, 45, .1)',
                  }}
                >
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-lg bg-white">
                    <img
                      src="./assets/aistudio/plan1.jpg_1c1f2ca0.webp"
                      alt="2-этажный таунхаус — Планировка. Первый этаж"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain block transition-transform duration-500 group-hover:scale-104"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-3 px-1">
                    <span className="font-urbanist font-semibold text-[14.5px] text-[#1d1a1c]">
                      2-этажный таунхаус · Планировка. Первый этаж
                    </span>
                    <span className="font-urbanist text-[12px] text-[#8a7f83]">
                      Увеличить
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  data-clickable="true"
                  onClick={() =>
                    setLightboxImage({
                      src: './assets/aistudio/IMG_9021_310b4e91.JPG',
                      label: '2 комплекс — Таунхаусы SKY RIFT',
                    })
                  }
                  className="overflow-hidden border-0 p-0 bg-white aspect-[4/3] transition-transform duration-300 hover:-translate-y-1.5"
                  style={{
                    borderRadius: '12px',
                    boxShadow: '0 10px 28px rgba(100, 55, 45, .1)',
                  }}
                >
                  <img
                    src="./assets/aistudio/IMG_9021_310b4e91.JPG"
                    alt="Экстерьер таунхаусов"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                </button>

                <button
                  type="button"
                  data-clickable="true"
                  onClick={() =>
                    setLightboxImage({
                      src: './assets/aistudio/7-3_2419c7c0.jpg',
                      label: 'Интерьер таунхауса SKY RIFT',
                    })
                  }
                  className="overflow-hidden border-0 p-0 bg-white aspect-[4/3] transition-transform duration-300 hover:-translate-y-1.5"
                  style={{
                    borderRadius: '12px',
                    boxShadow: '0 10px 28px rgba(100, 55, 45, .1)',
                  }}
                >
                  <img
                    src="./assets/aistudio/7-3_2419c7c0.jpg"
                    alt="Интерьер таунхауса"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                </button>
              </div>

              {/* Complex 2 Description */}
              <div className="flex flex-col justify-between">
                <div>
                  <h3
                    className="font-serif-gilda font-normal m-0 mb-4 leading-snug"
                    style={{ fontSize: '26px', color: '#1d1a1c' }}
                  >
                    Тринадцать таунхаусов с террасой 8 м²
                  </h3>
                  <p
                    className="font-urbanist m-0 mb-4 leading-relaxed"
                    style={{ fontSize: '15.5px', color: '#5c5156' }}
                  >
                    Восемь 2-этажных таунхаусов площадью 72 м² и пять 3-этажных
                    таунхаусов площадью 108 м². У всех таунхаусов дополнительно
                    предусмотрена терраса площадью 8 м².
                  </p>
                  <p
                    className="font-urbanist m-0 mb-4 leading-relaxed"
                    style={{ fontSize: '15.5px', color: '#5c5156' }}
                  >
                    Соседний второй участок площадью 10 соток представляет собой
                    уникальный проект из 13 таунхаусов. Жители второго комплекса
                    имеют привилегию пользоваться всеми удобствами первого
                    комплекса.
                  </p>
                  <p
                    className="font-urbanist m-0 mb-6 leading-relaxed"
                    style={{ fontSize: '15.5px', color: '#5c5156' }}
                  >
                    С каждым инвестором заключается договор аренды на земельный
                    участок, на котором будет располагаться таунхаус.
                  </p>

                  <div
                    className="p-5 mb-6"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, .72)',
                      borderRadius: '14px',
                      border: '1px solid rgba(29, 26, 28, .08)',
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <Sparkles
                        size={18}
                        strokeWidth={1.6}
                        className="shrink-0 mt-0.5 text-[#f39419]"
                      />
                      <p
                        className="font-urbanist m-0 leading-relaxed"
                        style={{ fontSize: '14px', color: '#1d1a1c' }}
                      >
                        Все юниты продаются с готовой отделкой, полной
                        меблировкой и освещением. Во всех санузлах установлена
                        сантехника.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    data-clickable="true"
                    onClick={(e) => handleCardClick(STAYS[1], e)}
                    className="font-urbanist font-semibold text-white border-0 px-6 py-3 transition-transform duration-200 hover:scale-103 whitespace-nowrap"
                    style={{
                      borderRadius: '999px',
                      backgroundColor: '#1d1a1c',
                      fontSize: '14px',
                    }}
                  >
                    Открыть галерею 2 комплекса
                  </button>
                  <button
                    type="button"
                    data-clickable="true"
                    onClick={() => {
                      setLeadInterest('2 комплекс (таунхаусы)');
                      scrollToRef(contactSectionRef);
                    }}
                    className="font-urbanist font-medium px-6 py-3 bg-transparent text-[#1d1a1c] hover:bg-[#1d1a1c] hover:text-white transition-colors whitespace-nowrap"
                    style={{
                      borderRadius: '999px',
                      border: '1.3px solid #1d1a1c',
                      fontSize: '14px',
                    }}
                  >
                    Запросить условия
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 4: ИНФРАСТРУКТУРА ПРОЕКТА (#infrastructure) */}
      <section
        id="infrastructure"
        ref={infraSectionRef}
        className="relative z-20 py-20"
        style={{
          paddingLeft: 'clamp(20px, 9.5vw, 170px)',
          paddingRight: 'clamp(20px, 9.5vw, 170px)',
        }}
      >
        <div
          className="pt-16"
          style={{ borderTop: '1px solid rgba(29, 26, 28, .1)' }}
        >
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <p
                className="font-urbanist font-medium m-0 mb-2"
                style={{ fontSize: '13.5px', color: '#8a7f83' }}
              >
                Единая среда для жизни и отдыха
              </p>
              <h2
                className="font-serif-gilda font-normal m-0 leading-tight"
                style={{
                  fontSize: 'clamp(28px, 2.8vw, 42px)',
                  color: '#1d1a1c',
                }}
              >
                Инфраструктура проекта
              </h2>
              <p
                className="font-urbanist m-0 mt-3 max-w-2xl"
                style={{ fontSize: '16px', color: '#5c5156' }}
              >
                Более 2 000 м² оборудованного и функционального общественного
                пространства
              </p>
            </div>

            {/* Ground Floor / Mezzanine floor plan toggle */}
            <div
              className="flex items-center gap-1.5 p-1.5"
              style={{
                backgroundColor: 'rgba(255, 255, 255, .65)',
                borderRadius: '14px',
                border: '1px solid rgba(29, 26, 28, .08)',
              }}
            >
              <button
                type="button"
                data-clickable="true"
                onClick={() => setActiveInfraFloor('ground')}
                className="font-urbanist font-medium px-4 py-2 border-0 transition-all duration-200 whitespace-nowrap shrink-0"
                style={{
                  borderRadius: '10px',
                  fontSize: '13.5px',
                  backgroundColor:
                    activeInfraFloor === 'ground' ? '#1d1a1c' : 'transparent',
                  color: activeInfraFloor === 'ground' ? '#ffffff' : '#5c5156',
                }}
              >
                Ground Floor
              </button>
              <button
                type="button"
                data-clickable="true"
                onClick={() => setActiveInfraFloor('mezzanine')}
                className="font-urbanist font-medium px-4 py-2 border-0 transition-all duration-200 whitespace-nowrap shrink-0"
                style={{
                  borderRadius: '10px',
                  fontSize: '13.5px',
                  backgroundColor:
                    activeInfraFloor === 'mezzanine'
                      ? '#1d1a1c'
                      : 'transparent',
                  color:
                    activeInfraFloor === 'mezzanine' ? '#ffffff' : '#5c5156',
                }}
              >
                Mezzanine
              </button>
            </div>
          </div>

          {/* 7 Infrastructure Space Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {INFRASTRUCTURE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white/75 p-6 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    borderRadius: '16px',
                    border: '1px solid rgba(29, 26, 28, .07)',
                  }}
                >
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <span
                      className="font-serif-gilda tabular-nums leading-none"
                      style={{ fontSize: '34px', color: '#1d1a1c' }}
                    >
                      {item.area}
                    </span>
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: 'rgba(247, 217, 198, .55)' }}
                    >
                      <Icon size={17} strokeWidth={1.6} color="#1d1a1c" />
                    </span>
                  </div>
                  <div>
                    <h3
                      className="font-urbanist font-semibold m-0 mb-1.5"
                      style={{ fontSize: '15.5px', color: '#1d1a1c' }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="font-urbanist m-0 leading-relaxed"
                      style={{ fontSize: '13.5px', color: '#5c5156' }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* 8th tile: Active Floor Plan Preview (Ground Floor / Mezzanine) */}
            <button
              type="button"
              data-clickable="true"
              onClick={() =>
                setLightboxImage({
                  src:
                    activeInfraFloor === 'ground'
                      ? './assets/aistudio/floor-2.jpg_b1a8f2da.webp'
                      : './assets/aistudio/floor-4.jpg_ee8430f6.webp',
                  label:
                    activeInfraFloor === 'ground'
                      ? 'Инфраструктура — Ground Floor'
                      : 'Инфраструктура — Mezzanine',
                  isPlan: true,
                })
              }
              className="group text-left bg-white p-4 border-0 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              style={{
                borderRadius: '16px',
                border: '1px solid rgba(29, 26, 28, .07)',
              }}
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-white">
                <img
                  src={
                    activeInfraFloor === 'ground'
                      ? './assets/aistudio/floor-2.jpg_b1a8f2da.webp'
                      : './assets/aistudio/floor-4.jpg_ee8430f6.webp'
                  }
                  alt={
                    activeInfraFloor === 'ground' ? 'Ground Floor' : 'Mezzanine'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain block transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between mt-3 px-1">
                <span className="font-urbanist font-semibold text-[14px] text-[#1d1a1c]">
                  План ·{' '}
                  {activeInfraFloor === 'ground' ? 'Ground Floor' : 'Mezzanine'}
                </span>
                <ArrowUpRight size={16} color="#1d1a1c" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: КОНТАКТЫ И ЗАЯВКА + FOOTER (#contact) */}
      <footer
        id="contact"
        ref={contactSectionRef}
        className="relative z-20 pt-16 pb-20"
        style={{
          paddingLeft: 'clamp(20px, 9.5vw, 170px)',
          paddingRight: 'clamp(20px, 9.5vw, 170px)',
        }}
      >
        <div
          className="bg-white/85 p-8 md:p-12"
          style={{
            borderRadius: '24px',
            boxShadow: '0 20px 60px rgba(110, 60, 50, .12)',
            border: '1px solid rgba(29, 26, 28, .06)',
          }}
        >
          <div
            className="detail-columns grid items-center"
            style={{
              gridTemplateColumns: '1fr 1.1fr',
              gap: 'clamp(28px, 4vw, 60px)',
            }}
          >
            <div>
              <p
                className="font-urbanist font-medium m-0 mb-2"
                style={{ fontSize: '13px', color: '#8a7f83' }}
              >
                Персональная консультация
              </p>
              <h2
                className="font-serif-gilda font-normal m-0 mb-4 leading-tight"
                style={{
                  fontSize: 'clamp(26px, 2.5vw, 36px)',
                  color: '#1d1a1c',
                }}
              >
                Получить презентацию и расчёт доходности
              </h2>
              <p
                className="font-urbanist m-0 leading-relaxed"
                style={{ fontSize: '15px', color: '#5c5156' }}
              >
                Оставьте контакты — мы направим подробные планировки 1 и 2
                комплекса, условия договора аренды владения юнитом и расчёт
                доходности через управляющую компанию.
              </p>
            </div>

            {leadSubmitted ? (
              <div
                className="p-7 text-center"
                style={{
                  backgroundColor: '#fdf0e7',
                  borderRadius: '18px',
                }}
              >
                <div className="w-11 h-11 rounded-full bg-[#1f9d55] text-white flex items-center justify-center mx-auto mb-3">
                  <Check size={20} />
                </div>
                <h3 className="font-serif-gilda text-[24px] m-0 mb-2 text-[#1d1a1c]">
                  Заявка отправлена
                </h3>
                <p className="font-urbanist text-[14.5px] text-[#5c5156] m-0 mb-4">
                  Спасибо, {leadName}. Мы свяжемся с вами по {leadContact} и
                  отправим материалы по направлению «{leadInterest}».
                </p>
                <button
                  type="button"
                  data-clickable="true"
                  onClick={() => {
                    setLeadSubmitted(false);
                    setLeadName('');
                    setLeadContact('');
                  }}
                  className="font-urbanist font-medium text-[13.5px] bg-transparent border border-[#1d1a1c] px-5 py-2 rounded-full hover:bg-[#1d1a1c] hover:text-white transition-colors"
                >
                  Отправить ещё одну заявку
                </button>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    className="font-urbanist w-full px-4 py-3.5 bg-[#fdf7f2] border border-black/10 outline-none focus:border-[#1d1a1c] transition-colors"
                    style={{ borderRadius: '12px', fontSize: '14.5px' }}
                  />
                  <input
                    type="text"
                    placeholder="Телефон или Email"
                    value={leadContact}
                    onChange={(e) => setLeadContact(e.target.value)}
                    className="font-urbanist w-full px-4 py-3.5 bg-[#fdf7f2] border border-black/10 outline-none focus:border-[#1d1a1c] transition-colors"
                    style={{ borderRadius: '12px', fontSize: '14.5px' }}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      '1 комплекс (38 м²)',
                      '2 комплекс (таунхаусы)',
                      'Инвестиции',
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      data-clickable="true"
                      onClick={() => setLeadInterest(opt)}
                      className="font-urbanist font-medium px-3.5 py-2 border transition-colors whitespace-nowrap"
                      style={{
                        borderRadius: '10px',
                        fontSize: '13px',
                        borderColor:
                          leadInterest === opt
                            ? '#1d1a1c'
                            : 'rgba(29, 26, 28, .14)',
                        backgroundColor:
                          leadInterest === opt ? '#1d1a1c' : 'transparent',
                        color: leadInterest === opt ? '#ffffff' : '#5c5156',
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {leadError && (
                  <p className="font-urbanist text-[13px] text-[#c53030] m-0">
                    {leadError}
                  </p>
                )}

                <button
                  type="submit"
                  data-clickable="true"
                  className="font-urbanist font-semibold text-white border-0 px-7 py-3.5 transition-transform duration-200 hover:scale-102 w-full sm:w-auto"
                  style={{
                    borderRadius: '999px',
                    backgroundColor: '#f39419',
                    fontSize: '14.5px',
                    boxShadow: '0 8px 22px rgba(243, 148, 25, .3)',
                  }}
                >
                  Получить презентацию
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Quiet bottom line */}
        <div
          className="mt-12 pt-6 flex flex-wrap items-center justify-between gap-4 font-urbanist"
          style={{
            borderTop: '1px solid rgba(29, 26, 28, .1)',
            fontSize: '13.5px',
            color: '#5c5156',
          }}
        >
          <span className="font-medium text-[#1d1a1c]">SKY RIFT COMPLEX</span>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              data-clickable="true"
              onClick={() => scrollToRef(aboutSectionRef)}
              className="bg-transparent border-0 p-0 text-current hover:text-[#1d1a1c]"
            >
              О проекте
            </button>
            <button
              type="button"
              data-clickable="true"
              onClick={() => scrollToRef(complexesSectionRef)}
              className="bg-transparent border-0 p-0 text-current hover:text-[#1d1a1c]"
            >
              1 и 2 комплексы
            </button>
            <button
              type="button"
              data-clickable="true"
              onClick={() => scrollToRef(infraSectionRef)}
              className="bg-transparent border-0 p-0 text-current hover:text-[#1d1a1c]"
            >
              Инфраструктура
            </button>
          </div>
          <span style={{ color: '#8a7f83' }}>© 2026 SKY RIFT COMPLEX</span>
        </div>
      </footer>

      {/* SHARED-ELEMENT FLOATING PHOTO FLIGHT */}
      {flightState && flightState.active && (
        <div
          className="fixed pointer-events-none overflow-hidden"
          style={{
            zIndex: 80,
            top: `${
              flightState.fromRect.top +
              (flightState.toRect.top - flightState.fromRect.top) *
                flightState.progress
            }px`,
            left: `${
              flightState.fromRect.left +
              (flightState.toRect.left - flightState.fromRect.left) *
                flightState.progress
            }px`,
            width: `${
              flightState.fromRect.width +
              (flightState.toRect.width - flightState.fromRect.width) *
                flightState.progress
            }px`,
            height: `${
              flightState.fromRect.height +
              (flightState.toRect.height - flightState.fromRect.height) *
                flightState.progress
            }px`,
            borderRadius: `${12 - 2 * flightState.progress}px`,
            boxShadow: '0 24px 60px rgba(70, 35, 30, .25)',
          }}
        >
          <img
            src={flightState.photo}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover block"
          />
        </div>
      )}

      {/* DETAIL PAGE OVERLAY */}
      {selectedStay && (
        <div
          ref={detailScrollRef}
          className="fixed inset-0 z-40 overflow-y-auto overflow-x-hidden bg-white"
          style={{
            opacity: detailVisible ? 1 : 0,
            pointerEvents: detailVisible ? 'auto' : 'none',
            transition: 'opacity .55s var(--out)',
          }}
        >
          {/* Peach band 290 px tall at the top, white below */}
          <div
            className="absolute top-0 left-0 right-0 pointer-events-none"
            style={{
              height: '290px',
              backgroundColor: '#f7d9c6',
            }}
          />

          <div
            className="relative z-10 pb-24"
            style={{
              paddingTop: '104px',
              paddingLeft: 'clamp(20px, 9.5vw, 170px)',
              paddingRight: 'clamp(20px, 9.5vw, 170px)',
            }}
          >
            {/* Breadcrumb */}
            <div
              className="font-urbanist flex flex-wrap items-center gap-2 mb-6"
              style={{
                fontSize: '12.5px',
                color: '#1d1a1c',
                opacity: detailBlocksVisible ? 1 : 0,
                transform: detailBlocksVisible
                  ? 'translateY(0)'
                  : 'translateY(26px)',
                transition: 'opacity .65s var(--out), transform .65s var(--out)',
              }}
            >
              <button
                type="button"
                data-clickable="true"
                onClick={handleCloseDetail}
                className="bg-transparent border-0 p-0 text-[#1d1a1c] hover:underline font-urbanist"
                style={{ fontSize: '12.5px' }}
              >
                Главная
              </button>
              <span>›</span>
              <span>SKY RIFT COMPLEX</span>
              <span>›</span>
              <span>{selectedStay.breadcrumbCategory}</span>
              <span>›</span>
              <span style={{ color: '#8a7f83' }}>{selectedStay.name}</span>
            </div>

            {/* Two Columns: 1.18fr and 1fr */}
            <div
              className="detail-columns grid items-start"
              style={{
                gridTemplateColumns: '1.18fr 1fr',
                gap: 'clamp(28px, 4vw, 56px)',
              }}
            >
              {/* LEFT COLUMN: 4 equal-sized floor plan cards in a 2x2 grid */}
              <div className="grid grid-cols-2 gap-4">
                {/* First plan card (Main Photo flight target) */}
                <div
                  ref={detailMainPhotoRef}
                  data-clickable="true"
                  onClick={() =>
                    setLightboxImage({
                      src: selectedStay.plans[0].img,
                      label: `${selectedStay.name} — ${selectedStay.plans[0].label}`,
                      isPlan: true,
                    })
                  }
                  className="relative w-full aspect-[4/3] overflow-hidden bg-white transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    borderRadius: '10px',
                    boxShadow: '0 8px 22px rgba(90, 45, 38, .12)',
                    opacity: flightLanded ? 1 : 0,
                  }}
                >
                  <img
                    src={selectedStay.plans[0].img}
                    alt={selectedStay.plans[0].label}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-contain p-3 pb-8 block bg-white"
                  />
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="font-urbanist font-semibold text-[12px] text-[#1d1a1c] truncate">
                      {selectedStay.plans[0].label}
                    </span>
                  </div>

                  <button
                    type="button"
                    data-clickable="true"
                    aria-label="Сохранить"
                    onClick={(e) => toggleHeart(e, selectedStay.id)}
                    className={`absolute top-3 right-3 flex items-center justify-center rounded-full bg-white/90 border-0 p-0 ${
                      poppingHeartId === selectedStay.id ? 'heart-pop' : ''
                    }`}
                    style={{
                      width: '32px',
                      height: '32px',
                      boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
                    }}
                  >
                    <Heart
                      size={15}
                      strokeWidth={2}
                      fill={likedIds[selectedStay.id] ? '#ff4d5e' : 'none'}
                      color={likedIds[selectedStay.id] ? '#ff4d5e' : '#1d1a1c'}
                    />
                  </button>
                </div>

                {/* Remaining three floor plan cards at the exact same size */}
                {selectedStay.plans.slice(1).map((plan, i) => (
                  <div
                    key={plan.label + i}
                    data-clickable="true"
                    onClick={() =>
                      setLightboxImage({
                        src: plan.img,
                        label: `${selectedStay.name} — ${plan.label}`,
                        isPlan: true,
                      })
                    }
                    className="relative w-full aspect-[4/3] overflow-hidden bg-white transition-transform duration-300 hover:-translate-y-1.5"
                    style={{
                      borderRadius: '10px',
                      boxShadow: '0 8px 22px rgba(90, 45, 38, .12)',
                      opacity: detailBlocksVisible ? 1 : 0,
                      transform: detailBlocksVisible
                        ? 'translateY(0)'
                        : 'translateY(26px)',
                      transition:
                        'opacity .65s var(--out) 70ms, transform .65s var(--out) 70ms',
                    }}
                  >
                    <img
                      src={plan.img}
                      alt={plan.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain p-3 pb-8 block bg-white"
                    />
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between pointer-events-none">
                      <span className="font-urbanist font-semibold text-[12px] text-[#1d1a1c] truncate">
                        {plan.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* RIGHT COLUMN */}
              <div className="flex flex-col">
                <div
                  style={{
                    opacity: detailBlocksVisible ? 1 : 0,
                    transform: detailBlocksVisible
                      ? 'translateY(0)'
                      : 'translateY(26px)',
                    transition:
                      'opacity .65s var(--out) 70ms, transform .65s var(--out) 70ms',
                  }}
                >
                  <h1
                    className="font-serif-gilda font-normal m-0 leading-tight"
                    style={{ fontSize: 'clamp(28px, 2.8vw, 38px)', color: '#1d1a1c' }}
                  >
                    {selectedStay.detailTitle}
                  </h1>
                </div>

                <div
                  className="mt-6"
                  style={{
                    opacity: detailBlocksVisible ? 1 : 0,
                    transform: detailBlocksVisible
                      ? 'translateY(0)'
                      : 'translateY(26px)',
                    transition:
                      'opacity .65s var(--out) 140ms, transform .65s var(--out) 140ms',
                  }}
                >
                  <h2
                    className="font-serif-gilda font-normal m-0 mb-4 leading-snug"
                    style={{ fontSize: '23px', color: '#1d1a1c' }}
                  >
                    {selectedStay.detailSubtitle}
                  </h2>
                  {selectedStay.detailParagraphs.map((paragraph, pIdx, arr) => (
                    <p
                      key={pIdx}
                      className={`font-urbanist m-0 leading-relaxed ${
                        pIdx < arr.length - 1 ? 'mb-4' : ''
                      }`}
                      style={{ fontSize: '15px', color: '#5c5156' }}
                    >
                      {paragraph}
                    </p>
                  ))}

                  {selectedStay.finishingNote && (
                    <p
                      className="font-urbanist m-0 mt-5 p-4 leading-relaxed"
                      style={{
                        fontSize: '14px',
                        color: '#1d1a1c',
                        backgroundColor: '#fdf0e7',
                        borderRadius: '12px',
                      }}
                    >
                      {selectedStay.finishingNote}
                    </p>
                  )}
                </div>

                {/* Infrastructure highlights */}
                <div
                  className="mt-7"
                  style={{
                    opacity: detailBlocksVisible ? 1 : 0,
                    transform: detailBlocksVisible
                      ? 'translateY(0)'
                      : 'translateY(26px)',
                    transition:
                      'opacity .65s var(--out) 250ms, transform .65s var(--out) 250ms',
                  }}
                >
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3.5 gap-x-4">
                    <div className="flex items-center gap-2.5 font-urbanist text-[13.5px] text-[#5c5156]">
                      <Waves size={17} strokeWidth={1.5} color="#1d1a1c" />
                      <span>Бассейн 265 м²</span>
                    </div>
                    <div className="flex items-center gap-2.5 font-urbanist text-[13.5px] text-[#5c5156]">
                      <Utensils size={17} strokeWidth={1.5} color="#1d1a1c" />
                      <span>Ресторан 230 м²</span>
                    </div>
                    <div className="flex items-center gap-2.5 font-urbanist text-[13.5px] text-[#5c5156]">
                      <Dumbbell size={17} strokeWidth={1.5} color="#1d1a1c" />
                      <span>Йога-шале 360°</span>
                    </div>
                    <div className="flex items-center gap-2.5 font-urbanist text-[13.5px] text-[#5c5156]">
                      <Laptop size={17} strokeWidth={1.5} color="#1d1a1c" />
                      <span>Коворкинг 100 м²</span>
                    </div>
                    <div className="flex items-center gap-2.5 font-urbanist text-[13.5px] text-[#5c5156]">
                      <Car size={17} strokeWidth={1.5} color="#1d1a1c" />
                      <span>Парковка 160 м²</span>
                    </div>
                    <div className="flex items-center gap-2.5 font-urbanist text-[13.5px] text-[#5c5156]">
                      <Wifi size={17} strokeWidth={1.5} color="#1d1a1c" />
                      <span>Chill Zone 190 м²</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* LARGE CENTERED INTERIOR PHOTOS GALLERY */}
            {selectedStay.extraPhotos.length > 0 && (
              <div
                className="mt-16 mx-auto w-full max-w-[1120px]"
                style={{
                  opacity: detailBlocksVisible ? 1 : 0,
                  transform: detailBlocksVisible
                    ? 'translateY(0)'
                    : 'translateY(26px)',
                  transition:
                    'opacity .65s var(--out) 380ms, transform .65s var(--out) 380ms',
                }}
              >
                <div className="flex flex-wrap justify-center gap-7">
                  {selectedStay.extraPhotos.map((photoUrl, i) => (
                    <div
                      key={`extra-large-${i}`}
                      data-clickable="true"
                      onClick={() =>
                        setLightboxImage({
                          src: photoUrl,
                          label: `${selectedStay.name} — Интерьер ${i + 1}`,
                        })
                      }
                      className="relative w-full md:w-[calc(50%-14px)] aspect-[3/4] overflow-hidden bg-white transition-transform duration-300 hover:-translate-y-1.5"
                      style={{
                        borderRadius: '14px',
                        boxShadow: '0 16px 40px rgba(90, 45, 38, .16)',
                      }}
                    >
                      <img
                        src={photoUrl}
                        alt={`${selectedStay.name} интерьер ${i + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover block"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* OTHER BLOCKS OF SKY RIFT */}
            <div
              className="mt-16"
              style={{
                opacity: detailBlocksVisible ? 1 : 0,
                transform: detailBlocksVisible
                  ? 'translateY(0)'
                  : 'translateY(26px)',
                transition:
                  'opacity .65s var(--out) 420ms, transform .65s var(--out) 420ms',
              }}
            >
              <h2
                className="font-serif-gilda font-normal m-0 mb-6"
                style={{
                  fontSize: 'clamp(24px, 2.2vw, 32px)',
                  color: '#1d1a1c',
                }}
              >
                Другие разделы SKY RIFT COMPLEX
              </h2>

              <div
                className="stays-grid grid"
                style={{
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: 'clamp(14px, 2.2vw, 30px)',
                }}
              >
                {similarStays.map((stay) => {
                  const isLiked = Boolean(likedIds[stay.id]);
                  const isPopping = poppingHeartId === stay.id;

                  return (
                    <div
                      key={stay.id}
                      data-clickable="true"
                      onClick={(e) => handleCardClick(stay, e)}
                      className="stay-card relative overflow-hidden"
                    >
                      <img
                        src={stay.photo700}
                        alt={stay.name}
                        referrerPolicy="no-referrer"
                        className="stay-card-img absolute inset-0 w-full h-full object-cover block"
                      />

                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(20,14,16,0.08) 0%, rgba(20,14,16,0) 42%, rgba(18,12,15,0.68) 78%, rgba(15,10,12,0.88) 100%)',
                        }}
                      />

                      <div
                        className="absolute top-3.5 left-3.5 px-2.5 py-1 font-urbanist font-semibold"
                        style={{
                          backgroundColor: 'rgba(255, 255, 255, .86)',
                          backdropFilter: 'blur(6px)',
                          WebkitBackdropFilter: 'blur(6px)',
                          borderRadius: '6px',
                          fontSize: '11.5px',
                          color: '#1d1a1c',
                        }}
                      >
                        <span>{stay.badge}</span>
                        <span style={{ opacity: 0.65 }}>{stay.badgeSuffix}</span>
                      </div>

                      <button
                        type="button"
                        data-clickable="true"
                        aria-label={`Сохранить ${stay.name}`}
                        onClick={(e) => toggleHeart(e, stay.id)}
                        className={`absolute top-3.5 right-3.5 flex items-center justify-center rounded-full bg-white/90 border-0 p-0 ${
                          isPopping ? 'heart-pop' : ''
                        }`}
                        style={{
                          width: '30px',
                          height: '30px',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                        }}
                      >
                        <Heart
                          size={15}
                          strokeWidth={2}
                          fill={isLiked ? '#ff4d5e' : 'none'}
                          color={isLiked ? '#ff4d5e' : '#1d1a1c'}
                        />
                      </button>

                      <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white pointer-events-none">
                        <h3
                          className="font-urbanist font-semibold m-0 leading-snug truncate"
                          style={{ fontSize: '15.5px' }}
                        >
                          {stay.name}
                        </h3>

                        <div
                          className="flex items-center gap-1 mt-0.5 opacity-85"
                          style={{ fontSize: '11.5px' }}
                        >
                          <MapPin size={11} strokeWidth={2} />
                          <span className="truncate">{stay.area}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* IMAGE LIGHTBOX MODAL */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
          style={{
            backgroundColor: 'rgba(20, 16, 18, .86)',
            backdropFilter: 'blur(10px)',
          }}
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[88vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              data-clickable="true"
              aria-label="Закрыть просмотр"
              onClick={() => setLightboxImage(null)}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white border-0 flex items-center justify-center transition-colors"
            >
              <X size={20} />
            </button>
            <div
              className={`w-full overflow-hidden flex items-center justify-center ${
                lightboxImage.isPlan ? 'bg-white p-4' : 'bg-transparent'
              }`}
              style={{
                borderRadius: '14px',
                maxHeight: '80vh',
              }}
            >
              <img
                src={lightboxImage.src}
                alt={lightboxImage.label}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[76vh] object-contain block"
              />
            </div>
            <div className="mt-3 font-urbanist text-white/90 text-[14.5px] text-center">
              {lightboxImage.label}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { BarChart3, MapPinned, TrendingUp, Database } from "lucide-react";

export const features = [
  {
    icon: BarChart3,
    title: "Аналіз захворюваності",
    description:
      "Досліджуйте динаміку показників ВІЛ за роками та місяцями за допомогою інтерактивних графіків.",
    path: "/charts",
  },
  {
    icon: MapPinned,
    title: "Регіональна статистика",
    description:
      "Порівнюйте показники між областями України на інтерактивній карті.",
    path: "/map",
  },
  {
    icon: TrendingUp,
    title: "Прогнозування",
    description:
      "Аналізуйте прогнозні тенденції на основі історичних даних та статистичних моделей.",
    path: "/forecasting",
  },
  // {
  //   icon: Database,
  //   title: "Моніторинг даних",
  //   description:
  //     "Виявляйте зміни, пропуски та аномалії у статистичних показниках.",
  //   path: "/charts",
  // },
];

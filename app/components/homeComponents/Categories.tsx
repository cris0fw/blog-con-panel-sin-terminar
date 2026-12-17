import { Code2, Gamepad2, Laptop, Zap, Palette, Compass } from "lucide-react";

const categories = [
  {
    name: "Programación",
    count: 12,
    icon: Code2,
    color: "text-blue-500 bg-blue-50",
  },
  {
    name: "Gaming",
    count: 8,
    icon: Gamepad2,
    color: "text-purple-500 bg-purple-50",
  },
  {
    name: "Tecnología",
    count: 6,
    icon: Laptop,
    color: "text-emerald-500 bg-emerald-50",
  },
  {
    name: "Productividad",
    count: 5,
    icon: Zap,
    color: "text-amber-500 bg-amber-50",
  },
  {
    name: "Diseño",
    count: 4,
    icon: Palette,
    color: "text-pink-500 bg-pink-50",
  },
  {
    name: "Lifestyle",
    count: 3,
    icon: Compass,
    color: "text-cyan-500 bg-cyan-50",
  },
];
export const Categories = () => {
  return (
    <div className="bg-slate-50 dark:bg-slate-900/50 p-5  rounded-2xl border border-slate-100 dark:border-slate-800">
      <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4">
        Categorías
      </h3>
      <div className="space-y-1">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <a
              key={cat.name}
              href={`/categoria/${cat.name.toLowerCase()}`}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-md ${cat.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-600">
                  {cat.name}
                </span>
              </div>
              <span className="text-xs text-slate-400 font-semibold">
                {cat.count}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
};

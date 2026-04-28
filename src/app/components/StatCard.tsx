import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color?: string;
}

export function StatCard({ title, value, icon: Icon, color = "#2E7D32" }: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 12px 24px rgba(0,0,0,0.1)" }}
      className="bg-white rounded-2xl p-6 shadow-md"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-600 text-sm mb-2">{title}</p>
          <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
        <div
          className="p-3 rounded-xl"
          style={{ backgroundColor: `${color}20`, color: color }}
        >
          <Icon size={24} />
        </div>
      </div>
    </motion.div>
  );
}
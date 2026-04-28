import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";
import { Button } from "./Button";
import { useNavigate } from "react-router";

interface ProductCardProps {
  id: number;
  image: string;
  name: string;
  price: number;
  category: string;
}

export function ProductCard({ id, image, name, price, category }: ProductCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
      className="bg-white rounded-2xl overflow-hidden shadow-md cursor-pointer transition-all duration-300"
      onClick={() => navigate(`/customer/product/${id}`)}
    >
      <div className="relative h-56 overflow-hidden bg-gray-100">
        <img src={image} alt={name} className="w-full h-full object-cover" />
        <div className="absolute top-3 right-3">
          <span className="bg-[#A5D6A7] text-[#2E7D32] px-3 py-1 rounded-full text-xs font-medium">
            {category}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{name}</h3>
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-[#2E7D32]">
            Rp {price.toLocaleString()}
          </span>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="mt-3"
        >
          <Button
            variant="primary"
            size="sm"
            fullWidth
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              navigate(`/customer/product/${id}`);
            }}
          >
            <ShoppingCart className="inline-block mr-2" size={16} />
            View Details
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}

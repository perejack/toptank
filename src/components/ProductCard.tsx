import { motion } from "framer-motion";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/data/products";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="group overflow-hidden border-border hover-lift shadow-card">
        <div className="relative overflow-hidden bg-secondary">
          {product.discount > 0 && (
            <Badge className="absolute left-3 top-3 z-10 bg-accent text-accent-foreground">
              -{product.discount}%
            </Badge>
          )}
          
          <img
            src={product.image}
            alt={product.name}
            className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <CardContent className="space-y-3 p-6">
          <div className="space-y-1">
            <h3 className="font-semibold text-foreground line-clamp-2">{product.name}</h3>
            {product.capacity && (
              <p className="text-sm text-muted-foreground">{product.capacity}</p>
            )}
          </div>

          <div className="flex items-baseline space-x-2">
            <span className="font-display text-2xl font-bold text-primary">
              KSh {product.price.toLocaleString()}
            </span>
            {product.discount > 0 && (
              <span className="text-sm text-muted-foreground line-through">
                KSh {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex gap-2 p-6 pt-0">
          <Button
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary-dark"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              navigate(`/product/${product.id}`);
            }}
          >
            View Details
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          
          <Button
            size="icon"
            variant="outline"
            className="border-accent text-accent hover:bg-accent-light"
            onClick={() => {
              const message = `Hi, I'm interested in the ${product.name}`;
              window.open(`https://wa.me/254739588226?text=${encodeURIComponent(message)}`, '_blank');
            }}
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ProductCard;

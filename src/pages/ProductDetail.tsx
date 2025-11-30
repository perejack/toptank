import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Phone, Shield, Truck, Star, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { products } from "@/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="mb-4 font-display text-2xl font-bold">Product not found</h1>
        <Button onClick={() => navigate("/")}>Back to Home</Button>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleWhatsAppOrder = () => {
    const message = `Hi, I would like to order the ${product.name} (${product.capacity || ''}) - KSh ${product.price.toLocaleString()}`;
    window.open(`https://wa.me/254739588226?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Product Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            {/* Back Button */}
            <Button
              variant="ghost"
              className="mb-8"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            <div className="grid gap-12 lg:grid-cols-2">
              {/* Product Image */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="sticky top-24">
                  {product.discount > 0 && (
                    <Badge className="absolute left-4 top-4 z-10 bg-accent text-accent-foreground">
                      -{product.discount}% OFF
                    </Badge>
                  )}
                  
                  <div className="overflow-hidden rounded-2xl bg-secondary shadow-card">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Product Info */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <Badge variant="outline" className="mb-3 border-primary text-primary">
                    {product.category}
                  </Badge>
                  
                  <h1 className="mb-2 font-display text-3xl font-bold text-foreground md:text-4xl">
                    {product.name}
                  </h1>
                  
                  {product.capacity && (
                    <p className="text-xl text-muted-foreground">{product.capacity}</p>
                  )}
                </div>

                {/* Price */}
                <div className="flex items-baseline space-x-3 border-b border-t border-border py-6">
                  <span className="font-display text-4xl font-bold text-primary">
                    KSh {product.price.toLocaleString()}
                  </span>
                  {product.discount > 0 && (
                    <>
                      <span className="text-xl text-muted-foreground line-through">
                        KSh {product.originalPrice.toLocaleString()}
                      </span>
                      <Badge className="bg-accent text-accent-foreground">
                        Save KSh {(product.originalPrice - product.price).toLocaleString()}
                      </Badge>
                    </>
                  )}
                </div>

                {/* Description */}
                <div className="space-y-4">
                  <h2 className="font-display text-xl font-bold text-foreground">Description</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description || `High-quality ${product.name} designed for reliable water storage. Made with premium materials and built to last.`}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-4 rounded-xl bg-secondary p-6">
                  <h3 className="font-semibold text-foreground">Key Features</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3">
                      <Shield className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        UV-stabilized for durability and long life
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <Star className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        KEBS certified and quality assured
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <Truck className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        Free delivery within Nairobi
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Order Buttons */}
                <div className="space-y-3 pt-4">
                  <Button
                    size="lg"
                    className="w-full bg-[#25D366] text-white hover:bg-[#20BA5A] shadow-glow"
                    onClick={handleWhatsAppOrder}
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Order via WhatsApp
                  </Button>
                  
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary-light"
                    asChild
                  >
                    <a href="tel:+254739588226">
                      <Phone className="mr-2 h-5 w-5" />
                      Call +254 739 588 226
                    </a>
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-4 border-t border-border pt-6">
                  <div className="text-center">
                    <Shield className="mx-auto mb-2 h-8 w-8 text-primary" />
                    <p className="text-xs font-medium text-muted-foreground">5 Year Warranty</p>
                  </div>
                  <div className="text-center">
                    <Truck className="mx-auto mb-2 h-8 w-8 text-primary" />
                    <p className="text-xs font-medium text-muted-foreground">Free Delivery</p>
                  </div>
                  <div className="text-center">
                    <Star className="mx-auto mb-2 h-8 w-8 text-primary" />
                    <p className="text-xs font-medium text-muted-foreground">KEBS Certified</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="bg-secondary py-20">
            <div className="container mx-auto px-4">
              <h2 className="mb-12 text-center font-display text-3xl font-bold text-foreground">
                Related Products
              </h2>
              
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((relatedProduct, index) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ProductDetail;

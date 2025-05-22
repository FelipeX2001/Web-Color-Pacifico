import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function NewsletterSection() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Se requiere un email",
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "¡Gracias por suscribirte!",
        description: "Has sido añadido a nuestra lista."
      });
      setEmail("");
      setIsSubmitting(false);
    }, 1000);
  };
  
  return (
    <section className="py-16 bg-black text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl mb-4">Incribete para recibir la preventa de nuestras colecciones</h2>
        <p className="subheading mb-8 max-w-xl mx-auto">
          Suscríbete para recibir actualizaciones, acceso a ofertas exclusivas y más.
        </p>
        
        <form 
          className="max-w-md mx-auto flex flex-col md:flex-row gap-4"
          onSubmit={handleSubmit}
        >
          <Input
            type="email"
            placeholder="Tu dirección de email"
            className="flex-grow px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-gold"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Button
            type="submit"
            className="btn bg-gold text-white px-6 py-3 uppercase hover:bg-opacity-90 transition-colors duration-300"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Suscribiendo..." : "Suscribirse"}
          </Button>
        </form>
      </div>
    </section>
  );
}

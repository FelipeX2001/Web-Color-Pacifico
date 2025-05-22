import { Color } from "@shared/schema";
import { ArrowUp, ArrowDown, Star, Image } from "lucide-react";

interface ColorSelectorProps {
  colors: Color[];
  selectedColorId: number;
  onSelectColor: (colorId: number) => void;
}

export default function ColorSelector({ 
  colors, 
  selectedColorId, 
  onSelectColor 
}: ColorSelectorProps) {
  // Función para obtener el icono adecuado basado en el índice
  // Adaptado para soportar cualquier número de imágenes
  const getIcon = (index: number) => {
    if (index === 0) return <ArrowUp className="h-4 w-4 text-white" />;
    if (index === 1) return <ArrowDown className="h-4 w-4 text-white" />;
    if (index === 2) return <Star className="h-4 w-4 text-white" />;
    // Para cualquier imagen adicional, simplemente mostrar el icono de imagen
    return <Image className="h-4 w-4 text-white" />;
  };

  return (
    <div className="flex space-x-2">
      {colors.map((color, index) => (
        <button
          key={color.id}
          className={`color-option flex items-center justify-center w-7 h-7 rounded-full ${
            selectedColorId === color.id ? 'ring-2 ring-gold' : ''
          }`}
          style={{ backgroundColor: "#000" }}
          onClick={() => onSelectColor(color.id)}
          aria-label={`Ver perspectiva ${index + 1} de la prenda`}
          title={`Vista ${index + 1}`}
        >
          {getIcon(index)}
        </button>
      ))}
    </div>
  );
}

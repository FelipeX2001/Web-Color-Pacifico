import { Color } from "@shared/schema";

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
  return (
    <div className="flex space-x-2">
      {colors.map((color) => (
        <button
          key={color.id}
          className={`color-option ${selectedColorId === color.id ? 'selected' : ''}`}
          style={{ backgroundColor: color.hexCode }}
          onClick={() => onSelectColor(color.id)}
          aria-label={`Select ${color.name} color`}
          title={color.name}
        />
      ))}
    </div>
  );
}

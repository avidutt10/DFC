import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { type MenuItem } from "@/data/menuData";

const tagLabelMap = {
  vegetarian: "Vegetarian",
  vegan: "Vegan",
  "gluten-free": "Gluten Free",
  spicy: "Spicy",
};

const spiceLabelMap = {
  mild: "Mild",
  medium: "Medium",
  hot: "Hot",
};

const allergenLabelMap = {
  dairy: "Dairy",
  egg: "Egg",
  nuts: "Nuts",
  soy: "Soy",
  gluten: "Gluten",
};

type MenuItemCardProps = {
  item: MenuItem;
};

export function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <Card className="h-full border-t-[3px] border-t-[var(--color-clay)] bg-[color:color-mix(in_oklab,var(--color-cream)_84%,white)]">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-[var(--font-heading)] text-2xl text-[var(--color-charcoal)]">
            {item.name}
          </h3>
          <span className="text-lg font-semibold text-[var(--color-clay)]">₹{item.price}</span>
        </div>
        <p className="text-sm leading-7 text-[var(--color-muted)]">{item.description}</p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">Spice: {spiceLabelMap[item.spiceLevel]}</Badge>
          {item.allergens.length === 0 ? (
            <Badge variant="outline">Allergens: None listed</Badge>
          ) : (
            item.allergens.map((allergen) => (
              <Badge key={allergen} variant="outline">
                Contains {allergenLabelMap[allergen]}
              </Badge>
            ))
          )}
        </div>
        {item.tags && item.tags.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="subtle">
                {tagLabelMap[tag]}
              </Badge>
            ))}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

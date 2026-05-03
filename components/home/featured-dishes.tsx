import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { menuCategories, featuredDishIds } from "@/data/menuData";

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

const featuredItems = menuCategories
  .flatMap((category) => category.items)
  .filter((item) => featuredDishIds.includes(item.id));

export function FeaturedDishes() {
  return (
    <section className="space-y-8">
      <Reveal>
        <SectionHeading
          eyebrow="Signature Picks"
          title="Featured Dishes"
          description="A quick look at the dishes guests ask for again and again."
        />
      </Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {featuredItems.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.05}>
            <Card className="h-full transition-transform duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <CardTitle>{item.name}</CardTitle>
                <p className="text-sm text-[var(--color-muted)]">{item.description}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Spice: {spiceLabelMap[item.spiceLevel]}</Badge>
                  {item.allergens.map((allergen) => (
                    <Badge key={allergen} variant="outline">
                      Contains {allergenLabelMap[allergen]}
                    </Badge>
                  ))}
                  {item.tags?.map((tag) => (
                    <Badge key={tag} variant="subtle">
                      {tagLabelMap[tag]}
                    </Badge>
                  ))}
                </div>
                <span className="font-[var(--font-heading)] text-2xl text-[var(--color-charcoal)]">
                  Rs. {item.price}
                </span>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-clay)] hover:text-[var(--color-charcoal)]"
        >
          Browse full menu
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Reveal>
    </section>
  );
}

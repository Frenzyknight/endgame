"use client";

import { useState } from "react";
import { KitKey, KITS, PRODUCT_PHOTOS } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { ProductGallery } from "@/components/product/ProductGallery";
import { KitPicker } from "@/components/product/KitPicker";
import { AddToCart } from "@/components/product/AddToCart";

export function ProductSection() {
  const [selectedKit, setSelectedKit] = useState<KitKey>("core");
  const kit = KITS[selectedKit];

  return (
    <section
      id="product"
      className="border-b-4 border-ink bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery photos={PRODUCT_PHOTOS[selectedKit]} />

        <div className="flex flex-col gap-6">
          <Badge tone="red" className="w-fit">
            <span className="h-2 w-2 rounded-full bg-paper" />
            Live
          </Badge>

          <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-black uppercase leading-[0.9] tracking-tighter sm:text-5xl lg:text-6xl">
              Endgame Sling
            </h1>
            <p className="text-3xl font-black text-blue lg:text-4xl">
              {kit.price}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-bold uppercase tracking-widest text-ink/60">
              Select your kit
            </p>
            <KitPicker selected={selectedKit} onSelect={setSelectedKit} />
          </div>

          <AddToCart kitKey={selectedKit} />

          <div className="flex flex-col gap-4 border-t-2 border-ink pt-6 text-base font-medium leading-relaxed text-ink/80">
            <p>
              Breeze through security and keep your hands free for the main
              event. Hand-knotted from heavy-duty Para-Max cord in Seattle, the
              Endgame Sling is a premium, modular carrying system designed for
              life in the stands and on the move.
            </p>
            <p>
              Stop worrying about dropping your phone or digging through your
              pockets. With custom metal hardware and interchangeable
              attachments, your essentials stay securely locked across your
              chest, always in reach when you need to capture the perfect
              moment, and completely out of the way when you don&apos;t.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

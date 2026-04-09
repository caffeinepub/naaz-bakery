import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { Award, ChevronRight, Heart, Leaf, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";

const CAKES = [
  {
    id: "birthday",
    name: "Birthday Cake",
    description:
      "Vibrant layers of joy — from classic vanilla sponge to rich chocolate fudge, adorned with candles and smiles.",
    badge: "Most Popular",
    image: "/assets/birthday-cake.jpg",
    gradient: "from-pink-100 via-rose-50 to-amber-50",
    accent: "bg-primary/10 text-primary",
  },
  {
    id: "wedding",
    name: "Wedding Cake",
    description:
      "Timeless elegance for your most cherished day. Hand-piped florals, cascading tiers, and flavours that tell your story.",
    badge: "Signature",
    image: "/assets/cake6-019d71e6-173f-75e3-9cff-bdc075321717.jpg",
    gradient: "from-amber-50 via-cream to-rose-50",
    accent: "bg-accent/10 text-accent-foreground",
  },
  {
    id: "custom",
    name: "Custom Creation",
    description:
      "Have a vision? We'll bring it to life — sculpted, painted, and crafted exclusively for you.",
    badge: "Bespoke",
    image: "/assets/cake4-019d71e6-181d-765b-b2cb-ad61c4b2ee3f.jpg",
    gradient: "from-rose-50 via-fuchsia-50 to-amber-50",
    accent: "bg-secondary text-secondary-foreground",
  },
  {
    id: "cupcakes",
    name: "Cupcakes",
    description:
      "Irresistible chocolate cupcakes crowned with lush frosting and festive sprinkles — the perfect bite-sized treat for birthdays, parties, and gifting.",
    badge: "Crowd Favourite",
    image: "/assets/cupcake.jpg",
    gradient: "from-amber-50 via-rose-50 to-pink-50",
    accent: "bg-primary/10 text-primary",
  },
  {
    id: "celebration",
    name: "Celebration Cake",
    description:
      "Milestone moments deserve something extraordinary. Graduations, promotions, retirements — we celebrate them all.",
    badge: "Milestone",
    image: "/assets/cake5-019d71e6-1bce-70f1-af18-6f56564abff6.jpg",
    gradient: "from-rose-50 via-amber-50 to-yellow-50",
    accent: "bg-accent/10 text-accent-foreground",
  },
  {
    id: "seasonal",
    name: "Seasonal Special ✨",
    description:
      "Fresh watermelon fruit cake — a refreshing, light creation loaded with vibrant seasonal fruits. A limited-edition treat that celebrates the best of each season.",
    badge: "Limited Edition",
    image: "/assets/seasonal-cake.jpg",
    gradient: "from-fuchsia-50 via-rose-50 to-amber-50",
    accent: "bg-secondary text-secondary-foreground",
  },
];

const VALUES = [
  {
    icon: Heart,
    title: "Made with Love",
    body: "Every cake begins with a conversation and ends with a memory. We pour heart into every layer.",
  },
  {
    icon: Sparkles,
    title: "Artisan Craft",
    body: "Hand-decorated, never mass-produced. Each creation is a one-of-a-kind edible work of art.",
  },
  {
    icon: Award,
    title: "Premium Ingredients",
    body: "We source locally where possible — free-range eggs, real butter, and seasonal fruit.",
  },
  {
    icon: Leaf,
    title: "Dietary Options",
    body: "Gluten-free, vegan, and nut-free alternatives available. Everyone deserves a slice.",
  },
];

const TESTIMONIALS = [
  {
    name: "Emma R.",
    text: "Naaz made our wedding cake exactly as we imagined — it was the centrepiece of the reception. Guests are still talking about it!",
    stars: 5,
  },
  {
    name: "James T.",
    text: "The custom birthday cake for my daughter was beyond adorable. The detail on the fondant decorations was incredible.",
    stars: 5,
  },
  {
    name: "Sophie M.",
    text: "I've ordered from Naaz three times now. Every single time the cake is moist, beautifully decorated, and delivered on time.",
    stars: 5,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        {/* Warm gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.97_0.028_30)] via-[oklch(0.96_0.018_60)] to-[oklch(0.94_0.022_80)]" />
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-[60%] h-full opacity-60">
          <div className="absolute top-8 right-0 w-3/4 h-full rounded-l-[80px] overflow-hidden shadow-warm-lg">
            <img
              src="/assets/generated/hero-cake.dim_1200x700.jpg"
              alt="Elegant tiered cake by Naaz Bakery"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.96_0.018_60)] via-transparent to-transparent" />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-20 w-full">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-5 bg-primary/10 text-primary border-primary/20 font-body text-xs tracking-widest uppercase px-3 py-1">
                Handcrafted in Small Batches
              </Badge>
            </motion.div>

            <motion.h1
              className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-foreground mb-6"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Handcrafted cakes for life's{" "}
              <em className="not-italic text-primary">sweetest</em> moments
            </motion.h1>

            <motion.p
              className="font-body text-lg text-muted-foreground mb-10 leading-relaxed max-w-md"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              From intimate gatherings to grand celebrations — Naaz Bakery
              creates bespoke cakes that taste as wonderful as they look.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link to="/quote">
                <Button
                  data-ocid="hero-cta-quote"
                  size="lg"
                  className="font-body text-base px-8 py-6 shadow-warm transition-smooth hover:shadow-warm-lg hover:-translate-y-0.5"
                >
                  Request a Quote
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <a href="#gallery">
                <Button
                  type="button"
                  data-ocid="hero-cta-gallery"
                  variant="outline"
                  size="lg"
                  className="font-body text-base px-8 py-6 border-primary/30 text-primary hover:bg-primary/5 transition-smooth"
                >
                  See Our Cakes
                </Button>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Values strip */}
      <section className="bg-card border-y border-border py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                className="flex flex-col items-center text-center gap-3"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center">
                  <v.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="font-display text-sm font-semibold text-foreground">
                  {v.title}
                </p>
                <p className="font-body text-xs text-muted-foreground leading-relaxed hidden md:block">
                  {v.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cake Gallery */}
      <section id="gallery" className="bg-background py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-accent/10 text-accent-foreground border-accent/20 font-body text-xs tracking-widest uppercase">
              Our Collection
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
              Every occasion, perfectly crafted
            </h2>
            <p className="font-body text-muted-foreground max-w-lg mx-auto text-base leading-relaxed">
              Browse our signature styles and request a personalised quote —
              we'll tailor everything to your vision.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {CAKES.map((cake, i) => (
              <motion.div
                key={cake.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
              >
                <Card
                  data-ocid={`cake-card-${cake.id}`}
                  className="group overflow-hidden border-border shadow-subtle hover:shadow-warm-lg transition-smooth hover:-translate-y-1 bg-card"
                >
                  {/* Card image area */}
                  <div className="h-52 relative overflow-hidden">
                    {cake.image ? (
                      <img
                        src={cake.image}
                        alt={`${cake.name} by Naaz Bakery`}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-smooth"
                      />
                    ) : (
                      <div
                        className={`h-full bg-gradient-to-br ${cake.gradient} flex items-end p-4 relative`}
                      >
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 p-4 z-10">
                      <Badge
                        className={`${cake.accent} border-0 font-body text-xs`}
                      >
                        {cake.badge}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <h3 className="font-display text-xl text-foreground mb-2">
                      {cake.name}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5">
                      {cake.description}
                    </p>
                    <Link to="/quote">
                      <Button
                        type="button"
                        data-ocid={`cake-quote-btn-${cake.id}`}
                        variant="outline"
                        size="sm"
                        className="w-full font-body border-primary/25 text-primary hover:bg-primary/5 hover:border-primary/50 transition-smooth"
                      >
                        Request a Quote
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="bg-muted/30 border-t border-border py-20 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Story text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Badge className="mb-5 bg-primary/10 text-primary border-primary/20 font-body text-xs tracking-widest uppercase">
                Our Story
              </Badge>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6 leading-tight">
                Baked with passion, <br />
                <em className="not-italic text-primary">shared with love</em>
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-5 text-base">
                Naaz Bakery began in a small home kitchen, fuelled by a love of
                butter, sugar, and the joy on people's faces when they take that
                first bite. What started as weekend bakes for friends has grown
                into a full-service artisan bakery — but our philosophy hasn't
                changed.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8 text-base">
                We believe that every celebration deserves a cake as unique as
                the person you're celebrating. That's why every Naaz creation is
                handcrafted to order, made with premium ingredients, and
                designed with your story in mind.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  "Locally sourced",
                  "Made to order",
                  "Allergen-aware",
                  "Family-run",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="font-body text-xs text-primary border border-primary/25 rounded-full px-3 py-1 bg-primary/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link to="/quote">
                <Button
                  type="button"
                  data-ocid="about-cta-quote"
                  size="lg"
                  className="font-body px-8 shadow-warm transition-smooth hover:shadow-warm-lg hover:-translate-y-0.5"
                >
                  Start Your Order
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            {/* Stats + testimonials */}
            <motion.div
              className="flex flex-col gap-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              {/* Stat cards */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: "500+", label: "Cakes made" },
                  { value: "8 yrs", label: "Of baking" },
                  { value: "100%", label: "Made to order" },
                ].map((stat) => (
                  <Card
                    key={stat.label}
                    className="bg-card border-border shadow-subtle text-center p-4"
                  >
                    <p className="font-display text-2xl text-primary font-semibold">
                      {stat.value}
                    </p>
                    <p className="font-body text-xs text-muted-foreground mt-1">
                      {stat.label}
                    </p>
                  </Card>
                ))}
              </div>

              {/* Testimonials */}
              <div className="flex flex-col gap-4">
                {TESTIMONIALS.map((t, i) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  >
                    <Card
                      data-ocid={`testimonial-${i}`}
                      className="bg-card border-border shadow-subtle p-5"
                    >
                      <div className="flex gap-0.5 mb-2">
                        {Array.from(
                          { length: t.stars },
                          (_, s) => `star-${t.name}-${s}`,
                        ).map((starKey) => (
                          <Star
                            key={starKey}
                            className="h-3.5 w-3.5 fill-primary text-primary"
                          />
                        ))}
                      </div>
                      <p className="font-body text-sm text-foreground leading-relaxed mb-2">
                        "{t.text}"
                      </p>
                      <p className="font-body text-xs text-muted-foreground font-medium">
                        — {t.name}
                      </p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary py-16">
        <motion.div
          className="max-w-3xl mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl text-primary-foreground mb-4">
            Ready to create something beautiful?
          </h2>
          <p className="font-body text-primary-foreground/80 mb-8 text-base leading-relaxed">
            Tell us about your dream cake — flavour, style, occasion — and we'll
            send you a personalised quote within 24 hours.
          </p>
          <Link to="/quote">
            <Button
              type="button"
              data-ocid="banner-cta-quote"
              size="lg"
              variant="secondary"
              className="font-body text-base px-10 py-6 shadow-warm transition-smooth hover:shadow-warm-lg hover:-translate-y-0.5"
            >
              Get a Free Quote
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

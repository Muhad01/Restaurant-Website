"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Award, Clock, Leaf, Users, Utensils, Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AboutPage() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  return (
    <div className="container px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Our Story
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-muted-foreground max-w-2xl mx-auto"
        >
          Discover the passion and dedication behind Gourmet Restaurant, where every dish tells a story.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2 className="text-3xl font-bold mb-4">From Farm to Table</h2>
          <p className="text-muted-foreground mb-4">
            Founded in 2010, Gourmet Restaurant began with a simple mission: to create exceptional dining experiences
            using the freshest local ingredients. Our founder, Chef Michael Chen, believed that great food starts with
            great ingredients.
          </p>
          <p className="text-muted-foreground mb-6">
            Over the years, we've built strong relationships with local farmers and suppliers who share our commitment
            to quality and sustainability. Every ingredient that enters our kitchen is carefully selected to ensure the
            highest standards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button>Meet Our Team</Button>
            <Button variant="outline">Our Philosophy</Button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative h-[400px] rounded-xl overflow-hidden shadow-xl"
        >
          <Image src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop" alt="Restaurant interior" fill className="object-cover" />
        </motion.div>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-16"
      >
        <motion.div variants={fadeIn} className="text-center p-6 rounded-lg bg-muted/30">
          <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Utensils className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Culinary Excellence</h3>
          <p className="text-muted-foreground">
            Our team of expert chefs brings creativity and precision to every dish.
          </p>
        </motion.div>

        <motion.div variants={fadeIn} className="text-center p-6 rounded-lg bg-muted/30">
          <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Leaf className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Sustainable Practices</h3>
          <p className="text-muted-foreground">
            We're committed to environmentally friendly practices in all aspects of our business.
          </p>
        </motion.div>

        <motion.div variants={fadeIn} className="text-center p-6 rounded-lg bg-muted/30">
          <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Community Focus</h3>
          <p className="text-muted-foreground">
            We believe in giving back to the community that has supported us through the years.
          </p>
        </motion.div>

        <motion.div variants={fadeIn} className="text-center p-6 rounded-lg bg-muted/30">
          <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Award className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Award Winning</h3>
          <p className="text-muted-foreground">
            Recognized for excellence with multiple culinary awards and distinctions.
          </p>
        </motion.div>

        <motion.div variants={fadeIn} className="text-center p-6 rounded-lg bg-muted/30">
          <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Heart className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Passion for Food</h3>
          <p className="text-muted-foreground">
            Our love for culinary arts drives us to create memorable dining experiences.
          </p>
        </motion.div>

        <motion.div variants={fadeIn} className="text-center p-6 rounded-lg bg-muted/30">
          <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Clock className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Timeless Tradition</h3>
          <p className="text-muted-foreground">
            Blending traditional techniques with modern innovation for the perfect balance.
          </p>
        </motion.div>
      </motion.div>

      <div className="mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="relative h-48 rounded-lg overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1200&auto=format&fit=crop" alt="Chef at work" fill className="object-cover" />
          </div>
          <div className="relative h-48 rounded-lg overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1200&auto=format&fit=crop" alt="Fresh ingredients" fill className="object-cover" />
          </div>
          <div className="relative h-48 rounded-lg overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop" alt="Dining area" fill className="object-cover" />
          </div>
          <div className="relative h-48 rounded-lg overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=1200&auto=format&fit=crop" alt="Signature dish" fill className="object-cover" />
          </div>
        </div>
      </div>

      <Tabs defaultValue="team" className="mb-16">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="team">Our Team</TabsTrigger>
          <TabsTrigger value="philosophy">Our Philosophy</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
        </TabsList>

        <TabsContent value="team" className="mt-6">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Michael Chen", role: "Founder & Head Chef", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop" },
              { name: "Sarah Johnson", role: "Executive Chef", image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop" },
              { name: "David Rodriguez", role: "Pastry Chef", image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop" },
              { name: "Emily Wong", role: "Sous Chef", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop" },
              { name: "James Wilson", role: "Restaurant Manager", image: "https://images.unsplash.com/photo-1520975954732-35dd22299630?q=80&w=800&auto=format&fit=crop" },
              { name: "Olivia Martinez", role: "Sommelier", image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=800&auto=format&fit=crop" },
            ].map((member, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="relative h-64 w-full">
                  <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                </div>
                <CardContent className="p-4 text-center">
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="philosophy" className="mt-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Our Culinary Philosophy</h3>
              <p className="text-muted-foreground mb-4">
                At Gourmet Restaurant, we believe that food is more than just sustenance—it's an experience that brings
                people together. Our culinary philosophy is built on three core principles:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center mr-3 mt-1">
                    <span className="text-primary font-bold text-xs">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Quality Ingredients</h4>
                    <p className="text-muted-foreground">
                      We source the freshest, highest-quality ingredients from local farmers and suppliers.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center mr-3 mt-1">
                    <span className="text-primary font-bold text-xs">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Thoughtful Preparation</h4>
                    <p className="text-muted-foreground">
                      Every dish is carefully crafted to highlight the natural flavors of the ingredients.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center mr-3 mt-1">
                    <span className="text-primary font-bold text-xs">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Memorable Experiences</h4>
                    <p className="text-muted-foreground">
                      We strive to create dining experiences that delight all the senses and create lasting memories.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative h-[400px] rounded-xl overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1600&auto=format&fit=crop" alt="Chef preparing food" fill className="object-cover" />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="milestones" className="mt-6">
          <div className="space-y-8">
            {[
              { year: 2010, title: "Grand Opening", description: "Gourmet Restaurant opens its doors in downtown." },
              {
                year: 2012,
                title: "First Award",
                description: "Received 'Best New Restaurant' award from City Dining Guide.",
              },
              {
                year: 2015,
                title: "Expansion",
                description: "Expanded our dining area to accommodate growing customer base.",
              },
              {
                year: 2017,
                title: "Michelin Recognition",
                description: "Earned our first Michelin star, recognizing our commitment to excellence.",
              },
              {
                year: 2020,
                title: "Sustainability Initiative",
                description: "Launched comprehensive sustainability program, reducing waste by 75%.",
              },
              {
                year: 2023,
                title: "Online Presence",
                description: "Expanded to online ordering and delivery services to reach more customers.",
              },
            ].map((milestone, index) => (
              <div key={index} className="flex">
                <div className="mr-6 text-center">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="font-bold text-primary">{milestone.year}</span>
                  </div>
                  <div className="h-full w-0.5 bg-primary/20 mx-auto mt-2"></div>
                </div>
                <div className="flex-1 pb-6">
                  <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <div className="text-center">
        <h2 className="text-3xl font-bold mb-6">Visit Us Today</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
          We invite you to experience the Gourmet difference for yourself. Whether you're celebrating a special occasion
          or simply enjoying a meal with friends, we look forward to serving you.
        </p>
        <Button size="lg" asChild>
          <a href="/contact">Contact Us</a>
        </Button>
      </div>
    </div>
  )
}


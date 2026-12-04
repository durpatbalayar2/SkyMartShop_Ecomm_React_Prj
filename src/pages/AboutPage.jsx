
import React from "react";
import { Link } from "react-router";
import {
  Target,
  Heart,
  ShieldCheck,
  Truck,
  Users,
  ShoppingBag,
  Award,
  ArrowRight,
} from "lucide-react";

function AboutPage() {
  const features = [
    {
      icon: <ShieldCheck size={28} />,
      title: "Quality Products",
      description:
        "We carefully select products to provide you with quality and reliability.",
    },
    {
      icon: <Heart size={28} />,
      title: "Customer First",
      description:
        "Your satisfaction is our priority. We always work to make shopping better.",
    },
    {
      icon: <Truck size={28} />,
      title: "Fast Delivery",
      description:
        "Enjoy a smooth shopping experience with reliable and quick delivery.",
    },
    {
      icon: <Target size={28} />,
      title: "Our Mission",
      description:
        "To make online shopping simple, convenient, and accessible to everyone.",
    },
  ];

  const stats = [
    { number: "10K+", label: "Happy Customers" },
    { number: "500+", label: "Products" },
    { number: "50+", label: "Brands" },
    { number: "24/7", label: "Customer Support" },
  ];

  return (
    <div className="min-h-screen bg-[#09090f] text-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-24 md:px-16">
        <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]"></div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 font-semibold uppercase tracking-[4px] text-violet-400">
              About Our Store
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Shopping Made
              <span className="block bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                Simple & Better.
              </span>
            </h1>

            <p className="mt-6 max-w-xl leading-8 text-gray-400">
              Welcome to E-comm, your one-stop destination for discovering
              quality products at great prices. We believe shopping should
              be easy, enjoyable, and accessible to everyone.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/main/products"
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-700"
              >
                Explore Products <ArrowRight size={18} />
              </Link>

              <Link
                to="/main"
                className="rounded-xl border border-gray-700 px-6 py-3 font-semibold transition hover:border-violet-500"
              >
                Back to Home
              </Link>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
              alt="Modern shopping store"
              className="h-[380px] w-full rounded-3xl object-cover shadow-2xl shadow-violet-950/40"
            />
            <div className="absolute -bottom-6 -left-5 rounded-2xl border border-gray-700 bg-[#171722] p-5 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-600/20 p-3 text-violet-400">
                  <ShoppingBag size={26} />
                </div>
                <div>
                  <h3 className="font-bold">Your Shopping Partner</h3>
                  <p className="text-sm text-gray-400">Quality you can trust</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-gray-800 bg-[#11111a] px-6 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 text-center md:grid-cols-4">
          {stats.map((item, index) => (
            <div key={index}>
              <h2 className="text-3xl font-bold text-violet-400 md:text-4xl">
                {item.number}
              </h2>
              <p className="mt-2 text-sm text-gray-400">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="px-6 py-24 md:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900"
              alt="Online shopping experience"
              className="h-[400px] w-full rounded-3xl object-cover"
            />
          </div>

          <div>
            <p className="mb-3 font-semibold uppercase tracking-[3px] text-violet-400">
              Our Story
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              More Than Just an Online Store
            </h2>

            <p className="mt-6 leading-8 text-gray-400">
              E-comm was created with a simple idea: make online shopping
              easier for everyone. We bring different categories of products
              together in one place so customers can discover what they need
              without any hassle.
            </p>

            <p className="mt-4 leading-8 text-gray-400">
              Our goal is to build a shopping experience based on convenience,
              quality, and customer satisfaction. Every step we take is focused
              on making your experience better.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <div className="rounded-full bg-violet-600/20 p-3 text-violet-400">
                <Award size={25} />
              </div>
              <div>
                <h3 className="font-semibold">Committed to Excellence</h3>
                <p className="text-sm text-gray-400">
                  Better products, better experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#11111a] px-6 py-24 md:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 font-semibold uppercase tracking-[3px] text-violet-400">
              Why Choose Us
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              What Makes Us Different?
            </h2>

            <p className="mt-4 leading-7 text-gray-400">
              We focus on the things that matter most to create a better
              shopping experience for you.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="rounded-2xl border border-gray-800 bg-[#191923] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-500/60"
              >
                <div className="mb-6 inline-flex rounded-xl bg-violet-600/20 p-4 text-violet-400">
                  {feature.icon}
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="text-sm leading-7 text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-6 py-24 md:px-16">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 inline-flex rounded-full bg-violet-600/20 p-4 text-violet-400">
            <Users size={32} />
          </div>

          <h2 className="text-3xl font-bold md:text-4xl">
            Built Around Your Needs
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-400">
            We believe great shopping experiences start with understanding
            customers. Our focus is to keep improving our platform and make
            every visit worthwhile.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-24 md:px-16">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 to-fuchsia-700 px-8 py-16 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Start Shopping?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-violet-100">
            Discover amazing products and enjoy a better shopping experience
            with E-comm.
          </p>

          <Link
            to="/main/products"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 font-semibold text-violet-700 transition hover:bg-gray-100"
          >
            Shop Now <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}

export default AboutPage;

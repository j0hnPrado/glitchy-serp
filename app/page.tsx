"use client"
import Image from "next/image";
import { trackEvent, trackPageView } from "./lib/mixpanel";
import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

interface Ad {
  title: string;
  category: string;
  link: string;
}

interface ApiData {
  title: string;
  description: string;
  image_url: string;

  ads: Ad[];
}

const apiData: ApiData = {
  title: "Top 5 Sunglasses Compared: Style, Price & Protection",
  description:
  "Compare the top 5 sunglasses from trusted brands in one place. See differences in design, materials, UV protection, and price—so you can choose the perfect pair with confidence.",
  image_url: "/sample2.png",
  ads: [
    {
      title: "Ray-Ban Aviator Classic Sunglasses",
      category: "Fashion & Accessories",
      link: "https://www.ray-ban.com/aviator",
    },
    {
      title: "Oakley Performance Sports Sunglasses",
      category: "Sports & Outdoor",
      link: "https://www.oakley.com/sports-sunglasses",
    },
    {
      title: "Gucci Oversized Designer Sunglasses",
      category: "Luxury Fashion",
      link: "https://www.gucci.com/oversized-sunglasses",
    },
    {
      title: "Polaroid Polarized Sunglasses for Driving",
      category: "Everyday Wear",
      link: "https://www.polaroid.com/polarized-sunglasses",
    },
    {
      title: "Maui Jim Polarized Beach Sunglasses",
      category: "Outdoor & Travel",
      link: "https://www.mauijim.com/beach-sunglasses",
    },
  ],
};

const HomePage: React.FC = () => {

  const pathname = usePathname();
  const searchParams = useSearchParams();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const queryParams: Record<string, string | null> = {};
  searchParams.forEach((value, key) => {
    queryParams[key] = value;
  });

  useEffect(() => {
    trackPageView(queryParams);
  }, [pathname, queryParams, searchParams]);

  return (
    <div className="font-sans min-h-screen bg-gray-50 py-12 px-4 flex justify-center">
      <div className="max-w-xl w-full">
        {/* Main Result */}

        <div className="text-center mb-12 pb-8 border-b border-gray-200">
          <div className="mx-auto w-56 h-56 mb-6 relative">
            <Image
              src={apiData.image_url}
              alt={apiData.title}
              fill
              className="rounded-full object-cover"
            />
          </div>
          <h1 className="text-3xl font-bold mb-2">{apiData.title}</h1>
          <p className="text-gray-700 leading-relaxed">{apiData.description}</p>
        </div>

        {/* Ads Section */}
        <div>
          {/* <h2 className="text-2xl font-bold mb-6 text-center">Sponsored results</h2> */}
          <div className="space-y-4">
            {apiData.ads.map((ad, idx) => (
             <a
              key={idx}
              href={ad.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block text-center border border-gray-200 rounded-xl bg-white p-5 shadow-sm hover:shadow-lg transition transform hover:-translate-y-1"
              onClick={() => {
                trackEvent("Glitch link Clicked", {ad})
              }}
            >
                <span className="text-blue-700 text-lg font-semibold hover:underline block">
                  {ad.title}
                </span>

                {ad.category && (
                  <span className="text-gray-700 mt-2">
                    Top pick for {ad.category}
                  </span>
                )}

            </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

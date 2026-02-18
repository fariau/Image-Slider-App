"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { PlayIcon, PauseIcon } from "lucide-react";

interface ImageData {
  id: string;
  urls: { regular: string };
  alt_description: string;
  description: string;
  user: { name: string };
}

export default function ImageSlider() {
  const [images, setImages] = useState<ImageData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const interval = 3000;

  const fetchImages = async () => {
    try {
      const res = await fetch(
        `https://api.unsplash.com/photos?client_id=${process.env.NEXT_PUBLIC_UNSPLASH_API_KEY}&per_page=10`
      );
      const data = await res.json();
      setImages(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (isPlaying) {
      const id = setInterval(nextImage, interval);
      return () => clearInterval(id);
    }
  }, [isPlaying, nextImage]);

  const togglePlayPause = () => setIsPlaying((p) => !p);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-full max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-4">Image Slider</h1>
        <Carousel className="relative overflow-hidden rounded-lg">
          <CarouselContent>
            {images.map((img, idx) => (
              <CarouselItem
                key={img.id}
                className={idx === currentIndex ? "block" : "hidden"}
              >
                <Image
                  src={img.urls.regular}
                  alt={img.alt_description}
                  width={800}
                  height={500}
                  className="w-full h-auto object-cover"
                />
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={togglePlayPause}
              className="bg-white/50 p-2 rounded-full"
            >
              {isPlaying ? (
                <PauseIcon className="w-6 h-6" />
              ) : (
                <PlayIcon className="w-6 h-6" />
              )}
            </Button>
          </div>
        </Carousel>
      </div>
    </div>
  );
}

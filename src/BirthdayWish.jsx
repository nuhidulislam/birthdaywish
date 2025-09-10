import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function BirthdayWish() {
  const messages = [
    "💕Happy Birthday, আমার স্বপ্নের রাজকন্যা, তোমার হাসি চিরদিন আমার আকাশ আলোকিত করুক💕",
  "💕আজকের দিন যেন তোমার জীবনের সবচেয়ে সুন্দর অধ্যায় হয়ে ওঠে💕",
  "💕Happy Birthday, আমার চিরন্তন ভালোবাসা, তুমি আমার হৃদয়ের আলো💕",
  "💕আজকের দিন হোক ফুলে ভরা, মধুর হাসিতে ভরা, শুধুই তোমার জন্য💕",
  "💕প্রিয়তমা, জন্মদিনে তোমায় জানাই আমার অশেষ ভালোবাসা 💕",
  "💕Happy Birthday, তুমি আমার জীবনের গান, আমার আনন্দের উৎস💕",
  "💕আজকের দিন হোক নতুন আশার সূচনা, চিরন্তন সুখের প্রতীক💕",
  "💕প্রিয়তমা, তোমার চোখ যেন চিরদিন আমার  স্বপ্নের আকাশের তারার মতো ঝলমল করে💕",
  "💕Happy Birthday, আমার হৃদয়ের নক্ষত্র, তুমি আমার জীবনের আলো💕",
  "💕আজকের দিন যেন ভরে ওঠে প্রেম ও আনন্দে, শুধু তোমার জন্য💕",
  "💕Happy Birthday, আমার রূপসী রাজকুমারী, তোমার সৌন্দর্য চিরকাল অম্লান💕",
  "💕আজকের দিন হোক মধুর স্মৃতি ও হাসির ছোঁয়া নিয়ে💕",
  "💕প্রিয়তমা, তুমি আমার জীবনের সবচেয়ে সুন্দর গল্পের নায়িকা💕",
  "💕Happy Birthday, আমার প্রিয়তমা, তোমার উপস্থিতি আমার জীবনের আনন্দ💕",
  "💕আজকের দিন হোক তোমার হাসি আর ভালোবাসায় ভরা💕",
  "💕প্রিয়তমা, তুমি আমার হৃদয়ের চিরসাথী,💕",
  "💕Happy Birthday, তুমি আমার প্রাণের প্রিয়তমা, চিরদিন সুখে থাক💕",
  "💕আজকের দিন যেন তোমার জীবনকে আলো ও প্রেমে ভরে💕",
  "💕Happy Birthday, তুমি আমার জীবনের সবচেয়ে মধুর স্মৃতি💕",
  "💕আজকের দিন হোক আনন্দের স্রোত, প্রেমের বাতাসে ভরা💕",
  "💕প্রিয়তমা, তুমি আমার জীবনের রঙিন রোদেলা সকাল💕",
  "💕Happy Birthday, আমার হৃদয়ের সুখ, তোমার হাসি চিরদিন অমলিন💕",
  "💕আজকের দিন হোক আশার দীপ্তি, ভালোবাসার ছোঁয়া এবং শান্তির আলো💕",
  "💕প্রিয়তমা, জন্মদিনে তোমার জন্য রইল অফুরন্ত মধুর শুভেচ্ছা💕",
  "💕Happy Birthday, তুমি আমার জীবনের স্বপ্নের রাজকন্যা💕",
  "💕আজকের দিন হোক জীবনের সবচেয়ে সুন্দর মুহূর্ত💕",
  "💕প্রিয়তমা, তোমার হাসি যেন চিরদিন আমার হৃদয়কে আলোকিত করে💕",
  "💕Happy Birthday, আমার প্রাণের আনন্দ, তুমি আমার জীবনের ফুল💕",
  "💕আজকের দিন হোক মধুর গান, হাসি আর ভালোবাসায় ভরা💕",
  "💕প্রিয়তমা, তুমি আমার জীবনের সবচেয়ে মূল্যবান রত্ন💕",
  "💕Happy Birthday, আমার চিরসাথী, তুমি আমার জীবনকে সুন্দর কর💕",
  "💕প্রিয়তমা, জন্মদিনে তোমায় জানাই আমার হৃদয়ের সব ভালোবাসা💕",
  "💕Happy Birthday, তুমি আমার জীবনের আলো এবং শান্তির উৎস💕",
  "💕আজকের দিন হোক রঙিন, প্রেমময় ও আনন্দে ভরা💕",
  "💕প্রিয়তমা, তুমি আমার হৃদয়ের সবচেয়ে সুন্দর ছায়া💕",
  "💕Happy Birthday, আমার স্বপ্নের মাধুরী, তোমার হাসি চিরদিন থাকুক💕",
  "💕আজকের দিন হোক আশার দীপ্তি এবং সুখের ঝর্না💕",
  "💕প্রিয়তমা, তুমি আমার হৃদয়ের সবচেয়ে প্রিয় মানুষ💕",
  "💕Happy Birthday, আমার জীবনের আনন্দের প্রতীক💕",
  "💕আজকের দিন হোক প্রেম, হাসি এবং সুখে ভরা💕",
  "💕প্রিয়তমা, জন্মদিনে তোমায় জানাই আমার অফুরন্ত স্নেহ ও ভালোবাসা💕",
  "💕Happy Birthday, আমার চিরন্তন প্রিয়তমা, তুমি আমার জীবনের আলো💕",
  "💕আজকের দিন হোক মধুর স্মৃতি, হাসি আর আনন্দে ভরা💕",
  "💕প্রিয়তমা, তুমি আমার হৃদয়ের রঙিন নক্ষত্র💕",
  "💕Happy Birthday, আমার রূপসী, তোমার সৌন্দর্য চিরকাল থাকুক আমার মাঝে💕",
  "💕আজকের দিন হোক সুখ ও শান্তিতে ভরা, শুধু তোমার জন্য💕",
  "💕প্রিয়তমা, তুমি আমার জীবনের সবচেয়ে মধুর গল্প💕",
  "💕Happy Birthday, আমার প্রেমময়ী, তোমার হাসি চিরদিন অমলিন💕",
  "💕আজকের দিন হোক ভালোবাসা, আনন্দ ও আশায় ভরা💕",
  "💕প্রিয়তমা, জন্মদিনে তোমায় জানাই আমার হৃদয়ের সব ভালোবাসা💕",
     "💕Happy Birthday আমার আকাশের চাদ💕",
  "💕Happy Birthday আমার সূর্য💕",
  "💕Happy Birthday আমার চাঁদের আলো💕",
  "💕Happy Birthday আমার জীবনের সুখ💕",
  "💕Happy Birthday আমার স্বপ্ন💕",
  "💕Happy Birthday আমার হাসি💕",
  "💕Happy Birthday আমার কলিজা💕",
  "💕Happy Birthday আমার হৃদয়💕",
  "💕Happy Birthday আমার ভালোবাসার কারণ💕",
  "💕Happy Birthday আমার শক্তি💕",
  "💕Happy Birthday আমার আনন্দ💕",
  "💕Happy Birthday আমার আশা💕",
  "💕Happy Birthday আমার চিরসাথী💕",
  "💕Happy Birthday আমার জীবনসঙ্গী💕",
  "💕Happy Birthday আমার প্রথম চিন্তা💕",
  "💕Happy Birthday আমার শেষ চিন্তা💕",
  "💕Happy Birthday আমার প্রেরণা💕",
  "💕Happy Birthday আমার রোদেলা সকাল💕",
  "💕Happy Birthday আমার শান্ত সন্ধ্যা💕",
  "💕Happy Birthday আমার জীবনের গল্প💕",
  "💕Happy Birthday আমার ভালোবাসার নাম💕",
  "💕Happy Birthday আমার সবকিছু💕",
  "💕Happy Birthday আমার জীবনের রঙ💕",
  "💕Happy Birthday আমার হৃদয়ের স্বপ্ন💕",
  "💕Happy Birthday আমার চিরন্তন সুখ💕",
  "💕Happy Birthday আমার সঙ্গী💕",
  "💕Happy Birthday আমার রোমাঞ্চ💕",
  "💕Happy Birthday আমার প্রেম💕",
  "💕Happy Birthday আমার মধুর স্মৃতি💕",
  "💕Happy Birthday আমার জীবনের আলো💕",
  "💕Happy Birthday আমার জীবনের ছায়া💕",
  "💕Happy Birthday আমার পরম ভালোবাসা💕",
  "💕Happy Birthday আমার জীবনের গান💕",
  "💕Happy Birthday আমার নীরবতা💕",
  "💕Happy Birthday আমার আবেগ💕",
  "💕Happy Birthday আমার ভালোবাসার খোঁজ💕",
  "💕Happy Birthday আমার জীবনসঙ্গী চিহ্ন💕",
  "💕Happy Birthday আমার হৃদয়ের স্বপ্নীল💕",
  "💕Happy Birthday আমার প্রেমময় রাত💕",
  "💕Happy Birthday আমার আনন্দের মুহূর্ত💕",
  "💕Happy Birthday আমার জীবনের ঝিলিক💕",
  "💕Happy Birthday আমার সুখের উৎস💕",
  "💕Happy Birthday আমার চিরন্তন প্রেরণা💕",
  "💕Happy Birthday আমার জীবনের ফুল💕",
  "💕Happy Birthday আমার চিরকালীন ভালোবাসা💕",
  "💕Happy Birthday আমার স্বপ্নের রাজকন্যা💕",
  "💕Happy Birthday আমার আনন্দের ঝর্না💕",
  "💕Happy Birthday আমার হৃদয়ের রঙিন দ্যুতি💕",
  "💕Happy Birthday আমার জীবনের চমক💕",
  "💕Happy Birthday আমার ভালোবাসার প্রতীক💕",
  "💕Happy Birthday আমার দুনিয়ার সুখের স্থান ও আকাশের সূর্য💕",
  "💕Happy Birthday আমার আকাশের সুখের তারা💕",
  "💕Happy Birthday আমার মায়াবিনী💕",
  "💕Happy Birthday আমার বুরের আলো💕",
  "💕Happy Birthday আমার রাজকুমারী💕",
  "💕Happy Birthday আমার আকাশের চাঁদ💕",
  "💕Happy Birthday আমার চাদনি💕",
  "💕Happy Birthday আমার পাগলী💕",
  "💕Happy Birthday আমার প্রজাপতি💕",
  "💕Happy Birthday আমার লাইফ পার্টনার💕",
  "💕Happy Birthday আমার পৃথিবী💕",
  "💕Happy Birthday আমার নীল পোরি💕",
  "💕Happy Birthday আমার স্বপ্নের পুতুল💕",
  "💕Happy Birthday আমার অপ্সরা💕",
  "💕Happy Birthday amr lukki bou💕",
  "💕Happy Birthday amr akaser chad💕",
  "💕Happy Birthday amr soner razkonna💕",
  "💕Happy Birthday amr dream💕",
  "💕Happy Birthday amr koloja💕",
  "💕Happy Birthday amr asa amr akkanka💕",
  "💕Happy Birthday amr buker heart bit bridddiraki💕",
  "💕Happy Birthday amr sopna asa rajkonnna💕",
  "💕Happy Birthday amr suker caron💕",
  "💕Happy Birthday amr jiboner sopno💕",
  "💕Happy Birthday amr aim💕",
  "💕Happy Birthday amr amaborser purnimer chad💕",
  "💕Happy Birthday amr auntor💕",
  "💕Happy Birthday amr choker pani💕",
  "💕Happy Birthday amr rat jaka koster caron💕",
  "💕Happy Birthday amr excitement💕",
  "💕Happy Birthday amr lifer sob taka mulloban chaua💕",
  "💕Happy Birthday amr proti rata gumanir somoy miss kari💕",
  "💕Happy Birthday amr afsoser caron💕",
  "💕Happy Birthday amr duniyer suker stan and akirater sungg💕",
  "💕Happy Birthday amr akaser suk tara💕",
  "💕Happy Birthday amr mayabini💕",
  "💕Happy Birthday amr burer alo💕",
  "💕Happy Birthday amr rajkumari💕",
  "💕Happy Birthday amr akaser Chad💕",
  "💕Happy Birthday amr chadni💕",
  "💕Happy Birthday amr pagli💕",
  "💕Happy Birthday amr projapoti💕",
  "💕Happy Birthday amr life Partner💕",
  "💕Happy Birthday amr sweetheart💕",
  "💕Happy Birthday my world💕",
  "💕Happy Birthday amr nil pori💕",
  "💕Happy Birthday amr sopner putol💕",
  "💕Happy Birthday amr opsora💕",
];


  const [index, setIndex] = useState(0);

  // প্রতি ৫ সেকেন্ডে মেসেজ পরিবর্তন হবে
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 5000); // ৫ সেকেন্ড
    return () => clearInterval(timer);
  }, [messages.length]);

  return (
    <div className="flex items-center justify-center h-screen w-full bg-black overflow-hidden px-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -40, scale: 0.95 }}
          transition={{ duration: 0.8 }}
          className="text-center font-extrabold
                     text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl
                     bg-gradient-to-r from-red-500 via-pink-400 to-yellow-300
                     bg-clip-text text-transparent drop-shadow-2xl"
        >
          {messages[index]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

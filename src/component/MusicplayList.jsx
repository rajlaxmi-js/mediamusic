import { useEffect, useRef, useState } from "react";
import Sahiba from "../assets/songs/Sahiba.mp3";
import Raabta from "../assets/songs/Raabta.mp3";
import TeraChera from "../assets/songs/TeraChera.mp3";
import TumHiHo from "../assets/songs/TumHiHo.mp3";
import EightParche from "../assets/songs/EightParche.mp3";
import Pathaan from "../assets/songs/Pathaan.mp3";
import WakhraSwag from "../assets/songs/WakhraSwag.mp3";

const songs = [
  {
    title: "Sahiba 💔",
    src: Sahiba,
    image: "Sahiba.jpg",

lyrics: [
  { text: "Jo waade kiye saare, bas baaton mein reh gaye", time: 0 },
  { text: "Baaton baaton mein hi, khwaabon khwaabon mein hi, mere qareeb hai tu,", time: 4 },
  { text: "Teri talab mujhko teri talab jaana ho tu kabhi rubaroo,", time: 8 },
  { text: "Shor sharaba jo seene mein hai mere, kaise bayaan main karun?", time: 13 },
  { text: "Haal jo mera hai main kisko bataun? Mere…", time: 18 },
  { text: "Sahiba dil naa kiraaye ka,", time: 22 },
  { text: "Thoda toh sambhaalo naa,", time: 23 },
  { text: "Naazuk hai yeh toot jaata hai", time: 30 },
  { text: "Sahiba neendein veendein aaye naa", time: 34 },
  { text: "Raatein kaati jaaye naa", time: 37 },
  { text: "Tera hi khayaal din rain aata hai!", time: 40 }
]

  },
  {
    title: "Raabta ❤️",
    src: Raabta,
    image: "Raabta.jpg",
    lyrics: [
      { text: "Kehte hain Khuda ne is jahan mein sabhi ke liye", time: 4 },
      { text: "Kisi na kisi ko hai banaya har kisike liye", time: 5 },
      { text: "Kuchh to hai tujhse Raabta", time: 17 },
      { text: "Tu humsafar hai phir kya fikar hai", time: 33 }
    ]
  },
  {
    title: "Tera Chera ❤️",
    src: TeraChera,
    image: "tera.jpg",
  lyrics: [
  { text: "Meri bechaini ko, chain mil jaaye", time: 0 },
  { text: "Tera chehra jab nazar aaye", time: 9 },
  { text: "Tera chehra jab nazar aaye", time: 18 },
  { text: "Mere deewane paanko", time: 26 },
  { text: "Sabr mil jaayein", time: 29 },
  { text: "Tera chehra jab nazar aaye", time: 36 },
  { text: "Zikr tumhara jab jab hota hai", time: 44 },
  { text: "Dekho na aankhon se", time: 50 },
  { text: "Bheega bheega pyar beh jaata hai", time: 52 }
]
    },
    {
  title: "Tum Hi Ho 🖤",
  src: TumHiHo,
  image: "Aashiqui-2.jpg",
  lyrics: [
    { text: "Tera Mera Rishta Hai Kaisa", time: 0 },
    { text: "Ik Pal Door Gawara Nahi", time: 5 },
    { text: "Tere liy har roj hai jeete", time: 11 },
    { text: "Tujhko diya mera vakt sabhi ", time: 16 },
    { text: "koi lamha mera na ho tere bina", time: 22 },
    { text: "Har saans p naam tera", time: 27 },
    { text: "kunki tum hi ho ab tum hi ho", time: 32 },
    { text: "jindagi ab tum hi ho ", time: 37 }
  ]
},
{
  title: "Eight Parche 🔥",
  src: EightParche,
  image: "eight.jpg",
  lyrics: [
    { text: "Samjhi na bholi mainu sab pata ae", time: 0 },
    { text: "Kithe kithe ho jande ho gayab de", time: 3 },
    { text: "Aaye mere pichhe jinne ban Romeo", time: 5 },
    { text: "Mudke na mile Chandigarh map te", time: 8 },
    { text: "Samjhi na bholi mainu sab pata ae", time: 11 },
    { text: "Kithe kithe ho jande ho gayab de", time: 14 },
    { text: "Aaye mere pichhe jinne ban Romeo", time: 16 },
    { text: "Mudke na mile Chandigarh map te", time: 19 },
    { text: "Ghummdi Mohali teri Thaar vairiya", time: 22 },
    { text: "Kambe dile aa jayi na kise naal ladke", time: 25 },
    { text: "Mom-dad puchde munde di degree", time: 30 },
    { text: "Ki dassan 8 chalde tere te parche", time: 33 },
    { text: "Tu yaara pichhe phirda pavauna 26 an", time: 36 },
    { text: "26 saal di kuwari baithi tere karke", time: 38 }
  ]
},
{
  title: "Pathaan 💪",
  src: Pathaan,
  image: "Pathaan.jpg",
  lyrics: [
    { text: "Hunar Hai Yeh Bhi Ishq Ka", time: 0 },
    { text: "Kisi Kisi Ko Aata Hai", time: 2 },
    { text: "Jaan Loota Ke Dushman Ki", time: 4 },
    { text: "Humne Hifazat Ki Hai", time: 7 },
    { text: "Baat Karte Hain Hazaron", time: 13 },
    { text: "Hazaron", time: 15 },
    { text: "Hai Tajurba Humein Yaaron", time: 17 },
    { text: "Haan Yaaron", time: 19 },
    { text: "Baat Karte Hain Hazaron", time: 22 },
    { text: "Hai Tajurba Hamein Yaaron", time: 24 },
    { text: "Aisi Hai Ada", time: 26 },
    { text: "Bandh Loon Hawa", time: 28 },
    { text: "Mujhpe Woh Khuda", time: 29 },
    { text: "Dil Se Dua Barsaye", time: 30 },
    { text: "Jhoome Jo Pathaan Meri Jaan", time: 32 },
    { text: "Mehfil Hi Loot Jaaye", time: 34 },
    { text: "Dede Jo Zubaan Meri Jaan", time: 36 },
    { text: "Uspe Mar Mit Jaaye", time: 39 }
  ]
},
{
  title: "Wakhra Swag 😎",
  src: WakhraSwag,
  image: "Wakhra-swag.jpg",
  lyrics: [
    { text: "Ki ae Gucci, Armani", time: 0 },
    { text: "Pichhe roldi jawani", time: 3 },
    { text: "Check kardi brand'an wale tag ni", time: 5 },
    { text: "Aaja dassan tainu sohniye", time: 8 },
    { text: "Ni fashion ki hunda", time: 10 }
  ]
}
];
 

export default function MusicPlayer() {
  const [songIndex, setSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lyricIndex, setLyricIndex] = useState(0);

  // 🔥 NEW STATE (Auto Capture)
  const [capturedTimes, setCapturedTimes] = useState([]);

  const audioRef = useRef(null);
  const currentSong = songs[songIndex];

  // Play / Pause
  const handlePlayPause = () => {
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  // Next Song
  const handleNext = () => {
    const nextIndex = (songIndex + 1) % songs.length;
    setSongIndex(nextIndex);
    setLyricIndex(0);
    setIsPlaying(false);
    audioRef.current.pause();
  };

  // 🔥 Capture Timing Button
  const handleCaptureTime = () => {
    const currentTime = Math.floor(audioRef.current.currentTime);

    const newEntry = {
      text: currentSong.lyrics[lyricIndex]?.text,
      time: currentTime
    };

    setCapturedTimes(prev => [...prev, newEntry]);

    console.log("Captured:", newEntry);
  };

  // Real Lyric Sync
  useEffect(() => {
    const audio = audioRef.current;

    const updateLyrics = () => {
      const currentTime = audio.currentTime;

      const index = currentSong.lyrics.findIndex(
        (line, i) =>
          currentTime >= line.time &&
          (i === currentSong.lyrics.length - 1 ||
            currentTime < currentSong.lyrics[i + 1].time)
      );

      if (index !== -1) {
        setLyricIndex(index);
      }
    };

    audio.addEventListener("timeupdate", updateLyrics);
    audio.addEventListener("ended", handleNext);

    return () => {
      audio.removeEventListener("timeupdate", updateLyrics);
      audio.removeEventListener("ended", handleNext);
    };
  }, [currentSong]);

  const currentLine = currentSong.lyrics[lyricIndex]?.text;
  const nextLine = currentSong.lyrics[lyricIndex + 1]?.text;

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-black via-gray-900 to-gray-800 p-6">
      <div
        className="w-95 rounded-3xl overflow-hidden shadow-2xl relative"
        style={{
          backgroundImage: `url(${currentSong.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="w-95 rounded-3xl overflow-hidden shadow-xl  relative">

          <h2 className="text-2xl font-bold tracking-wider text-teal-600 drop-shadow-lg text-center">
            {currentSong.title}
          </h2>

          {/* Lyrics */}
          <div className="h-24 flex flex-col justify-center overflow-hidden text-center">
            <p
              key={lyricIndex}
              className="text-lg font-semibold text-red-500 transition-all duration-500 animate-slideUp"
            >
              {currentLine}
            </p>

            {nextLine && (
              <p className="text-sm text-gray-300 opacity-70 mt-1">
                {nextLine}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 w-full justify-center flex-wrap">

            <button
              onClick={handlePlayPause}
              className="px-6 py-3 rounded-full bg-linear-to-r from-pink-500 to-red-500 text-white font-semibold shadow-lg hover:scale-105 transition"
            >
              {isPlaying ? "⏸ Pause" : "▶ Play"}
            </button>

            <button
              onClick={handleNext}
              className="px-6 py-3 rounded-full bg-linear-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transition"
            >
              ⏭ Next
            </button>

            {/* 🔥 NEW Capture Button */}
            <button
              onClick={handleCaptureTime}
              className="px-6 py-3 rounded-full bg-yellow-400 text-black font-semibold shadow-lg hover:scale-105 transition"
            >
              ⏱ Capture
            </button>

          </div>

          {/* 🔥 Captured Timing Output */}
          <pre className="text-white text-xs mt-4 bg-black/50 p-3 rounded-xl max-h-40 overflow-auto w-full">
            {JSON.stringify(capturedTimes, null, 2)}
          </pre>

          <audio ref={audioRef} src={currentSong.src} />
        </div>
      </div>

      <style>
        {`
        .animate-slideUp {
          animation: slideUp 0.5s ease;
        }

        @keyframes slideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        `}
      </style>
    </div>
  );
}
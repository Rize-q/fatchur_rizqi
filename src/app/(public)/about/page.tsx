import Image from "next/image";

const skills = [
  "TypeScript",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Node.js",
];

const timeline = [
  {
    year: "2024 - sekarang",
    title: "Mahasiswa / Pendidikan",
    place: "Universitas Islam Sultan Agung (UNISSULA)",
    desc: "Sedang menempuh pendidikan di bidang Teknik Informatika. Fokus pada pengembangan web dan pemrograman modern.",
  },
  {
    year: "2022 - 2024",
    title: "Pelajar / Pendidikan",
    place: "Bootcamp Fullstack Developer",
    desc: "Sedang belajar dan mengasah kemampuan dalam pengembangan aplikasi web fullstack.",
  },
];

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-20">
      <p className="font-mono text-xs text-neon-blue mb-2">
        {"Kenalan bentar"}
      </p>
      <h1 className="text-3xl font-bold text-foreground text-glow mb-6">
        About Me
      </h1>
      <div className="w-40 h-40 rounded-lg overflow-hidden border border-neon-blue/30 glow-blue mb-8">
        <Image
          src="/IMG_9428.jpg"
          alt="Foto profil"
          width={160}
          height={160}
          className="w-full h-full object-cover"
        />
      </div>
      <p className="text-foreground/80 leading-relaxed mb-12">
        Saya adalah seorang Fullstack Developer yang berdedikasi untuk membangun aplikasi web modern yang cepat, responsif, dan mudah digunakan. 
        Dengan menggabungkan estetika tampilan frontend dan keandalan arsitektur backend, saya gemar menciptakan solusi digital yang mampu menyelesaikan masalah nyata. 
        Ketertarikan saya pada dunia web development berakar dari kecintaan saya terhadap kombinasi antara kreativitas desain dan logika pemecahan masalah yang dinamis.
      </p>

      {/* Skills */}
      <section className="mb-12">
        <h2 className="font-mono text-sm text-muted mb-4">[ Skills ]</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-neon-blue/30 px-3 py-1.5 text-sm font-mono text-neon-blue"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section>
        <h2 className="font-mono text-sm text-muted mb-6">
          [ Education Experience ]
        </h2>
        <div className="space-y-8 border-l border-white/10 pl-6">
          {timeline.map((item, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-[27px] top-1 w-2.5 h-2.5 rounded-full bg-neon-blue glow-blue" />
              <p className="font-mono text-xs text-neon-blue mb-1">
                {item.year}
              </p>
              <h3 className="font-bold text-foreground">{item.title}</h3>
              <p className="text-sm text-muted mb-1">{item.place}</p>
              <p className="text-sm text-foreground/70">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

"use client";

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-100 via-white to-blue-100 text-gray-900">
      {/* Profile Section */}
      <section className="flex flex-col items-center justify-center text-center py-16 px-6">
        <img
          src="/profil.png"
          alt="Foto Profil"
          width="150"
          height="150"
          className="rounded-full shadow-lg mt-4"
        />
        <h1 className="text-3xl font-bold mt-4">vidhilla nuristina</h1>
        <p className="text-lg text-gray-700">JURUSAN RPL</p>
      </section>

      {/* Portfolio Section */}
      <section className="max-w-3xl mx-auto px-6 py-10">
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-4 text-center">Portofolio</h2>
          <p>
            <strong>Nama:</strong> Vidi
          </p>
          <p>
            <strong>Jurusan:</strong> Rpl
          </p>
          <p>
            <strong>Tanggal Lahir:</strong> 2008
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-3xl mx-auto px-6 py-10">
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-6 text-center">Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-100 rounded-xl p-4 shadow">
              <Image
                src="/hm3.png"
                alt="Project 1"
                width={400}
                height={250}
                className="rounded-lg"
                unoptimized
              />
              <h3 className="font-semibold mt-3">Project 1</h3>
              <p className="text-sm text-gray-600">kenangan saat uprak.</p>
            </div>
            <div className="bg-gray-100 rounded-xl p-4 shadow">
              <Image
                src="/hm4.png"
                alt="Project 2"
                width={400}
                height={300}
                className="rounded-lg"
                unoptimized
              />
              <h3 className="font-semibold mt-3">Project 2</h3>
              <p className="text-sm text-gray-600">kenangan saat cap 3 jri.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-3xl mx-auto px-6 py-10">
        <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
          <h2 className="text-2xl font-bold mb-6">Skills</h2>
          <div className="grid grid-cols-5 gap-6 justify-items-center">
            {/* Skill 1 */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-orange-200 shadow">
                <img src="/file.svg" alt="HTML" width="40" height="40" />
              </div>
              <span className="text-sm font-medium mt-2">HTML</span>
            </div>

            {/* Skill 2 */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-200 shadow">
                <img src="/globe.svg" alt="CSS" width="40" height="40" />
              </div>
              <span className="text-sm font-medium mt-2">CSS</span>
            </div>

            {/* Skill 3 */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-black text-white shadow">
                <img src="/next.svg" alt="Next.js" width="40" height="40" />
              </div>
              <span className="text-sm font-medium mt-2">Next.js</span>
            </div>

            {/* Skill 4 */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-300 shadow">
                <img src="/vercel.svg" alt="Vercel" width="40" height="40" />
              </div>
              <span className="text-sm font-medium mt-2">Vercel</span>
            </div>

            {/* Skill 5 */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-yellow-200 shadow font-bold text-lg">
                JS
              </div>
              <span className="text-sm font-medium mt-2">JavaScript</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-3xl mx-auto px-6 py-10">
        <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
          <h2 className="text-2xl font-bold mb-6">Contact Me</h2>
          <div className="flex justify-center gap-6">
            {/* WhatsApp */}
            <a
              href="https://wa.me/085803721579"
              target="_blank"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500 text-white shadow hover:bg-green-600 transition"
            >
              <img src="/WA.png" alt="WhatsApp" width="20" height="20" />
              <span>WhatsApp</span>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/secc.vdyl4/profilecard/?igsh=N3J6bm9sbnFzNzNo"
              target="_blank"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500 text-white shadow hover:bg-pink-600 transition"
            >
              <img src="/IG.png" alt="Instagram" width="20" height="20" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const EASE = [0.32, 0.72, 0, 1];
const DURATION = 0.3;

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const animationProps = {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: DURATION, ease: EASE },
  };

  return (
    <main className="bg-warm-white text-charcoal font-sans min-h-screen overflow-hidden selection:bg-terracotta selection:text-ivory">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center h-[72px] px-margin-mobile md:px-margin-desktop bg-ivory/90 backdrop-blur-md border-b border-warm-gray">
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-3">
            <img src="/images/Logo.png" alt="Rantang Logo" className="h-8 md:h-10 w-auto object-contain" />
            <span className="font-display text-heading text-terracotta tracking-tight">Rantangku</span>
          </a>
        </div>
        <div className="flex items-center">
          <a
            href="https://rantangku.id/login"
            className="bg-terracotta text-ivory font-semibold text-body px-6 py-3 rounded-btn hover:opacity-90 active:scale-[0.98] transition-all"
          >
            Masuk / Daftar
          </a>
        </div>
      </nav>

      {/* Hero Section (Asymmetric) */}
      <section ref={heroRef} className="pt-[160px] pb-section-gap px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto relative">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-gutter items-start">
          <div className="w-full lg:w-3/5 z-10 flex flex-col gap-8">
            <motion.h1
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION, ease: EASE }}
              className="font-display text-display-mobile md:text-[72px] lg:text-display text-charcoal leading-[1.05]"
            >
              Ubah dapur rumah jadi sumber penghasilan.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION, ease: EASE, delay: 0.1 }}
              className="text-body-lg text-warm-gray-text max-w-xl"
            >
              Tinggalkan kerumitan mencatat pesanan di WhatsApp. Rantang membantu penjual makanan UMKM mengelola Pre-Order, stok, dan pengiriman dari satu tempat.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION, ease: EASE, delay: 0.2 }}
            >
              <a
                href="https://rantangku.id/login"
                className="inline-block bg-terracotta text-ivory font-semibold text-body-lg px-8 py-4 rounded-btn hover:opacity-90 active:scale-[0.98] transition-all"
              >
                Mulai Berjualan
              </a>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: DURATION, ease: EASE, delay: 0.15 }}
            className="w-full lg:w-2/5 lg:mt-24 relative"
            style={{ y: shouldReduceMotion ? 0 : y }}
          >
            <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden border border-warm-gray shadow-2xl">
              <img
                src="/images/hero.png"
                alt="A home chef preparing a meal in a warm kitchen"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sticky Features Section */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-warm-white border-y border-warm-gray relative">
        <div className="max-w-max-width mx-auto">
          <div className="flex flex-col lg:flex-row gap-gutter relative">
            <div className="w-full lg:w-1/2 flex flex-col gap-24 py-12">
              <motion.div {...animationProps} className="flex flex-col gap-4">
                <h2 className="font-display text-display-mobile tracking-tight">Atur Pre-Order Tanpa Pusing</h2>
                <p className="text-body-lg text-warm-gray-text">Tentukan tanggal buka dan tutup PO. Platform akan secara otomatis mengelola hitung mundur dan mengumpulkan pesanan. Tidak ada lagi pesanan terlewat atau miskomunikasi dengan pelanggan.</p>
              </motion.div>
              
              <motion.div {...animationProps} className="flex flex-col gap-4">
                <h2 className="font-display text-display-mobile tracking-tight">Antrian Produksi Otomatis</h2>
                <p className="text-body-lg text-warm-gray-text">Setiap pesanan yang dibayar langsung masuk ke antrian produksi harian. Fokus pada proses memasak, bukan pada rekap manual dari layar chat.</p>
              </motion.div>

              <motion.div {...animationProps} className="flex flex-col gap-4">
                <h2 className="font-display text-display-mobile tracking-tight">Satu Link, Transaksi Cepat</h2>
                <p className="text-body-lg text-warm-gray-text">Bagikan Smart Order Link Anda di bio Instagram atau WhatsApp. Pembeli dapat memilih menu dan checkout dalam 60 detik tanpa perlu membuat akun.</p>
              </motion.div>
            </div>
            
            <div className="hidden lg:block w-1/2 relative">
              <div className="sticky top-32 h-[600px] w-full rounded-[32px] bg-ivory border border-warm-gray shadow-sm flex items-center justify-center p-12 overflow-hidden">
                  <div className="relative w-full h-full border border-warm-gray bg-warm-white rounded-card shadow-lg p-6 flex flex-col gap-4">
                    <div className="w-1/3 h-4 bg-warm-gray rounded-full" />
                    <div className="w-full h-24 bg-ivory border border-warm-gray rounded-btn" />
                    <div className="w-full h-24 bg-ivory border border-warm-gray rounded-btn" />
                    <div className="w-full h-24 bg-ivory border border-warm-gray rounded-btn" />
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seller Story */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-ivory border-b border-warm-gray">
        <div className="max-w-max-width mx-auto">
          <motion.div 
            {...animationProps}
            className="flex flex-col md:flex-row gap-12 items-center bg-warm-white p-8 md:p-16 rounded-[40px] border border-warm-gray"
          >
            <div className="w-full md:w-1/3 relative aspect-square rounded-full overflow-hidden border-8 border-ivory shadow-sm shrink-0">
              <img src="/images/seller.png" alt="Ibu Siti in her kitchen" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col gap-6">
              <span className="material-symbols-outlined text-terracotta text-6xl opacity-20" aria-hidden="true">format_quote</span>
              <p className="font-display text-subheading md:text-[32px] leading-tight text-charcoal tracking-tight">
                "Sejak menggunakan Rantang, saya bisa fokus memasak tanpa pusing mencatat pesanan satu per satu. Semuanya otomatis dari PO sampai pelanggan dapat update resi."
              </p>
              <div>
                <p className="font-semibold text-body-lg text-charcoal">Ibu Siti</p>
                <p className="text-warm-gray-text">Dapur Kuningan</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Giant CTA */}
      <section className="py-32 px-margin-mobile md:px-margin-desktop bg-terracotta text-ivory flex flex-col items-center justify-center text-center">
        <motion.div {...animationProps} className="flex flex-col items-center gap-8 max-w-4xl">
          <h2 className="font-display text-[48px] md:text-[80px] font-bold leading-[1] tracking-tighter text-ivory">
            Waktunya Dapurmu Naik Kelas.
          </h2>
          <a
            href="https://rantangku.id/login"
            className="bg-ivory text-terracotta font-semibold text-body-lg px-10 py-5 rounded-btn hover:scale-[1.02] active:scale-[0.98] transition-transform"
          >
            Gabung Seller Sekarang
          </a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-margin-mobile md:px-margin-desktop bg-charcoal text-warm-gray flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-display text-subheading text-ivory">Rantang</div>
        <p className="text-caption opacity-80">© 2026 Rantang. Food Commerce OS for Home Chefs.</p>
        <div className="flex gap-6">
          <a href="#" className="text-caption hover:text-ivory transition-colors">Privacy</a>
          <a href="#" className="text-caption hover:text-ivory transition-colors">Terms</a>
        </div>
      </footer>
    </main>
  );
}

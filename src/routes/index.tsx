import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import harga1 from "@/assets/ggs-harga-nataru-beauty-30-1-nail-rata.png.asset.json";
import harga2 from "@/assets/ggs-harga-nataru-beauty-30-2-hair-rata.png.asset.json";
import harga3 from "@/assets/ggs-harga-nataru-beauty-30-3-colour-rata.png.asset.json";
import harga4 from "@/assets/ggs-harga-nataru-beauty-30-4-treatment-rata.png.asset.json";
import harga5 from "@/assets/ggs-harga-nataru-beauty-30-5-massage-rata.png.asset.json";
import harga6 from "@/assets/ggs-harga-nataru-beauty-30-6-body-rata.png.asset.json";
import harga7 from "@/assets/ggs-harga-nataru-beauty-30-7-paket-anak-rata.png.asset.json";
import hargaCowok1 from "@/assets/ggs-harga-nataru-cowok-30-1-hair-cut-addition-rata.png.asset.json";
import hargaCowok2 from "@/assets/ggs-harga-nataru-cowok-30-2-styling-paket-rata.png.asset.json";
import beauty from "@/assets/ggs-feed-81-libur-tengah.png.asset.json";
import beautyBaru from "@/assets/ggs-beauty-libur-footer-polos.png.asset.json";
import promo from "@/assets/ggs-promo-nataru-jendela-tajam.png.asset.json";
import syarat from "@/assets/ggs-promo-weekend-syarat-reservasi-15.png.asset.json";
import reminder from "@/assets/ggs-reminder-promo-minggu-13-desember.png.asset.json";
import story from "@/assets/ggs-story-reservasi-nail-menyatu-halus.png.asset.json";
import kolab from "@/assets/ggs-beauty-cowok-libur-kolaborasi.png.asset.json";
import cowok from "@/assets/ggs-cowok-libur-latar-foto.png.asset.json";
import dokumentasi from "@/assets/ggs-beauty-dokumentasi-lembut.png.asset.json";
import majalah1 from "@/assets/ggs-beauty-majalah-lembut-01-nail.png.asset.json";
import majalah2 from "@/assets/ggs-beauty-majalah-lembut-02-hair.png.asset.json";
import majalah3 from "@/assets/ggs-beauty-majalah-lembut-03-pedicure-massage.png.asset.json";
import majalah4 from "@/assets/ggs-beauty-majalah-lembut-04-suasana-salon.png.asset.json";
import treatNails from "@/assets/ggs-beauty-treat-your-nails.png.asset.json";
import cbdCreambath from "@/assets/ggs-beauty-cbd-creambath-lega.png.asset.json";
import nailArt1 from "@/assets/ggs-beauty-nail-art-pita-01.png.asset.json";
import nailArt2 from "@/assets/ggs-beauty-nail-art-polka-02.png.asset.json";
import nailArt4 from "@/assets/ggs-beauty-nail-art-jam-buka-tajam-04.png.asset.json";
import videoNataru from "@/assets/ggs-promo-nataru-video-hd.mp4.asset.json";
import videoMajalah from "@/assets/ggs-beauty-hari-ini-grid.mp4.asset.json";
import storyPedicure from "@/assets/ggs-beauty-story-pedicure-full.png.asset.json";
import lokerBeauty from "@/assets/ggs-beauty-loker-terapis-papan-ai.png.asset.json";
import papan1 from "@/assets/ggs-beauty-papan-ruang-terapis-1.png.asset.json";
import papan2 from "@/assets/ggs-beauty-papan-ruang-terapis-2.png.asset.json";
import papan3 from "@/assets/ggs-beauty-papan-ruang-terapis-3.png.asset.json";
import papanNail from "@/assets/ggs-beauty-papan-ruang-nail-art-ilustrasi.png.asset.json";
import sopAturan from "@/assets/ggs-sop-karyawan-aturan-umum.png.asset.json";
import sopSambut from "@/assets/ggs-sop-karyawan-menyambut-pelanggan.png.asset.json";
import sopSapaan from "@/assets/ggs-sop-karyawan-kata-sapaan.png.asset.json";
import sopTanggung from "@/assets/ggs-sop-karyawan-tanggung-jawab-sanksi.png.asset.json";
import contactCenter from "@/assets/ggs-contact-center-beauty-barber.png.asset.json";
import { PakemCowok } from "@/components/pakem-cowok";
import { siapkanUnduhan, unduh } from "@/lib/unduh";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GGS — Poster Promo & Libur" },
      { name: "description", content: "Poster libur GGS Beauty dan GGS Cowok, buka kembali Sabtu, 12 Desember 2026." },
      { property: "og:title", content: "GGS — Poster Promo & Libur" },
      { property: "og:description", content: "Buka kembali Sabtu, 12 Desember 2026." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Poster = { label: string; src: string; file: string; alt: string; width?: number; height?: number; video?: { poster: string } };

const PROMO: Poster[] = [
  { label: "Poster Promo Nataru", src: promo.url, file: "ggs-promo-nataru-diskon-30-HD.png", alt: "GGS Beauty dan GGS Barber, promo Nataru (Natal & Tahun Baru) 14 – 31 Desember 2026: cewek dan cowok bertopi Santa keluar dari jendela berhias Natal di bawah tulisan NATARU berhias dekor Natal dan Tahun Baru, diskon 30% untuk treatment tertentu, wajib reservasi dengan full payment, tidak bisa dadakan" },
  { label: "Video Promo Nataru", src: videoNataru.url, file: "ggs-promo-nataru-video-HD.mp4", alt: "Video promo Nataru: Santa kecil memasang hiasan di tulisan NATARU, lalu jendela merah terbuka dan cewek-cowok bertopi Santa keluar melambai; berakhir sama dengan poster promo", video: { poster: promo.url } },
  { label: "Reminder Minggu", src: reminder.url, file: "ggs-reminder-promo-minggu-13-desember-HD.png", alt: "GGS Beauty dan GGS Barber, reminder promo weekend: besok Minggu, 13 Desember 2026, wajib reservasi, reservasi hari ini untuk treatment besok. Sudah reservasi promo berlaku, tanpa reservasi hanya diskon 15% dengan ketentuan dari admin" },
  { label: "Story Reservasi", src: story.url, file: "ggs-story-reservasi-minggu-13-HD.png", height: 3840, alt: "Story 9:16 GGS Beauty dan GGS Barber: jangan lupa reservasi buat besok ya, Minggu 13 Desember 2026, karena untuk dapatkan promo harus reservasi. Sudah reservasi promo berlaku, tanpa reservasi hanya diskon 15% dengan ketentuan dari admin" },
  { label: "Syarat Promo", src: syarat.url, file: "ggs-promo-weekend-syarat-booking-h1-HD.png", alt: "GGS Beauty dan GGS Barber, syarat promo weekend 12 – 13 Desember 2026: wajib booking H-1, sehari sebelum treatment. Sudah booking H-1 promo berlaku, datang tanpa reservasi hanya diskon 15% dengan ketentuan dari admin" },
];

const HARGA_BEAUTY: Poster[] = [
  { label: "Nail", src: harga1.url, file: "ggs-beauty-harga-promo-1-nail-HD.png", alt: "GGS Beauty harga promo Nataru 14 – 31 Desember 2026, Nail: harga normal dicoret dan harga diskon 30%, kuku asli polos dan kuku asli kaki 35.000, motif dan aksesoris tidak diskon" },
  { label: "Hair", src: harga2.url, file: "ggs-beauty-harga-promo-2-hair-HD.png", alt: "GGS Beauty harga promo Nataru 14 – 31 Desember 2026, Hair: Haircuts & Styling harga normal, tidak termasuk promo" },
  { label: "Colour", src: harga3.url, file: "ggs-beauty-harga-promo-3-colour-HD.png", alt: "GGS Beauty harga promo Nataru 14 – 31 Desember 2026, Colour: harga normal dicoret dan harga diskon 30%" },
  { label: "Treatment", src: harga4.url, file: "ggs-beauty-harga-promo-4-treatment-HD.png", alt: "GGS Beauty harga promo Nataru 14 – 31 Desember 2026, Treatment: harga normal dicoret dan harga diskon 30%" },
  { label: "Massage", src: harga5.url, file: "ggs-beauty-harga-promo-5-massage-HD.png", alt: "GGS Beauty harga promo Nataru 14 – 31 Desember 2026, Massage: harga normal dicoret dan harga diskon 30%" },
  { label: "Body", src: harga6.url, file: "ggs-beauty-harga-promo-6-body-HD.png", alt: "GGS Beauty harga promo Nataru 14 – 31 Desember 2026, Body: harga normal dicoret dan harga diskon 30%" },
  { label: "Paket & Anak", src: harga7.url, file: "ggs-beauty-harga-promo-7-paket-anak-HD.png", alt: "GGS Beauty harga promo Nataru 14 – 31 Desember 2026, Paket & Anak: Bundling Package harga normal (tidak termasuk promo), treatment anak diskon 30% kecuali potong rambut" },
];

const HARGA_COWOK: Poster[] = [
  { label: "Hair Cut & Addition", src: hargaCowok1.url, file: "ggs-cowok-harga-promo-1-hair-cut-addition-HD.png", alt: "GGS Barber harga promo Nataru 14 – 31 Desember 2026, Hair Cut dan Addition harga normal, tidak termasuk promo" },
  { label: "Styling & Paket", src: hargaCowok2.url, file: "ggs-cowok-harga-promo-2-styling-paket-HD.png", alt: "GGS Barber harga promo Nataru 14 – 31 Desember 2026, Hair Styling diskon 30% dengan harga normal dicoret, Paket Ekonomis harga normal, tidak termasuk promo" },
];

const LIBUR: Poster[] = [
  { label: "Cewek: Bingkai Kepang", src: beauty.url, file: "ggs-beauty-libur-hari-ini-HD.png", alt: "GGS Beauty: Hari Ini Libur dalam bingkai kepang pink, besok buka kembali Sabtu, 12 Desember 2026" },
  { label: "Cewek: Identitas Baru", src: beautyBaru.url, file: "ggs-beauty-libur-identitas-HD.png", alt: "GGS Beauty Salon & Spa: Hari Ini Libur dengan header dan footer pink, besok buka kembali Sabtu, 12 Desember 2026" },
  { label: "Bersama", src: kolab.url, file: "ggs-beauty-cowok-libur-kolaborasi-HD.png", alt: "Poster kolaborasi GGS Beauty dan GGS Barber: Hari Ini Libur, besok buka kembali Sabtu, 12 Desember 2026" },
  { label: "Cowok", src: cowok.url, file: "ggs-cowok-libur-hari-ini-HD.png", alt: "GGS Barber Hairstudio: Hari Ini Libur, besok buka kembali Sabtu, 12 Desember 2026" },
];

const CEWEK_TERBARU: Poster[] = [
  { label: "Loker Terapis Cewek", src: lokerBeauty.url, file: "ggs-beauty-loker-terapis-papan-ai.png", width: 1536, height: 2048, alt: "Poster AI loker GGS Beauty: terapis berblazer pink memegang papan Lowongan Kerja Terapis Cewek di pintu salon pink, sudut pandang rendah seperti contoh. Berpengalaman di salon dan spa, jujur, disiplin dan bertanggung jawab, ramah dan komunikatif, menjaga kebersihan diri dan area kerja, mampu bekerja sama dalam tim. Kirim CV via WhatsApp 0823-4277-7723." },
  { label: "Story Pedicure", src: storyPedicure.url, file: "ggs-beauty-story-pedicure-full-HD.png", height: 3840, alt: "Story 9:16 GGS Beauty: foto penuh karyawan bermasker hijau tosca dan blazer pink melakukan pedicure dengan alat bor kuku elektrik pada kaki pelanggan, tanpa bayangan atau gradasi di atas, dengan logo Beauty dan kontak asli; seluruh isi penting aman dalam crop kisi 3:4 untuk sampul feed" },
  { label: "CBD Creambath", src: cbdCreambath.url, file: "ggs-beauty-cbd-hair-mask-creambath-HD.png", alt: "GGS Beauty CBD Hair Mask & Creambath: rambut sehat, lembut dan berkilau; tangan memegang CBD Keratin Pro Daily Hair Mask di atas rambut cokelat panjang, manfaat menutrisi, melembutkan, melindungi dan mengurangi rambut rusak, Creambath start 80.000, logo bulat dan tulisan Beauty, pita footer asli tanpa kepang" },
  { label: "Treat Your Nails", src: treatNails.url, file: "ggs-beauty-treat-your-nails-HD.png", alt: "GGS Beauty Treat Your Nails: cari nail art yang pas untuk kamu, percayakan pada ahlinya; foto penuh kuku pink mengilap, label Hasil Tahan Lama, Trendy Design dan Suasana Relaks, promo mulai 35.000, logo bulat dan tulisan Beauty, pita footer asli tanpa kepang" },
  { label: "Nail Art 1", src: nailArt1.url, file: "ggs-beauty-nail-art-01-HD.png", alt: "GGS Beauty Nail Art slide 1: dua tangan dengan kuku merah marun cat eye dan motif pita merah pada kuku pink di atas nampan GGS Studio Beauty berserpihan emas dan alas pink berkilau, foto penuh sampai tepi, logo bulat dan tulisan Beauty, pita footer asli" },
  { label: "Nail Art 2", src: nailArt2.url, file: "ggs-beauty-nail-art-02-HD.png", alt: "GGS Beauty Nail Art slide 2: dua tangan dengan kuku pink lembut bermotif polka dot putih pada kuku telunjuk dan manis, memegang nampan resin GGS Studio Beauty berserpihan emas di atas alas manik pink, foto penuh sampai tepi, logo bulat dan tulisan Beauty, pita footer asli" },
  { label: "Nail Art 4", src: nailArt4.url, file: "ggs-beauty-nail-art-04-HD.png", alt: "GGS Beauty Nail Art slide 4: dua tangan dengan kuku pink metalik berkilau di atas nampan Beauty, foto penuh sampai tepi, tulisan We are open 09.00–21.00 di ruang kosong sebelah kiri tangan, logo bulat HD dan tulisan Beauty dengan garis tepi putih, pita footer asli" },
  { label: "Video Grid", src: videoMajalah.url, file: "ggs-beauty-hari-ini-grid.mp4", alt: "Video Hari Ini di GGS Beauty gaya grid: halaman Nail, Hair, Pedicure & Massage dan Suasana Salon berisi beberapa foto, bergeser seperti carousel dan berulang, dengan header dan footer GGS Beauty", video: { poster: dokumentasi.url } },
  { label: "Majalah 1: Nail", src: majalah1.url, file: "ggs-beauty-majalah-1-nail-HD.png", alt: "GGS Beauty gaya majalah, halaman 01 Nail: tiga foto dokumentasi layanan nail di salon, dengan header dan footer GGS Beauty" },
  { label: "Majalah 2: Hair", src: majalah2.url, file: "ggs-beauty-majalah-2-hair-HD.png", alt: "GGS Beauty gaya majalah, halaman 02 Hair: foto dokumentasi hair treatment dan hair styling, dengan header dan footer GGS Beauty" },
  { label: "Majalah 3: Pedicure & Massage", src: majalah3.url, file: "ggs-beauty-majalah-3-pedicure-massage-HD.png", alt: "GGS Beauty gaya majalah, halaman 03 Pedicure & Massage: foto dokumentasi pedicure dan massage, dengan header dan footer GGS Beauty" },
  { label: "Majalah 4: Suasana Salon", src: majalah4.url, file: "ggs-beauty-majalah-4-suasana-salon-HD.png", alt: "GGS Beauty gaya majalah, halaman 04 Suasana Salon: foto ruang tunggu dan meja nail, dengan header dan footer GGS Beauty" },
  { label: "Dokumentasi Hari Ini", src: dokumentasi.url, file: "ggs-beauty-dokumentasi-hari-ini-HD.png", alt: "Hari Ini di GGS Beauty, Sabtu, 12 Desember 2026: header dan footer GGS Beauty dengan enam foto dokumentasi salon tanpa bingkai, nail, hair treatment, hair styling, pedicure, massage, dan ruang tunggu" },
];

const CONTACT: Poster[] = [
  { label: "Contact Center", src: contactCenter.url, file: "ggs-contact-center-beauty-barber-HD.png", alt: "Contact Center GGS Beauty dan GGS Barber: kode QR WhatsApp, GGS Beauty WA 0823-4277-7723 Instagram @ggsbeauty.hair.co, GGS Barber WA 0813-3335-9200 Instagram @hairstudio.ggs.grt" },
];

const PAPAN: Poster[] = [
  { label: "Ruang Terapis 1", src: papan1.url, file: "ggs-beauty-papan-ruang-terapis-1-HD.png", width: 3543, height: 1417, alt: "Papan pintu GGS Beauty Salon & Spa: Ruang Terapis 1, ukuran cetak 30 × 12 cm, logo Beauty di kiri dan nomor ruangan dalam lingkaran di kanan" },
  { label: "Ruang Terapis 2", src: papan2.url, file: "ggs-beauty-papan-ruang-terapis-2-HD.png", width: 3543, height: 1417, alt: "Papan pintu GGS Beauty Salon & Spa: Ruang Terapis 2, ukuran cetak 30 × 12 cm, logo Beauty di kiri dan nomor ruangan dalam lingkaran di kanan" },
  { label: "Ruang Terapis 3", src: papan3.url, file: "ggs-beauty-papan-ruang-terapis-3-HD.png", width: 3543, height: 1417, alt: "Papan pintu GGS Beauty Salon & Spa: Ruang Terapis 3, ukuran cetak 30 × 12 cm, logo Beauty di kiri dan nomor ruangan dalam lingkaran di kanan" },
  { label: "Ruang Nail Art", src: papanNail.url, file: "ggs-beauty-papan-ruang-nail-art-HD.png", width: 3543, height: 1417, alt: "Papan pintu GGS Beauty Salon & Spa: Ruang Nail Art, ukuran cetak 30 × 12 cm, logo Beauty di kiri dan ilustrasi tangan berkuku merah muda di kanan" },
];

const SOP: Poster[] = [
  { label: "Aturan Umum Karyawan", src: sopAturan.url, file: "ggs-sop-karyawan-aturan-umum-A4.png", width: 2480, height: 3508, alt: "SOP karyawan GGS Beauty dan GGS Barber ukuran A4: aturan umum salon, ruang terapis wajib steril (dilarang tidur dan menunggu di ruang terapis), tempat menunggu di ruang tengah atau di depan, dan kebersihan" },
  { label: "Menyambut Pelanggan", src: sopSambut.url, file: "ggs-sop-karyawan-menyambut-pelanggan-A4.png", width: 2480, height: 3508, alt: "SOP menyambut pelanggan GGS Beauty dan GGS Barber ukuran A4: langkah untuk semua karyawan, lalu per divisi Resepsionis/Kasir, Capster, Terapis, Hairstylist dan Nail Artist, serta salam saat pelanggan pulang" },
  { label: "Kata-kata Sapaan", src: sopSapaan.url, file: "ggs-sop-karyawan-kata-sapaan-A4.png", width: 2480, height: 3508, alt: "SOP kata-kata sapaan GGS ukuran A4: terapis sebelum memulai terapi; nail artist menanyakan model, cat, dan memastikan harga promo atau tidak sebelum pasang kuku; hairstylist menanyakan model dan memastikan sudah sesuai; colouring menanyakan warna dan contoh, tes di ujung rambut dulu, baru dicat keseluruhan bila sudah sesuai" },
  { label: "Tanggung Jawab & Sanksi", src: sopTanggung.url, file: "ggs-sop-karyawan-tanggung-jawab-sanksi-A4.png", width: 2480, height: 3508, alt: "SOP karyawan GGS Beauty dan GGS Barber ukuran A4: tanggung jawab pekerjaan (tugas sesuai posisi, tidak memilih-milih pekerjaan, membantu rekan kerja, peralatan dan area kerja bersih, tidak membiarkan pelanggan menunggu tanpa kepastian), larangan selama jam kerja (main HP saat melayani, tidur atau bermalas-malasan, bergosip atau bertengkar), serta sanksi bertahap: teguran lisan, teguran tertulis, surat peringatan, evaluasi dan pembinaan, tindakan lanjutan" },
];

const GROUPS = [
  { label: "Promo Bersama", posters: PROMO },
  { label: "Harga Beauty", posters: HARGA_BEAUTY },
  { label: "Harga Cowok", posters: HARGA_COWOK },
  { label: "Hari Ini Libur", posters: LIBUR },
  { label: "Pakem Cowok", posters: [] },
  { label: "Cewek Terbaru", posters: CEWEK_TERBARU },
  { label: "Contact Center", posters: CONTACT },
  { label: "Papan Ruangan", posters: PAPAN },
  { label: "SOP Karyawan", posters: SOP },
];

const selectClass =
  "w-full appearance-none rounded-xl border border-rose/25 bg-paper bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 12 8%22%3E%3Cpath d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%23b4536b%22 stroke-width=%221.6%22 stroke-linecap=%22round%22/%3E%3C/svg%3E')] bg-[length:12px] bg-[right_14px_center] bg-no-repeat py-2.5 pl-4 pr-10 text-sm font-semibold text-ink shadow-sm outline-none transition focus:border-rose";

function Index() {
  const [group, setGroup] = useState(0);
  const [slide, setSlide] = useState(0);
  const posters = GROUPS[group]?.posters ?? PROMO;
  const p = posters[slide] ?? posters[0];
  const isPakem = group === 4;
  const groupVideo = posters.find((x) => x.video);
  const imageSrc = p && !isPakem ? p.src : null;
  useEffect(() => {
    // Phones save through the share sheet, which needs the file ready before the tap.
    if (imageSrc && window.matchMedia("(pointer: coarse)").matches) siapkanUnduhan(imageSrc).catch(() => {});
  }, [imageSrc]);
  if (!p && !isPakem) return null;
  return (
    <main className="flex min-h-screen flex-col items-center gap-4 bg-background p-4 py-6">
      <div className="flex w-full max-w-[540px] flex-col gap-2 sm:flex-row">
        <label className="flex-1">
          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-ink/50">Jenis poster</span>
          <select
            aria-label="Jenis poster"
            value={group}
            onChange={(e) => { setGroup(Number(e.target.value)); setSlide(0); }}
            className={selectClass}
          >
            {GROUPS.map((g, i) => (
              <option key={g.label} value={i}>{g.label}</option>
            ))}
          </select>
        </label>
        {!isPakem && <label className="flex-1">
          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-ink/50">Slide</span>
          <select
            aria-label="Slide"
            value={slide}
            onChange={(e) => setSlide(Number(e.target.value))}
            className={selectClass}
          >
            {posters.map((x, i) => (
              <option key={x.label} value={i}>{x.label}</option>
            ))}
          </select>
        </label>}
      </div>
      {isPakem ? <PakemCowok /> : p && <section className="flex w-full max-w-[540px] flex-col items-center gap-4">
        {p.video ? (
          <video key={p.src} src={p.src} poster={p.video.poster} aria-label={p.alt} controls loop playsInline preload="metadata" className="aspect-[3/4] w-full bg-paper shadow-poster" />
        ) : (
          <img key={p.src} src={p.src} alt={p.alt} width={p.width ?? 2160} height={p.height ?? 2880} fetchPriority="high" className="h-auto w-full shadow-poster" />
        )}
        <button
          type="button"
          onClick={() => unduh(p.src, p.file)}
          className="rounded-full bg-rose px-7 py-3 font-semibold text-paper shadow-poster transition hover:opacity-90"
        >
          {p.video ? `Download ${p.label} (MP4${p.label.includes("Nataru") ? ", 2160 × 2880 HD" : ""})` : `Download PNG ${p.label} (${p.width ?? 2160} × ${p.height ?? 2880}, HD)`}
        </button>
        <p className="hidden text-center text-xs text-ink/60 [@media(pointer:coarse)]:block">
          Di HP: tekan tombol, lalu pilih <b>{p.video ? "Simpan Video" : "Simpan Gambar"}</b> supaya masuk Galeri.
        </p>
        {groupVideo && !p.video && (
          <button
            type="button"
            onClick={() => unduh(groupVideo.src, groupVideo.file)}
            className="rounded-full border border-rose/40 bg-paper px-7 py-3 font-semibold text-rose shadow-sm transition hover:bg-rose/5"
          >
            Download {groupVideo.label} (MP4)
          </button>
        )}
      </section>}
    </main>
  );
}

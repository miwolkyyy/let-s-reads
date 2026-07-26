import { Caramel } from "next/font/google";

const caramel = Caramel({
  weight: "400",
});

function HomPage() {
  return (
    <div
      id="home"
      className="hero min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url(bg1.jpg)",
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content w-full text-white text-center bg-linear-to-b from-transparent to-base-200 p-10 ">
        <div className="h-screen flex flex-col justify-center items-start">
          <h1 className={`text-5xl font-bold ${caramel.className}`}>Let's reads</h1>
          <h2 className="text-2xl font-semibold text-start">Akses Buku Favoritmu Tanpa Bikin Kantong Bolong.</h2>
          <p className="text-sm text-start">
            Bosan pengen baca buku baru tapi budget terbatas? Atau punya tumpukan buku di rumah yang cuma berdebu? Kami hadir untuk menghubungkan para pecinta buku melalui layanan Jual, Beli, dan Sewa yang paling fleksibel!
          </p>
          <a href="#services" className="btn btn-base-200 px-4 py-1.5 rounded-md border active:px-5 active:bg-white/10 transition-all scroll-smooth mx-auto mt-4">
            Get Started
          </a>
        </div>
      </div>
    </div>
  );
}

export default HomPage;

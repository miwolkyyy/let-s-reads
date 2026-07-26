function Produk() {
  return (
    <>
      <div className="w-full" id="services">
        <div className="flex flex-row items-start bg-base-200 px-6 py-8 gap-3 justify-center">
          <div className="space-y-3 ">
            <h2 className="text-3xl font-bold text-me uppercase text-center">jual beli buku bekas</h2>
            <ul className="list-disc px-1.5">
              <li>
                <p className="font-bold text-black/65">Dapatkan koleksi buku terlengkap dari berbagai genre dengan harga terjangkau.</p>
              </li>
              <li>
                <p className="font-bold text-black/65">Dapatkan koleksi buku terlengkap dari berbagai genre dengan harga terjangkau.</p>
              </li>
              <li>
                <p className="font-bold text-black/65">Ubah tumpukan buku layak baca yang menganggur di rak menjadi uang tunai.</p>
              </li>
              <li>
                <p className="font-bold text-black/65">Proses mudah, transparan, dan langsung terhubung dengan sesama pembaca..</p>
              </li>
            </ul>
          </div>
          <figure className="w-86 hidden md:block">
            <img src="avatar/buy.png" className="bg-transparent rounded-box" alt="" />
          </figure>
        </div>
        <div className="flex flex-row items-start bg-linear-to-b from-base-200 to-transparent px-6 py-8 gap-6 justify-center">
          <figure className="w-86 hidden md:block">
            <img src="avatar/rent.png" className="rounded-box bg-transparent" alt="" />
          </figure>
          <div className="space-y-3 ">
            <h2 className="text-3xl font-bold text-me uppercase text-center">jual beli buku bekas</h2>

            <ul className="list-disc px-1.5">
              <li>
                <p className="font-bold text-black/65">Dapatkan koleksi buku terlengkap dari berbagai genre dengan harga terjangkau.</p>
              </li>
              <li>
                <p className="font-bold text-black/65">Dapatkan koleksi buku terlengkap dari berbagai genre dengan harga terjangkau.</p>
              </li>
              <li>
                <p className="font-bold text-black/65">Ubah tumpukan buku layak baca yang menganggur di rak menjadi uang tunai.</p>
              </li>
              <li>
                <p className="font-bold text-black/65">Proses mudah, transparan, dan langsung terhubung dengan sesama pembaca..</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default Produk;

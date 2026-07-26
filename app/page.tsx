import HomPage from "./components/HomPage";
import Services from "./components/services";
import Produk from "./components/Produk";
import Testimoni from "./components/testimoni";


export default function Home() {
  return (
    <>
      <HomPage />
      <Produk />
      <Services />
      <Testimoni />
    </>
  );
}

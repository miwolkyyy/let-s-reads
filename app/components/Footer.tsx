import React from "react";
import { FaBookOpen, FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <>
      <footer className="footer footer-horizontal footer-center bg-base-300 p-10 text-base-200">
        <aside>
          <FaBookOpen size={75} />
          <p className="font-bold ">Siap Menikmati Petualangan Barumu?</p>
          <p>Ribuan judul buku menarik sudah menunggumu. Mulai baca, sewa, atau jual bukumu hari ini juga!</p>
        </aside>
        <nav>
          <div className="grid grid-flow-col gap-4">
            <a>
              <FaFacebookF size={25} />
            </a>
            <a>
              <FaInstagram size={25} />
            </a>
            <a>
              <FaTwitter size={25} />
            </a>
          </div>
        </nav>
      </footer>
    </>
  );
}

export default Footer;

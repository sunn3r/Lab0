'use client';

import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function ContactPage() {
  return (
    <section className="container">
      <h1>My contact</h1>
      <div className="card">
        <h2>ข้อมูลติดต่อ</h2>
        <ul>
          <li><strong>อีเมล:</strong> </li>
          <li><strong>เบอร์โทร:</strong> </li>
          <li><strong>ที่อยู่:</strong> </li>
        </ul>
      </div>
      <div className="card">
        <h2>โซเชียลมีเดีย</h2>
        <ul>
          <li>
            <a href="//" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "18px" }}>
              <FaFacebook size={40} /> Facebook
            </a>
          </li>
          <li>
            <a href="//" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "18px" }}>
              <FaInstagram size={40} /> Instagram
            </a>
          </li>
          <li>
            <a href="//" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "18px" }}>
              <FaLinkedin size={40} /> LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
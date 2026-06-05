import "./App.css";

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">Nurul Fadhillah</div>

        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-left">
          <h1>Nurul Fadhillah</h1>

          <h3>
            Customer Service • Financial Administration • Project Management
          </h3>

          <p>
            Profesional yang memiliki pengalaman dalam pelayanan pelanggan,
            administrasi keuangan, audit vendor, monitoring operasional,
            serta analisis marketing.
          </p>

          <div className="buttons">
            <button>Contact Me</button>
            <button className="secondary">Download CV</button>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
            alt="profile"
          />
        </div>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>

        <div className="card">
          <p>
            Saat ini bekerja sebagai Customer Service dan memiliki pengalaman
            dalam pengelolaan keuangan proyek, audit vendor, pengawasan
            operasional, serta koordinasi tim lintas divisi.
          </p>

          <div className="about-grid">
            <div>✓ Financial Administration</div>
            <div>✓ Budget Planning</div>
            <div>✓ Vendor Audit</div>
            <div>✓ Marketing Analysis</div>
            <div>✓ Project Management</div>
            <div>✓ Communication Skills</div>
          </div>
        </div>
      </section>

      <section id="experience" className="section">
        <h2>Experience</h2>

        <div className="timeline">

          <div className="timeline-item">
            <h3>Customer Service</h3>
            <span>Bank Central Asia</span>
            <p>
              Memberikan pelayanan pelanggan dan membantu proses administrasi
              secara profesional.
            </p>
          </div>

          <div className="timeline-item">
            <h3>Bendahara Proyek</h3>
            <span>Proyek Pemberdayaan Manusia</span>
            <p>
              Mengelola anggaran proyek, menyusun laporan keuangan,
              serta mengatur strategi pengeluaran.
            </p>
          </div>

          <div className="timeline-item">
            <h3>Freelance</h3>
            <span>PT Keranjang Sukses Indonesia</span>
            <p>
              Membantu audit vendor, monitoring CCTV,
              serta pengawasan aktivitas sales dan marketing.
            </p>
          </div>

          <div className="timeline-item">
            <h3>Editor Proyek</h3>
            <span>Proyek Pembuatan Pupuk Alami</span>
            <p>
              Menyunting naskah, berkoordinasi dengan tim,
              dan memastikan kualitas materi ilmiah.
            </p>
          </div>

        </div>
      </section>

      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills">

          <div className="skill-card">
            Microsoft Office
          </div>

          <div className="skill-card">
            Google Workspace
          </div>

          <div className="skill-card">
            Financial Audit
          </div>

          <div className="skill-card">
            Budget Management
          </div>

          <div className="skill-card">
            Project Management
          </div>

          <div className="skill-card">
            Marketing Analysis
          </div>

          <div className="skill-card">
            Communication
          </div>

          <div className="skill-card">
            Time Management
          </div>

        </div>
      </section>

      <section className="section">
        <h2>Achievements</h2>

        <div className="achievement-grid">

          <div className="achievement">
            <h3>15+ Vendors</h3>
            <p>Berpartisipasi dalam proses audit vendor.</p>
          </div>

          <div className="achievement">
            <h3>20+ CCTV Points</h3>
            <p>Mengawasi operasional perusahaan.</p>
          </div>

          <div className="achievement">
            <h3>Project Finance</h3>
            <p>Mengelola transaksi dan laporan proyek.</p>
          </div>

          <div className="achievement">
            <h3>Marketing Monitoring</h3>
            <p>Membantu evaluasi kampanye pemasaran.</p>
          </div>

        </div>
      </section>

      <section className="section">
        <h2>Personal Interests</h2>

        <div className="interest-grid">

          <div className="interest">
            🍞
            <h3>Culinary Explorer</h3>
            <p>Suka mencoba makanan viral dan pengalaman kuliner baru.</p>
          </div>

          <div className="interest">
            🎬
            <h3>Movie Enthusiast</h3>
            <p>Menyukai film action dan Marvel Cinematic Universe.</p>
          </div>

          <div className="interest">
            ⭐
            <h3>Favorite Actor</h3>
            <p>Charlie Cox.</p>
          </div>

        </div>
      </section>

      <section className="quote">
        <h2>"I can do this all day."</h2>
        <p>— Captain America</p>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>

        <div className="contact-card">
          <p>📧 nfadhillah234@gmail.com</p>
          <p>📱 +6289660843389</p>
          <p>💼 Nurul Fadhillah</p>
          <p>📍 Indonesia</p>
        </div>
      </section>

      <footer>
        © 2026 Nurul Fadhillah Portfolio
      </footer>
    </>
  );
}

export default App;
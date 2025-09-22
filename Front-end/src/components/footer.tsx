//import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import "./footer.css"; 
import Facebook from "../assets/img/bxl-facebook-circle.svg";
import Instagram from "../assets/img/bxl-instagram-alt.svg";
import Watssap from "../assets/img/whatsapp-svgrepo-com.svg";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
       <div className="footer-section">
          <h3>Skill Club</h3>
          <p>
            Transformando o futuro através da tecnologia e educação. Desenvolva suas habilidades com os melhores cursos e soluções tecnológicas do mercado.
          </p>
        </div>

        <div className="footer-section">
          <h3>Links Rápidos</h3>
          <a href="#inicio">Início</a>
          <a href="#servicos">Serviços</a>
          <a href="#cursos">Cursos</a>
          <a href="#parceiros">Parceiros</a>
        </div>

        <div className="footer-section">
          <h3>Redes Sociais</h3>
          <div className="social-links">
            
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
            <img className="social_img" src={Facebook}/> Facebook
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <img className="social_img" src={Instagram}/>
              Instagram
            </a>
            <a href="https://wa.me/244999999999" target="_blank" rel="noreferrer">
            <img className="social_img" src={Watssap}/>
              Watssap
            </a>
          </div>
        </div>
      </div>

      <div className="allrights">
        <p>&copy; 2025 Skill Club . Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

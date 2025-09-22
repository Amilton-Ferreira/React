import React from "react";
import "./index.css";
import Footer from "./components/footer";

 const App: React.FC = () => {
  
  return (
    <div className="Div_Body">

      <header className="header">
        
        <nav className="nav">
            <a href="#" className="logo">Skill Club</a>
            <ul className="nav-links">
                <li><a href="#inicio">Início</a></li>
                <li><a href="#servicos">Serviços</a></li>
                <li><a href="#cursos">Cursos</a></li>
                <li><a href="#parceiros">Parceiros</a></li>
            </ul>
            <div className="auth-buttons">
                <a href="#inscrever" className="btn btn-primary">Inscrever-se</a>
            </div>
         
        </nav>

      </header>

        <section id="inicio" className="hero">
            <div className="hero-content">
                <h1>Skill Club</h1>
                <p id="paragrafo">Transformando o futuro através da tecnologia e educação. Desenvolva suas habilidades com os melhores cursos e soluções tecnológicas do mercado.</p>
                <a href="#cursos" className="btn btn-primary">Explorar Cursos</a>
                <a href="#inscrever" className="btn btn-secondary">Inscrever-se</a>
            </div>
        </section>
        
     <section id="servicos" className="section">
        <h2 className="fade-in">Nossos Serviços</h2>
        <div className="grid">
            <div className="card fade-in">
                <h3>Desenvolvimento Web</h3>
                <p>Criamos sites e aplicações web modernas, responsivas e otimizadas para performance e SEO.</p>
                <a href="#" className="btn btn-primary">Saiba Mais</a>
            </div>
            <div className="card fade-in">
                <h3>Consultoria em TI</h3>
                <p>Orientação especializada para transformação digital e otimização de processos tecnológicos.</p>
                <a href="#" className="btn btn-primary">Saiba Mais</a>
            </div>
            <div className="card fade-in">
                <h3>Suporte Técnico</h3>
                <p>Suporte 24/7 para manutenção e resolução de problemas em sistemas e infraestrutura.</p>
                <a href="#" className="btn btn-primary">Saiba Mais</a>
            </div>
            <div className="card fade-in">
                <h3>Cloud Computing</h3>
                <p>Migração e gerenciamento de infraestrutura em nuvem para maior escalabilidade e segurança.</p>
                <a href="#" className="btn btn-primary">Saiba Mais</a>
            </div>
        </div>
    </section>

    <section id="cursos" className="section">
        <h2 className="fade-in">Cursos Disponiveis</h2>
        <div className="grid">
            <div className="card fade-in">
                <h3>Desenvolvimento Full Stack</h3>
                <p><strong>Formador:</strong> João Silva - 8 anos de experiência<br></br>
                <strong>Tecnologias:</strong> React, Node.js, MongoDB, Express<br></br>
                <strong>Duração:</strong> 6 meses | <strong>Modalidade:</strong> Online
                </p>
            </div>
            <div className="card fade-in">
                <h3>Data Science & Machine Learning</h3>
                <p><strong>Formador:</strong> Maria Santos - PhD em Ciência de Dados<br></br>
                <strong>Tecnologias:</strong> Python, TensorFlow, Pandas, Scikit-learn<br></br>
                <strong>Duração:</strong> 4 meses | <strong>Modalidade:</strong> Híbrida
                </p>
            </div>
            <div className="card fade-in">
                <h3>DevOps e Cloud</h3>
                <p><strong>Formador:</strong> Carlos Oliveira - Certificado AWS<br></br>
                <strong>Tecnologias:</strong> Docker, Kubernetes, AWS, Jenkins<br></br>
                <strong>Duração:</strong> 3 meses | <strong>Modalidade:</strong> Presencial
                </p>
            </div>
            <div className="card fade-in">
                <h3>Mobile Development</h3>
                <p><strong>Formador:</strong> Ana Costa - Desenvolvedora Senior<br></br>
                <strong>Tecnologias:</strong> React Native, Flutter, Swift, Kotlin<br></br>
                <strong>Duração:</strong> 5 meses | <strong>Modalidade:</strong> Online
                </p>
            </div>
        </div>
    </section>

    <section id="parceiros" className="section">
        <h2 className="fade-in">Nossos Parceiros</h2>
        <div className="grid">
            <div className="card fade-in">
                <h3>TechCorp Solutions</h3>
                <p>Parceria estratégica em desenvolvimento de software empresarial e consultoria em transformação digital.</p>
            </div>
            <div className="card fade-in">
                <h3>CloudMax Services</h3>
                <p>Especialistas em infraestrutura em nuvem e serviços de hosting de alta performance.</p>
            </div>
            <div className="card fade-in">
                <h3>EduTech Platform</h3>
                <p>Plataforma líder em educação online, fornecendo tecnologia para nossos cursos.</p>
            </div>
            <div className="card fade-in">
                <h3>Innovation Labs</h3>
                <p>Centro de pesquisa e desenvolvimento em inteligência artificial e machine learning.</p>
            </div>
        </div>
    </section>

    <section id="inscrever" className="section">
        <h2 className="fade-in">Se inscreva num dos nossos cursos</h2>
        <div className="form-container fade-in">
            <form id="contactForm">
                <div className="form-group">
                    <label>Nome Completo</label>
                    <input type="text" id="nome" name="nome" required/>
                </div>
                <div className="form-group">
                    <label>E-mail</label>
                    <input type="email" id="email" name="email" required/>
                </div>
                <div className="form-group">
                    <label>Telefone</label>
                    <input type="tel" id="telefone" name="telefone" required/>
                </div>
                <div className="form-group">
                    <label>Curso de Interesse</label>
                    <select id="interesse" name="interesse" required>
                        <option value="">Selecione uma opção</option>
                        <option value="Desenvolvimento Full Stack">Desenvolvimento Full Stack</option>
                        <option value="Data Science & Machine Learning">Data Science & Machine Learning</option>
                        <option value="DevOps e Cloud">DevOps e Cloud</option>
                        <option value="Mobile Development">Mobile Development</option>
                    </select>
                </div>
            </form>
        </div>
    </section>

   <Footer/>

    </div>
  );
  
};

  export default App;
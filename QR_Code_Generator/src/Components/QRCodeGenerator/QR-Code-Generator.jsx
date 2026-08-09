import { useState } from "react";

import './style.css'

import QRCode from "react-qr-code";

export default function QrCodeGenerator() {
  //Variavel do codigo QR
  const [qrCode, setQrCode] = useState("");
  //Variavel do input
  const [input, setInput] = useState("");

  //Gerar codigo QR
  function handleGenerateQrCode() {
    //Valor setado no input
    setInput("");
    //Valor setado no codigo QR atraves do input
    setQrCode(input);
  }

  return (
    <>
    <div className="container">
      <h1>Gerador de Codigo QR</h1>
      <div>
        <input
          //Evento para mudar o valor do input
          onChange={(e) => setInput(e.target.value)}
          type="text"
          name="qr-code"
          //Valor do input
          value={input}
          placeholder="Coloque o seu valor aqui"
        />
        <button
          //Botão inicia desabilitado
          disabled={input && input.trim() !== "" ? false : true}
          //Chamar evento Gerar codigo QR ao clicar no botão
          onClick={handleGenerateQrCode}
        >
          Gerar
        </button>
      </div>
      <div>
        {/*Codigo QR na tela*/}
        <QRCode id="qr-code-value" value={qrCode} size={400} bgColor="#fff" />
      </div>
      </div>
    </>
  );
}

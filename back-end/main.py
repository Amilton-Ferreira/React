from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
import database,models,schemas,crud
import smtplib
from email.mime.text import MIMEText

from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY")
print("Chave secreta carregada:", SECRET_KEY)


app = FastAPI()

# permitir origens específicas (ex: frontend rodando em Vite)
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,          # libera apenas esses domínios
    allow_credentials=True,
    allow_methods=["*"],            # libera todos os métodos (GET, POST, PUT, DELETE, etc)
    allow_headers=["*"],            # libera todos os headers
)

# Criar tabelas
models.Base.metadata.create_all(bind=database.engine)

# Dependência para pegar sessão do banco
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Função para enviar email
def send_email(contact: schemas.ContactCreate):
    sender = os.getenv("EMAIL_USER")
    password = os.getenv("EMAIL_PASSWORD")
    receiver = os.getenv("EMAIL_RECEIVER")
    print("[DEBUG] Preparando mensagem de e-mail...")
    msg = MIMEText(
        f"Novo contato recebido:\n\n"
        f"Nome: {contact.name}\n"
        f"E-mail: {contact.email}\n"
        f"Telefone: {contact.phone}\n"
        f"Curso: {contact.course}\n"
        f"Mensagem: {contact.message}"
    )
    msg["Subject"] = "Novo Contato - Centro de Formação"
    msg["From"] = sender
    msg["To"] = receiver
    print(f"[DEBUG] Enviando e-mail de {sender} para {receiver}...")
    with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=10) as server:
        server.login(sender, password)
        server.sendmail(sender, receiver, msg.as_string())
    print("[DEBUG] E-mail enviado com sucesso!")
# Rota para criar contato
@app.post("/contacts/")
def create_contact(contact: schemas.ContactCreate, db: Session = Depends(get_db)):
    try:
        print("[DEBUG] Recebido contato, salvando no banco de dados...")
        db_contact = crud.create_contact(db, contact)

        print("[DEBUG] Contato salvo no banco. Enviando e-mail...")
        send_email(contact)

        print("[DEBUG] Processo finalizado. Respondendo ao frontend.")
        return {
            "success": True,
            "message": "✅ Contato registrado com sucesso! Em breve o centro entrará em contato."
        }

    except Exception as e:
        print("[ERRO] Falha ao processar contato:", e)
        return {
            "success": False,
            "message": "❌ Ocorreu um erro ao registrar o contato. Por favor, tente novamente mais tarde."
        }

from sqlalchemy.orm import Session
from . import database, models, schemas, crud

def create_contact(db: Session, contact: schemas.ContactCreate):
    db_contact = models.Contact(
        name=contact.name,
        email=contact.email,
        phone=contact.phone,
        course=contact.course,
        message=contact.message
    )
    db.add(db_contact)
    db.commit()
    db.refresh(db_contact)
    return db_contact


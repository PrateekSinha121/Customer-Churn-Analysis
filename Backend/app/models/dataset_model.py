from datetime import datetime
from app.extensions import db


class Dataset(db.Model):
    """
    Dataset model for storing uploaded datasets and metadata.
    Used for churn analysis and ML predictions.
    """
    __tablename__ = "datasets"

    id = db.Column(db.Integer, primary_key=True)

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    # File Information
    filename = db.Column(
        db.String(255),
        nullable=False
    )  # Stored file name

    original_name = db.Column(
        db.String(255),
        nullable=False
    )  # Uploaded file name

    file_path = db.Column(
        db.Text,
        nullable=False
    )

    file_type = db.Column(
        db.String(10),
        nullable=False
    )  # csv / xlsx

    # Dataset Metadata
    num_rows = db.Column(db.Integer)
    num_columns = db.Column(db.Integer)

    uploaded_at = db.Column(
        db.DateTime,
        default=datetime.utcnow,
        nullable=False
    )

    # Relationship with User
    user = db.relationship(
        "User",
        back_populates="datasets",
        lazy=True
    )

    # Serialization
    def to_dict(self) -> dict:
        """Convert dataset object to dictionary."""
        return {
            "id": self.id,
            "user_id": self.user_id,
            "filename": self.filename,
            "original_name": self.original_name,
            "file_path": self.file_path,
            "file_type": self.file_type,
            "num_rows": self.num_rows,
            "num_columns": self.num_columns,
            "uploaded_at": self.uploaded_at.isoformat(),
        }

    # Representation
    def __repr__(self) -> str:
        return f"<Dataset {self.original_name}>"
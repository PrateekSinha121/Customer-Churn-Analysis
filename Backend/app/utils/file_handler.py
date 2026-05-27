import os
import uuid
from werkzeug.utils import secure_filename

ALLOWED_EXTENSIONS = {"csv", "xlsx"}


def allowed_file(filename):
    if not filename or "." not in filename:
        return False
    ext = filename.rsplit(".", 1)[1].lower()
    return ext in ALLOWED_EXTENSIONS


def generate_unique_filename(filename):
    ext = filename.rsplit(".", 1)[1].lower()
    return f"{uuid.uuid4().hex}.{ext}"


def save_file(file, upload_folder):
    if not allowed_file(file.filename):
        return None, "Only CSV and XLSX files are allowed"

    filename = secure_filename(file.filename)
    unique_name = generate_unique_filename(filename)

    file_path = os.path.abspath(os.path.join(upload_folder, unique_name))
    file.save(file_path)

    return {
        "filename": unique_name,
        "original_name": filename,
        "file_path": file_path,
        "file_type": filename.rsplit(".", 1)[1].lower()
    }, None


def delete_file(file_path: str):
    try:
        if os.path.exists(file_path):
            os.remove(file_path)
            return True
        return False
    except Exception:
        return False
import os, uuid, io, requests, filetype
from PIL import Image
from django.conf import settings

ALLOWED_EXT = {"jpg","jpeg","png","webp"}
ALLOWED_MIME = {"image/jpeg","image/png","image/webp"}

def _ensure_dir(path: str):
    os.makedirs(path, exist_ok=True)

def _gen_name(ext: str) -> str:
    return f"{uuid.uuid4().hex}.{ext}"

def _normalize_and_save(pil_img: Image.Image, dest_dir: str) -> str:
    # limit max side to ~1600px to keep size under control
    pil_img = pil_img.convert("RGB")
    w, h = pil_img.size
    if max(w, h) > 1600:
        scale = 1600 / max(w, h)
        pil_img = pil_img.resize((int(w*scale), int(h*scale)))
    _ensure_dir(dest_dir)
    name = _gen_name("jpg")
    abs_path = os.path.join(dest_dir, name)
    pil_img.save(abs_path, format="JPEG", quality=88, optimize=True)
    return f"{settings.MEDIA_URL}items/{name}"

def save_uploaded_image(django_file) -> str:
    # size guard
    max_bytes = int(getattr(settings, "MEDIA_MAX_IMAGE_MB", 8)) * 1024 * 1024
    if django_file.size > max_bytes:
        raise ValueError("Image too large")
    # read bytes and validate
    data = django_file.read()
    kind = filetype.guess_extension(data)
    if kind not in ALLOWED_EXT:
        raise ValueError("Unsupported image type")
    pil = Image.open(io.BytesIO(data))
    return _normalize_and_save(pil, os.path.join(settings.MEDIA_ROOT, "items"))

def save_image_from_url(url: str) -> str:
    r = requests.get(url, timeout=15)
    if r.status_code != 200:
        raise ValueError("Failed to download image")
    kind = filetype.guess_extension(r.content)
    if kind not in ALLOWED_EXT:
        raise ValueError("Unsupported image type")
    pil = Image.open(io.BytesIO(r.content))
    return _normalize_and_save(pil, os.path.join(settings.MEDIA_ROOT, "items"))

def delete_media(rel_url: str):
    if not rel_url or not rel_url.startswith(settings.MEDIA_URL):
        return
    path = rel_url.replace(settings.MEDIA_URL, "", 1)
    abs_path = os.path.join(settings.MEDIA_ROOT, path)
    try:
        os.remove(abs_path)
    except FileNotFoundError:
        pass

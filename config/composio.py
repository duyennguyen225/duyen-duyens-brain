"""
Khởi tạo Composio cho DUYEN'S BRAIN (SDK mới >= 0.21, nền tảng platform.composio.dev).

Copy từ project "AI agent" (Vietwise) theo đúng pattern đã dùng lại nhiều lần
(xem Song-thuan-gene/knowledge/systems/ket-noi-google-drive.md) — KHÔNG viết lại từ đầu,
chỉ đổi ENTITY_ID mặc định. Lý do có file này: connector Drive tích hợp sẵn của Claude Code/
claude.ai bị "session expired" không tự phục hồi được (25-26/9/2026), đọc file vẫn dùng
được qua Google Drive Desktop mount cục bộ (G:\\My Drive), nhưng GHI (đặc biệt Google Sheet
gốc, không phải file thường) thì cần đường này.

LƯU Ý (27/9/2026): thư mục config/, file .env, requirements.txt ở gốc vault này KHÔNG PHẢI
rác — đây là plumbing thật để gọi Composio, đừng xoá qua `git clean`/dọn dẹp tự động. Nếu một
phiên khác vô tình xoá mất, chỉ cần tạo lại 3 file này theo đúng nội dung ở đây + wiki/bit.md
mục "Nguồn Drive" (đã ghi lại cách dùng).

Chạy trực tiếp để kết nối app lần đầu (OAuth):

    py -3 -m config.composio

(LƯU Ý: chạy dạng module `-m`, KHÔNG chạy `python config/composio.py` —
file này trùng tên thư viện `composio` nên chạy trực tiếp sẽ lỗi circular import.)

Sau khi kết nối xong, code khác chỉ cần:

    from config.composio import execute_tool
    result = execute_tool("GOOGLEDRIVE_LIST_FILES", {"page_size": 20})
"""

import os
import sys
from pathlib import Path
from dotenv import load_dotenv
from composio import Composio

# Console Windows mặc định dùng codepage cp1252, không encode được tiếng
# Việt — ép stdout/stderr sang UTF-8 để các lệnh print() dưới không bị
# crash giữa chừng trên Windows. No-op an toàn trên macOS/Linux (đã UTF-8).
for _stream in (sys.stdout, sys.stderr):
    if hasattr(_stream, "reconfigure"):
        _stream.reconfigure(encoding="utf-8")

load_dotenv()

API_KEY = os.getenv("COMPOSIO_API_KEY")
ENTITY_ID = os.getenv("COMPOSIO_ENTITY_ID", "duyen-brain")  # user_id trong SDK mới

if not API_KEY:
    raise RuntimeError("Thiếu COMPOSIO_API_KEY trong .env")


def get_client() -> Composio:
    """Trả về client Composio dùng chung."""
    return Composio(api_key=API_KEY)


def execute_tool(tool_slug: str, arguments: dict) -> dict:
    """
    Thực thi 1 tool Composio dưới danh nghĩa entity của vault này.
    Ví dụ: execute_tool("GOOGLEDRIVE_LIST_FILES", {"page_size": 20})
    """
    return get_client().tools.execute(
        tool_slug,
        user_id=ENTITY_ID,
        arguments=arguments,
        # SDK bắt buộc chỉ định version toolkit khi gọi tay; dùng bản mới nhất.
        dangerously_skip_version_check=True,
    )


def _get_or_create_auth_config(client: Composio, toolkit: str) -> str:
    """Tìm auth config có sẵn cho toolkit, chưa có thì tạo mới (dùng OAuth do Composio quản lý)."""
    existing = client.auth_configs.list(toolkit_slug=toolkit.lower())
    for cfg in existing.items:
        return cfg.id
    created = client.auth_configs.create(
        toolkit=toolkit.lower(), options={"type": "use_composio_managed_auth"}
    )
    return created.id


def connect_toolkit(toolkit: str):
    """
    Kết nối 1 toolkit (app) cho entity. Nếu chưa kết nối, in link OAuth để bấm duyệt.
    Gọi lại nhiều lần an toàn — đã kết nối thì bỏ qua.
    """
    client = get_client()
    connected = client.connected_accounts.list(user_ids=[ENTITY_ID])
    for acc in connected.items:
        if acc.toolkit.slug.upper() == toolkit.upper() and acc.status == "ACTIVE":
            print(f"[OK] {toolkit} đã kết nối (id={acc.id}).")
            return acc

    auth_config_id = _get_or_create_auth_config(client, toolkit)
    request = client.connected_accounts.link(ENTITY_ID, auth_config_id)
    print(f"[CẦN DUYỆT] Mở link sau để cấp quyền {toolkit}:")
    print("   ", request.redirect_url)
    print("Sau khi duyệt xong, chạy lại file này để xác nhận.")
    return request


if __name__ == "__main__":
    print(f"Entity: {ENTITY_ID}")
    connect_toolkit("GOOGLEDRIVE")
    connect_toolkit("GOOGLESHEETS")

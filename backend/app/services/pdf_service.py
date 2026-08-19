"""
OGXAI ProductIQ - PDF & Document Processing Service
Uses PyMuPDF (fitz) to extract text page-by-page, preserve source attribution, and format evidence citations.
"""

import os
import re
import fitz  # PyMuPDF
from typing import Dict, Any, List, Optional, Tuple

class PDFService:
    @staticmethod
    def extract_document_pages(file_bytes: bytes, filename: str) -> Dict[str, Any]:
        """
        Extract text page-by-page from binary PDF or plain text / CSV.
        Returns document metadata and structured page list.
        """
        lower_name = filename.lower()

        # Handle TXT or CSV fallback
        if lower_name.endswith(".csv") or lower_name.endswith(".txt"):
            try:
                decoded = file_bytes.decode("utf-8", errors="replace")
                return {
                    "filename": filename,
                    "file_size": f"{(len(file_bytes) / (1024 * 1024)):.1f} MB" if len(file_bytes) > 1024*1024 else f"{len(file_bytes) / 1024:.1f} KB",
                    "page_count": 1,
                    "full_text": decoded,
                    "pages": [
                        {
                            "page_number": 1,
                            "text": decoded,
                            "char_count": len(decoded)
                        }
                    ]
                }
            except Exception as e:
                raise ValueError(f"Failed to read text/csv file: {str(e)}")

        # PyMuPDF PDF parsing
        try:
            doc = fitz.open(stream=file_bytes, filetype="pdf")
            page_count = len(doc)
            pages = []
            full_text_parts = []

            for page_idx in range(page_count):
                page = doc[page_idx]
                page_num = page_idx + 1
                raw_text = page.get_text("text")
                clean_text = PDFService.clean_page_text(raw_text)

                if clean_text:
                    pages.append({
                        "page_number": page_num,
                        "text": clean_text,
                        "char_count": len(clean_text)
                    })
                    full_text_parts.append(f"--- PAGE {page_num} ---\n{clean_text}")

            file_size_str = (
                f"{(len(file_bytes) / (1024 * 1024)):.1f} MB"
                if len(file_bytes) >= 1024 * 1024
                else f"{(len(file_bytes) / 1024):.1f} KB"
            )

            full_text = "\n\n".join(full_text_parts)

            return {
                "filename": filename,
                "file_size": file_size_str,
                "page_count": page_count,
                "full_text": full_text,
                "pages": pages
            }
        except Exception as e:
            raise ValueError(f"Failed to process PDF document '{filename}': {str(e)}")

    @staticmethod
    def clean_page_text(text: str) -> str:
        """Cleans irregular whitespace while retaining line structure."""
        if not text:
            return ""
        # Normalize non-breaking spaces
        text = text.replace("\xa0", " ").replace("\r\n", "\n").replace("\r", "\n")
        # Strip excessive consecutive empty lines
        text = re.sub(r"\n{3,}", "\n\n", text)
        # Strip trailing/leading spaces on lines
        lines = [line.strip() for line in text.split("\n")]
        return "\n".join(lines).strip()

    @staticmethod
    def find_evidence_snippet(pages: List[Dict[str, Any]], keywords: List[str]) -> Tuple[Optional[int], Optional[str]]:
        """
        Locates the exact page and sentence/line containing target specifications.
        """
        if not pages or not keywords:
            return None, None

        for page in pages:
            page_text = page["text"]
            lines = page_text.split("\n")
            for line in lines:
                if any(kw.lower() in line.lower() for kw in keywords if kw):
                    if len(line.strip()) > 5:
                        return page["page_number"], line.strip()

        return pages[0]["page_number"] if pages else 1, None

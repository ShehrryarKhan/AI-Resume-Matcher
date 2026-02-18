import PyPDF2

def extract_text_from_pdf(file_stream):
    try:
        # If we got a bytes object, it might need seek(0)
        pdf_reader = PyPDF2.PdfReader(file_stream)
        text = ""
        for page in pdf_reader.pages:
            content = page.extract_text()
            if content:
                text += content + "\n"
        
        if not text.strip():
            print("⚠️ PDF was read but no text was found (possibly an image).")
            return None
            
        return text.strip()
    except Exception as e:
        print(f"❌ PDF Extraction Error: {e}")
        return None
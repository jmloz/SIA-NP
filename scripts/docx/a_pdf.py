"""Convierte .docx a .pdf.

Uso: python a_pdf.py archivo.docx [salida.pdf] [--indice] [--compacto]

En Windows usa Microsoft Word (COM, vía docx2pdf). En Ubuntu usa
`soffice --headless --convert-to pdf`.

--indice: actualiza la tabla de contenido (y demás índices) antes de exportar.
En Ubuntu abre el documento con LibreOffice por UNO (python3 con el módulo uno);
en Windows abre Word por COM (pywin32) y actualiza los campos.
--compacto: al final reduce las imágenes a 150 dpi con Ghostscript (gs o gswin64c) para
que el PDF pese poco (p.ej. el trabajo final pasa de ~13 MB a ~4 MB para subirlo al portal).
"""
import os
import shutil
import subprocess
import sys


def _pdf_con_indice_uno(docx, pdf):
    import time
    import uno
    from com.sun.star.beans import PropertyValue

    def prop(n, v):
        pv = PropertyValue(); pv.Name = n; pv.Value = v; return pv

    soffice = shutil.which("soffice") or shutil.which("libreoffice")
    tubo = "sia_np_%d" % os.getpid()
    perfil = "file:///tmp/sia_np_lo_%d" % os.getpid()
    proc = subprocess.Popen([soffice, "--headless", "--invisible", "--norestore",
                             "-env:UserInstallation=" + perfil,
                             "--accept=pipe,name=%s;urp;" % tubo])
    try:
        local = uno.getComponentContext()
        resolver = local.ServiceManager.createInstanceWithContext("com.sun.star.bridge.UnoUrlResolver", local)
        for _ in range(60):
            try:
                ctx = resolver.resolve("uno:pipe,name=%s;urp;StarOffice.ComponentContext" % tubo)
                break
            except Exception:
                time.sleep(0.5)
        else:
            sys.exit("No se pudo conectar con LibreOffice")
        escritorio = ctx.ServiceManager.createInstanceWithContext("com.sun.star.frame.Desktop", ctx)
        doc = escritorio.loadComponentFromURL(uno.systemPathToFileUrl(docx), "_blank", 0, (prop("Hidden", True),))
        for _ in range(2):  # dos pasadas: el índice cambia la paginación
            idx = doc.getDocumentIndexes()
            for i in range(idx.getCount()):
                idx.getByIndex(i).update()
        doc.storeToURL(uno.systemPathToFileUrl(pdf), (prop("FilterName", "writer_pdf_Export"),))
        doc.close(True)
        try:
            escritorio.terminate()
        except Exception:
            pass
    finally:
        try:
            proc.wait(timeout=20)
        except Exception:
            proc.kill()


def _pdf_con_indice_word(docx, pdf):
    import win32com.client
    word = win32com.client.DispatchEx("Word.Application")
    word.Visible = False
    try:
        doc = word.Documents.Open(docx)
        for toc in doc.TablesOfContents:
            toc.Update()
        doc.Fields.Update()
        doc.ExportAsFixedFormat(pdf, 17)  # 17 = wdExportFormatPDF
        doc.Close(False)
    finally:
        word.Quit()


def compactar(pdf, dpi=150):
    gs = shutil.which("gs") or shutil.which("gswin64c") or shutil.which("gswin32c")
    if not gs:
        print("Aviso: no se encontró Ghostscript; el PDF queda sin compactar")
        return pdf
    tmp = pdf + ".tmp.pdf"
    subprocess.run([gs, "-q", "-dNOPAUSE", "-dBATCH", "-dSAFER", "-sDEVICE=pdfwrite",
                    "-dCompatibilityLevel=1.6", "-dDetectDuplicateImages=true",
                    "-dDownsampleColorImages=true", "-dDownsampleGrayImages=true", "-dDownsampleMonoImages=true",
                    "-dColorImageResolution=%d" % dpi, "-dGrayImageResolution=%d" % dpi,
                    "-dMonoImageResolution=%d" % (dpi * 2),
                    "-dColorImageDownsampleThreshold=1.1", "-dGrayImageDownsampleThreshold=1.1",
                    "-dJPEGQ=85", "-sOutputFile=" + tmp, pdf], check=True)
    antes, despues = os.path.getsize(pdf), os.path.getsize(tmp)
    os.replace(tmp, pdf)
    print("Compactado: %.1f MB -> %.1f MB" % (antes / 1e6, despues / 1e6))
    return pdf


def convertir(docx, pdf=None, indice=False, compacto=False):
    pdf = _convertir(docx, pdf, indice)
    return compactar(pdf) if compacto else pdf


def _convertir(docx, pdf=None, indice=False):
    docx = os.path.abspath(docx)
    pdf = os.path.abspath(pdf or os.path.splitext(docx)[0] + ".pdf")
    if sys.platform == "win32":
        # Word es una sola instancia COM: serializar conversiones simultáneas.
        import tempfile
        import time
        candado = os.path.join(tempfile.gettempdir(), "sia_np_word.lock")
        inicio = time.time()
        while True:
            try:
                fd = os.open(candado, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
                break
            except FileExistsError:
                if time.time() - os.path.getmtime(candado) > 300:
                    os.remove(candado)  # candado abandonado
                elif time.time() - inicio > 600:
                    sys.exit("Word ocupado demasiado tiempo")
                time.sleep(2)
        try:
            if indice:
                _pdf_con_indice_word(docx, pdf)
            else:
                from docx2pdf import convert
                convert(docx, pdf)
        finally:
            os.close(fd)
            os.remove(candado)
    else:
        soffice = shutil.which("soffice") or shutil.which("libreoffice")
        if not soffice:
            sys.exit("No se encontró soffice")
        if indice:
            _pdf_con_indice_uno(docx, pdf)
            print("PDF:", pdf)
            return pdf
        outdir = os.path.dirname(pdf)
        subprocess.run([soffice, "--headless", "--convert-to", "pdf", "--outdir", outdir, docx], check=True)
        generado = os.path.join(outdir, os.path.splitext(os.path.basename(docx))[0] + ".pdf")
        if generado != pdf:
            shutil.move(generado, pdf)
    print("PDF:", pdf)
    return pdf


if __name__ == "__main__":
    banderas = {"--indice", "--compacto"}
    args = [a for a in sys.argv[1:] if a not in banderas]
    convertir(*args[:2], indice="--indice" in sys.argv[1:], compacto="--compacto" in sys.argv[1:])

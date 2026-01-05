function showPage(pageId) {
  const sections = document.querySelectorAll("main section");
  const buttons = document.querySelectorAll("nav button");

  sections.forEach((section) => {
    section.classList.remove("active");
  });

  buttons.forEach((btn) => {
    btn.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");

  const activeButton = Array.from(buttons).find((btn) =>
    btn.textContent.toLowerCase().includes(pageId)
  );

  if (activeButton) {
    activeButton.classList.add("active");
  }
}
// Aktif / nonaktif input emas
document.getElementById("chkEmas").addEventListener("change", function () {
  const emas = document.getElementById("emas");

  if (this.checked) {
    emas.disabled = false;
    emas.value = "";
    emas.focus();
  } else {
    emas.disabled = true;
    emas.value = 0;
  }
});

function cekZakat() {
  const jenis = document.getElementById("jenisZakat").value;
  const emas = parseFloat(document.getElementById("emas").value);
  const haul = parseFloat(document.getElementById("haul").value);
  const hasil = document.getElementById("hasil");
  const argumen = document.getElementById("argumen");

  if (isNaN(haul)) {
    hasil.textContent = "Mohon isi lama kepemilikan (haul).";
    hasil.style.color = "red";
    argumen.textContent = "";
    return;
  }

  if (jenis === "emas") {
    if (emas >= 85 && haul >= 1) {
      hasil.textContent = "Wajib Zakat";
      hasil.style.color = "green";
      argumen.textContent =
        `Anda memiliki ${emas} gram emas selama ${haul} tahun, sehingga wajib zakat.`;
    } else {
      hasil.textContent = "Tidak Wajib Zakat";
      hasil.style.color = "red";

      if (emas < 85 && haul < 1) {
        argumen.textContent =
          `Jumlah emas (${emas} gram) dan haul (${haul} tahun) belum memenuhi syarat.`;
      } else if (emas < 85) {
        argumen.textContent =
          `Jumlah emas ${emas} gram belum mencapai nisab 85 gram.`;
      } else {
        argumen.textContent =
          `Lama kepemilikan ${haul} tahun belum mencapai 1 tahun.`;
      }
    }
  }
}

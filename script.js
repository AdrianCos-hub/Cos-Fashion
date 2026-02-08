const nomorWA = "6289691812245";

function scrollToProduk() {
  document.getElementById("produk").scrollIntoView({ behavior: "smooth" });
}

function filterProduk(kategori, btn) {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    if (kategori === "all" || card.dataset.kategori === kategori) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });

  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
}

function checkoutWA(button) {
  const card = button.closest(".card");
  const nama = card.dataset.nama;
  const harga = card.dataset.harga;

  const pesan = `Halo kak, saya mau order:%0AProduk: ${nama}%0AHarga: Rp${harga}%0A%0AMohon info stok ya.`;
  const url = `https://wa.me/${nomorWA}?text=${pesan}`;

  window.open(url, "_blank");
}

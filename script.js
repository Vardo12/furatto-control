let productos = JSON.parse(
  localStorage.getItem("productos")
) || [
  {
    nombre: "Salmón",
    kg: "",
    foto: null
  },
  {
    nombre: "Camarón",
    kg: "",
    foto: null
  },
  {
    nombre: "Queso Crema",
    kg: "",
    foto: null
  }
];

const container =
  document.getElementById(
    "productosContainer"
  );

const adminBtn =
  document.getElementById(
    "adminBtn"
  );

const adminPanel =
  document.getElementById(
    "adminPanel"
  );

adminBtn.addEventListener(
  "click",
  () => {
    adminPanel.classList.toggle(
      "hidden"
    );

    renderAdminList();
  }
);

function guardarDatos() {

  localStorage.setItem(
    "productos",
    JSON.stringify(productos)
  );
}

function renderProductos() {

  container.innerHTML = "";

  productos.forEach(
    (producto, index) => {

      const card =
        document.createElement("div");

      card.className = "card";

      card.innerHTML = `
        <h2>${producto.nombre}</h2>

        <input
          type="file"
          accept="image/*"
          capture="environment"
          onchange="subirFoto(event, ${index})"
        >

        ${
          producto.foto
            ? `<img src="${producto.foto}">`
            : ""
        }

        <input
          type="number"
          placeholder="Ingresar KG"
          value="${producto.kg}"
          onchange="actualizarKg(event, ${index})"
        >
      `;

      container.appendChild(card);
    }
  );
}

function renderAdminList() {

  let lista =
    document.getElementById(
      "listaProductos"
    );

  if (!lista) {

    lista =
      document.createElement("div");

    lista.id = "listaProductos";

    adminPanel.appendChild(lista);
  }

  lista.innerHTML = "";

  productos.forEach(
    (producto, index) => {

      const item =
        document.createElement("div");

      item.style.display = "flex";

      item.style.justifyContent =
        "space-between";

      item.style.alignItems =
        "center";

      item.style.marginTop = "10px";

      item.style.background = "#2a2a2a";

      item.style.padding = "10px";

      item.style.borderRadius = "10px";

      item.innerHTML = `
        <span>${producto.nombre}</span>

        <button
          onclick="eliminarProducto(${index})"
          style="
            background:red;
            border:none;
            color:white;
            padding:8px 12px;
            border-radius:8px;
            cursor:pointer;
          "
        >
          ELIMINAR
        </button>
      `;

      lista.appendChild(item);
    }
  );

  if (
    !document.getElementById(
      "limpiarBtn"
    )
  ) {

    const limpiarBtn =
      document.createElement("button");

    limpiarBtn.id = "limpiarBtn";

    limpiarBtn.innerText =
      "BORRAR FOTOS Y KG";

    limpiarBtn.style.width = "100%";

    limpiarBtn.style.marginTop =
      "20px";

    limpiarBtn.style.padding =
      "12px";

    limpiarBtn.style.background =
      "#ff8800";

    limpiarBtn.style.border =
      "none";

    limpiarBtn.style.color =
      "white";

    limpiarBtn.style.borderRadius =
      "10px";

    limpiarBtn.style.cursor =
      "pointer";

    limpiarBtn.onclick =
      limpiarDatosDia;

    adminPanel.appendChild(
      limpiarBtn
    );
  }
}

function limpiarDatosDia() {

  productos.forEach((producto) => {

    producto.kg = "";

    producto.foto = null;
  });

  guardarDatos();

  renderProductos();

  alert(
    "Datos del día borrados"
  );
}

function eliminarProducto(index) {

  productos.splice(index, 1);

  guardarDatos();

  renderProductos();

  renderAdminList();
}

function actualizarKg(
  event,
  index
) {

  productos[index].kg =
    event.target.value;

  guardarDatos();
}

function subirFoto(
  event,
  index
) {

  const archivo =
    event.target.files[0];

  if (!archivo) return;

  const reader =
    new FileReader();

  reader.onload = function(e) {

    productos[index].foto =
      e.target.result;

    guardarDatos();

    renderProductos();
  };

  reader.readAsDataURL(
    archivo
  );
}

function agregarProducto() {

  const input =
    document.getElementById(
      "nuevoProducto"
    );

  const nombre =
    input.value.trim();

  if (!nombre) return;

  productos.push({
    nombre,
    kg: "",
    foto: null
  });

  guardarDatos();

  input.value = "";

  renderProductos();

  renderAdminList();
}

async function generarPDF() {

  const { jsPDF } =
    window.jspdf;

  const pdf =
    new jsPDF();

  const hoy =
    new Date();

  const fecha =
    hoy.toLocaleDateString();

  const fechaArchivo =
    fecha.replaceAll("/", "-");

  pdf.setFontSize(22);

  pdf.text(
    "FURATTO SUSHI",
    20,
    20
  );

  pdf.setFontSize(14);

  pdf.text(
    `Fecha: ${fecha}`,
    20,
    35
  );

  let y = 50;

  for (const producto of productos) {

    pdf.setFontSize(16);

    pdf.text(
      producto.nombre,
      20,
      y
    );

    y += 10;

    pdf.setFontSize(13);

    pdf.text(
      `KG: ${
        producto.kg || 0
      }`,
      20,
      y
    );

    y += 10;

    if (producto.foto) {

      pdf.addImage(
        producto.foto,
        "JPEG",
        20,
        y,
        70,
        50
      );

      y += 60;
    }

    y += 15;

    if (y > 250) {

      pdf.addPage();

      y = 20;
    }
  }

  pdf.save(
    `productos-sensibles-${fechaArchivo}.pdf`
  );
}

renderProductos();
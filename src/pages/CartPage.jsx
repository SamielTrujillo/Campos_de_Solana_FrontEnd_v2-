import { useState } from "react";

import { formatPrice } from "../utils/formatPrice";

import "../styles/pages/cartPage.css";

// Página encargada de gestionar el carrito.
// Aquí se muestran los productos seleccionados, se ajustan cantidades,
// se valida la información de entrega y se confirma el pedido.
export default function CartPage({
  cart,
  onRemove,
  onUpdateQty,
  onCheckout,
  showToast,
  currentUser,
}) {
  // Total general del carrito: precio unitario por cantidad.
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Departamentos disponibles para entregas dentro de Bolivia.
  const departamentosBolivia = [
    "La Paz",
    "Cochabamba",
    "Santa Cruz",
    "Oruro",
    "Potosí",
    "Chuquisaca",
    "Tarija",
    "Beni",
    "Pando",
  ];

  // La entrega se permite desde el día siguiente.
  // Así evitamos fechas pasadas o pedidos para el mismo día.
  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  // Datos temporales del pedido antes de enviarlos a App.jsx.
  const [deliveryData, setDeliveryData] = useState({
    department: "",
    address: "",
    deliveryDate: "",
    contactPhone: currentUser?.phone || "",
  });

  const minDeliveryDate = getTomorrowDate();

  // Actualiza el campo correspondiente del formulario de entrega.
  const handleChange = (e) => {
    const { name, value } = e.target;

    setDeliveryData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Valida los datos obligatorios antes de confirmar el pedido.
  const handleCheckout = () => {
    if (!deliveryData.department) {
      showToast?.("Selecciona el departamento de entrega", "error");
      return;
    }

    if (!deliveryData.address.trim()) {
      showToast?.("Ingresa la dirección de entrega", "error");
      return;
    }

    if (!deliveryData.deliveryDate) {
      showToast?.("Selecciona la fecha de entrega", "error");
      return;
    }

    if (deliveryData.deliveryDate < minDeliveryDate) {
      showToast?.(
        "La fecha de entrega debe ser posterior a la fecha del pedido",
        "error"
      );
      return;
    }

    if (!deliveryData.contactPhone.trim()) {
      showToast?.("Ingresa un teléfono para coordinar la entrega", "error");
      return;
    }

    onCheckout(deliveryData);
  };

  // Vista mostrada cuando el usuario todavía no agregó productos.
  if (cart.length === 0) {
    return (
      <div className="page-enter cart-empty">
        <div className="cart-empty__icon">🛒</div>

        <p className="cart-empty__text">
          Tu carrito está vacío
        </p>
      </div>
    );
  }

  return (
    <div className="page-enter cart-page">
      <header className="cart-header">
        <div className="cart-header__eyebrow">
          Mi selección
        </div>

        <h1 className="cart-header__title">
          Carrito de Compras
        </h1>
      </header>

      <div className="cart-layout">
        {/* Productos agregados al carrito */}
        <section className="cart-items">
          {cart.map((item) => {
            const stockDisponible = item.stock ?? 0;
            const sinMasStock = item.qty >= stockDisponible;
            const itemSubtotal = item.price * item.qty;

            return (
              <article key={item.id} className="card cart-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item__image"
                />

                <div className="cart-item__info">
                  <h4 className="cart-item__name">
                    {item.name}
                  </h4>

                  <p className="cart-item__meta">
                    {item.year} · {item.region} · 750 ml
                  </p>

                  <p
                    className={`cart-item__stock ${
                      stockDisponible <= 0 ? "cart-item__stock--empty" : ""
                    }`}
                  >
                    Stock disponible: {stockDisponible} unidad(es)
                  </p>

                  <p className="cart-item__unit-price">
                    Bs {formatPrice(item.price)} / unidad
                  </p>
                </div>

                {/* Control de cantidad: no baja de 1 ni supera el stock */}
                <div className="cart-item__qty">
                  <button
                    type="button"
                    className="cart-item__qty-btn"
                    onClick={() => onUpdateQty(item.id, item.qty - 1)}
                    disabled={item.qty <= 1}
                  >
                    −
                  </button>

                  <span className="cart-item__qty-value">
                    {item.qty}
                  </span>

                  <button
                    type="button"
                    className="cart-item__qty-btn"
                    onClick={() => onUpdateQty(item.id, item.qty + 1)}
                    disabled={sinMasStock}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item__actions">
                  <p className="cart-item__subtotal">
                    Bs {formatPrice(itemSubtotal)}
                  </p>

                  <button
                    type="button"
                    className="btn-danger cart-item__remove"
                    onClick={() => onRemove(item.id)}
                  >
                    Quitar
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        {/* Resumen y datos necesarios para la entrega */}
        <aside className="cart-summary">
          <div className="card cart-summary__card">
            <h3 className="cart-summary__title">
              Resumen
            </h3>

            <div className="divider cart-summary__divider" />

            {cart.map((item) => {
              const itemSubtotal = item.price * item.qty;
              const shortName =
                item.name.length > 20
                  ? `${item.name.substring(0, 20)}…`
                  : item.name;

              return (
                <div key={item.id} className="cart-summary__row">
                  <span>
                    {shortName} ×{item.qty}
                  </span>

                  <span>
                    Bs {formatPrice(itemSubtotal)}
                  </span>
                </div>
              );
            })}

            <div className="divider" />

            <div className="cart-summary__total">
              <span>Total</span>

              <strong>
                Bs {formatPrice(total)}
              </strong>
            </div>

            <div className="divider" />

            <h4 className="cart-summary__subtitle">
              Datos de entrega
            </h4>

            <label className="cart-form__label">
              Departamento
            </label>
            <select
              name="department"
              value={deliveryData.department}
              onChange={handleChange}
              className="cart-form__field"
            >
              <option value="">Seleccionar departamento</option>
              {departamentosBolivia.map((dep) => (
                <option key={dep} value={dep}>
                  {dep}
                </option>
              ))}
            </select>

            <label className="cart-form__label">
              Dirección de entrega
            </label>
            <input
              type="text"
              name="address"
              value={deliveryData.address}
              onChange={handleChange}
              placeholder="Ej: Av. Ballivián #123"
              className="cart-form__field"
            />

            <label className="cart-form__label">
              Fecha de entrega
            </label>
            <input
              type="date"
              name="deliveryDate"
              value={deliveryData.deliveryDate}
              onChange={handleChange}
              min={minDeliveryDate}
              className="cart-form__field"
            />

            <label className="cart-form__label">
              Teléfono de contacto
            </label>
            <input
              type="tel"
              name="contactPhone"
              value={deliveryData.contactPhone}
              onChange={handleChange}
              placeholder="Teléfono para coordinar la entrega"
              className="cart-form__field"
            />

            {/* Al confirmar, App.jsx registra el pedido y limpia el carrito */}
            <button
              type="button"
              className="btn-primary cart-summary__checkout"
              onClick={handleCheckout}
            >
              Confirmar pedido
            </button>

            <p className="cart-summary__note">
              La fecha de entrega debe ser posterior a la fecha del pedido.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}